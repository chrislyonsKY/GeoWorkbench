import { randomUUID } from "node:crypto";
import type {
  AnalysisPlan,
  ProvenanceRecord,
  ExecutionStrategy,
  OutputArtifact,
} from "@geoworkbench/workflow-schema";
import type { AgentContext, AgentResult } from "@geoworkbench/agent-core";

/**
 * Builds a provenance record for an executed plan.
 */
export function buildProvenance(
  plan: AnalysisPlan,
  strategy: ExecutionStrategy
): ProvenanceRecord {
  return {
    prompt: plan.request.rawPrompt,
    planId: plan.planId,
    createdAtUtc: new Date().toISOString(),
    datasetIds: plan.datasets.map((d) => d.datasetId),
    toolNames: plan.steps.map((s) => s.toolName),
    assumptions: plan.assumptions.map((a) => a.label),
    executionStrategy: strategy.strategyId,
  };
}

/**
 * Materializes an output artifact with provenance.
 */
export async function materializeOutput(
  plan: AnalysisPlan,
  jobId: string,
  strategy: ExecutionStrategy,
  _context: AgentContext
): Promise<AgentResult<OutputArtifact>> {
  const artifactId = randomUUID();
  const provenance = buildProvenance(plan, strategy);

  const artifact: OutputArtifact = {
    artifactId,
    planId: plan.planId,
    jobId,
    name: plan.outputName,
    type: "layer",
    metadata: {
      datasets: plan.datasets.map((d) => d.datasetId),
      stepCount: plan.steps.length,
      warnings: plan.warnings.map((w) => w.message),
    },
    provenance,
    createdAt: new Date().toISOString(),
  };

  return {
    agentName: "output-materialization",
    payload: artifact,
  };
}
