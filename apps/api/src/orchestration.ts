/**
 * Orchestration service — drives the full agent chain.
 *
 * Draft flow:  intent → discovery → semantics → planner → validation → review
 * Execute flow: strategy → execution → output materialization
 */
import type { AgentContext } from "@geoworkbench/agent-core";
import type {
  ReviewArtifact,
  AnalysisPlan,
  ExecutionJob,
  OutputArtifact,
} from "@geoworkbench/workflow-schema";

// Agents
import { interpretIntent } from "@geoworkbench/agent-intent";
import { discoverDatasets } from "@geoworkbench/agent-discovery";
import { normalizeSemantics } from "@geoworkbench/agent-semantics";
import { generatePlan } from "@geoworkbench/agent-planner";
import { validatePlanWithContext } from "@geoworkbench/agent-validation";
import { generateReview } from "@geoworkbench/agent-review";
import { determineExecutionStrategy, executePlan } from "@geoworkbench/agent-execution";
import { materializeOutput } from "@geoworkbench/agent-output";

// Infrastructure
import { searchCatalog } from "@geoworkbench/catalog";
import { executeArcgisTool } from "@geoworkbench/engine-arcgis-adapter";
import { executeGeoAiTool } from "@geoworkbench/engine-geoai-adapter";
import { planStore, reviewStore, jobStore, artifactStore } from "./store.js";

export interface DraftResult {
  review: ReviewArtifact;
  plan: AnalysisPlan;
  agentTrace: string[];
}

export interface ExecuteResult {
  job: ExecutionJob;
  artifact: OutputArtifact;
  agentTrace: string[];
}

/**
 * Run the draft agent chain:
 * intent → discovery → semantics → planner → validation → review
 */
export async function runDraftChain(
  prompt: string,
  sessionId: string,
): Promise<DraftResult> {
  const context: AgentContext = {
    sessionId,
    traceId: `draft-${Date.now()}`,
  };
  const trace: string[] = [];

  // 1. Interpret intent
  const intentResult = await interpretIntent(prompt, context);
  trace.push(`intent: ${intentResult.agentName}`);
  const envelope = intentResult.payload;

  // 2. Discover datasets
  const discoveryResult = await discoverDatasets(
    envelope,
    { search: searchCatalog },
    context,
  );
  trace.push(`discovery: ${discoveryResult.agentName} (${discoveryResult.payload.length} datasets)`);
  const datasets = discoveryResult.payload;

  // 3. Normalize semantics
  const semanticsResult = await normalizeSemantics(envelope.rawPrompt, context);
  trace.push(`semantics: ${semanticsResult.agentName} (${semanticsResult.payload.length} assumptions)`);
  const assumptions = semanticsResult.payload;

  // 4. Generate plan
  const plannerResult = await generatePlan(envelope, datasets, assumptions, context);
  trace.push(`planner: ${plannerResult.agentName}`);
  const plan = plannerResult.payload;

  // 5. Validate
  const validationResult = await validatePlanWithContext(plan, context);
  trace.push(`validation: ${validationResult.agentName} (valid=${validationResult.payload.valid})`);

  if (!validationResult.payload.valid) {
    const blocking = validationResult.payload.findings
      .filter((f) => f.severity === "blocking")
      .map((f) => f.message);
    // Still create the review but add blocking warnings
    plan.warnings.push(
      ...blocking.map((msg) => ({
        code: "validation-blocking",
        severity: "high" as const,
        message: msg,
      })),
    );
  }

  // 6. Create review artifact
  const reviewResult = await generateReview(plan, context);
  trace.push(`review: ${reviewResult.agentName}`);
  const review = reviewResult.payload;

  // Persist
  planStore.set(plan);
  reviewStore.set(review);

  return { review, plan, agentTrace: trace };
}

/**
 * Run the execution chain after review approval:
 * strategy → execution → output materialization
 */
export async function runExecuteChain(
  reviewId: string,
  sessionId: string,
): Promise<ExecuteResult> {
  const context: AgentContext = {
    sessionId,
    traceId: `exec-${Date.now()}`,
  };
  const trace: string[] = [];

  // Retrieve plan
  const plan = planStore.getByReviewId(reviewId);
  if (!plan) {
    throw new Error(`No plan found for review ${reviewId}`);
  }

  // 1. Determine execution strategy
  const strategyResult = await determineExecutionStrategy(plan, context);
  trace.push(`strategy: ${strategyResult.agentName}`);
  const strategy = strategyResult.payload;

  // 2. Execute
  const adapters = {
    arcgis: { execute: (key: string, payload: Record<string, unknown>) => executeArcgisTool({ toolKey: key, payload }) },
    geoai: { execute: (key: string, payload: Record<string, unknown>) => executeGeoAiTool({ toolKey: key, payload }) },
    client: {
      execute: async (key: string, _payload: Record<string, unknown>) => ({
        status: "success" as const,
        message: `Client-side execution of ${key} completed`,
        outputRef: `client:${key}:output`,
      }),
    },
  };

  const jobResult = await executePlan(plan, strategy, adapters, context);
  trace.push(`execution: ${jobResult.agentName} (status=${jobResult.payload.status})`);
  const job = jobResult.payload;

  jobStore.set(job);

  if (job.status === "failed") {
    throw new Error(job.error ?? "Execution failed");
  }

  // 3. Materialize output with provenance
  const outputResult = await materializeOutput(plan, job.jobId, strategy, context);
  trace.push(`output: ${outputResult.agentName}`);
  const artifact = outputResult.payload;

  artifactStore.set(artifact);

  return { job, artifact, agentTrace: trace };
}
