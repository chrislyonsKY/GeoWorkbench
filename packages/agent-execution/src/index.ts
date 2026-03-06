import { randomUUID } from "node:crypto";
import type {
  AnalysisPlan,
  ExecutionStrategy,
  ExecutionJob,
  ExecutionBoundary,
} from "@geoworkbench/workflow-schema";
import type { AgentContext, AgentResult } from "@geoworkbench/agent-core";

/** Result from a single step execution. */
export interface StepResult {
  nodeId: string;
  toolName: string;
  boundary: ExecutionBoundary;
  status: "success" | "error";
  message: string;
  outputRef?: string | undefined;
}

/** Port for adapters that can execute tool calls. */
export interface AdapterPort {
  execute(toolKey: string, payload: Record<string, unknown>): Promise<{
    status: "success" | "error";
    message: string;
    outputRef?: string;
  }>;
}

/**
 * Executes a validated and approved plan using the determined strategy.
 *
 * Routes each step to the appropriate adapter (ArcGIS or GeoAI)
 * based on the execution strategy boundaries.
 */
export async function executePlan(
  plan: AnalysisPlan,
  strategy: ExecutionStrategy,
  adapters: {
    arcgis: AdapterPort;
    geoai: AdapterPort;
    client: AdapterPort;
  },
  _context: AgentContext
): Promise<AgentResult<ExecutionJob>> {
  const jobId = randomUUID();
  const stepResults: StepResult[] = [];

  const job: ExecutionJob = {
    jobId,
    planId: plan.planId,
    status: "running",
    startedAt: new Date().toISOString(),
    artifacts: [],
  };

  for (const step of plan.steps) {
    const nodeStrategy = strategy.nodeStrategies.find((ns) => ns.nodeId === step.id);
    const boundary: ExecutionBoundary = nodeStrategy?.boundary ?? step.executionBoundaryHint ?? "client";

    job.currentNodeId = step.id;

    // Route to appropriate adapter
    const adapter = resolveAdapter(boundary, adapters);
    const result = await adapter.execute(step.toolName, step.parameters ?? {});

    stepResults.push({
      nodeId: step.id,
      toolName: step.toolName,
      boundary,
      status: result.status,
      message: result.message,
      outputRef: result.outputRef,
    });

    if (result.status === "error") {
      job.status = "failed";
      job.error = `Step ${step.id} (${step.toolName}) failed: ${result.message}`;
      job.completedAt = new Date().toISOString();
      return {
        agentName: "plan-executor",
        payload: job,
        warnings: [`Execution failed at step ${step.id}`],
      };
    }

    if (result.outputRef) {
      job.artifacts.push(result.outputRef);
    }
  }

  job.status = "completed";
  delete job.currentNodeId;
  job.completedAt = new Date().toISOString();

  return {
    agentName: "plan-executor",
    payload: job,
  };
}

function resolveAdapter(
  boundary: ExecutionBoundary,
  adapters: { arcgis: AdapterPort; geoai: AdapterPort; client: AdapterPort }
): AdapterPort {
  switch (boundary) {
    case "arcgis-service":
    case "server-vector":
      return adapters.arcgis;
    case "geoai-runtime":
      return adapters.geoai;
    case "client":
    default:
      return adapters.client;
  }
}

export { determineExecutionStrategy } from "./execution-strategy.js";
