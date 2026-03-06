import { randomUUID } from "node:crypto";
import type {
  AnalysisPlan,
  DatasetCandidate,
  RequestEnvelope,
  SpatialAssumption,
  PlanNode,
  PlanWarning,
} from "@geoworkbench/workflow-schema";
import type { AgentContext, AgentResult } from "@geoworkbench/agent-core";

/**
 * Generates an analysis plan from normalized inputs.
 *
 * TODO: Replace with LLM-backed or sophisticated rule-based plan generation.
 */
export async function generatePlan(
  request: RequestEnvelope,
  datasets: DatasetCandidate[],
  assumptions: SpatialAssumption[],
  _context: AgentContext
): Promise<AgentResult<AnalysisPlan>> {
  const planId = randomUUID();
  const steps: PlanNode[] = [];
  const warnings: PlanWarning[] = [];
  const lowerPrompt = request.rawPrompt.toLowerCase();

  // Build steps from detected operations
  if (request.operations.includes("buffer") || lowerPrompt.includes("buffer")) {
    const distMatch = lowerPrompt.match(/(\d+)\s*(mile|km|meter|kilometer|m)s?/i);
    steps.push({
      id: `step-${steps.length + 1}`,
      toolName: "buffer-features",
      inputRefs: [datasets[0]?.datasetId ?? "input"],
      parameters: {
        distance: distMatch ? Number(distMatch[1]) : 10,
        unit: distMatch?.[2] ?? "miles",
      },
      executionBoundaryHint: "client",
    });
    warnings.push({
      code: "buffer-perf",
      severity: "medium",
      message: "Large buffer distances may cause performance issues",
      affectedSteps: [`step-${steps.length}`],
    });
  }

  if (request.operations.includes("intersect") || lowerPrompt.includes("intersect")) {
    const prevId = steps.length > 0 ? steps[steps.length - 1]!.id : datasets[0]?.datasetId ?? "input";
    steps.push({
      id: `step-${steps.length + 1}`,
      toolName: "intersect-layers",
      inputRefs: [
        prevId,
        datasets[1]?.datasetId ?? "input-2",
      ],
      executionBoundaryHint: "arcgis-service",
    });
  }

  if (request.operations.includes("spatial-filter") || lowerPrompt.includes("within")) {
    steps.push({
      id: `step-${steps.length + 1}`,
      toolName: "query-features",
      inputRefs: [datasets[0]?.datasetId ?? "input"],
      parameters: { spatialRel: "within" },
      executionBoundaryHint: "arcgis-service",
    });
  }

  // Default: query features if no operations matched
  if (steps.length === 0) {
    steps.push({
      id: "step-1",
      toolName: "query-features",
      inputRefs: [datasets[0]?.datasetId ?? "input"],
      parameters: { where: "1=1" },
      executionBoundaryHint: "client",
    });
  }

  // Always add an output step
  steps.push({
    id: `step-${steps.length + 1}`,
    toolName: "create-output",
    inputRefs: [steps[steps.length - 1]!.id],
    executionBoundaryHint: "client",
  });

  const plan: AnalysisPlan = {
    planId,
    request,
    datasets,
    assumptions,
    steps,
    warnings,
    outputName: `analysis_${new Date().toISOString().split("T")[0]}`,
    createdAt: new Date().toISOString(),
  };

  return {
    agentName: "workflow-planner",
    payload: plan,
  };
}

/** @deprecated Use generatePlan instead */
export function buildDraftPlan(
  request: RequestEnvelope,
  datasets: DatasetCandidate[],
  assumptions: SpatialAssumption[]
): AnalysisPlan {
  return {
    planId: `plan-${Date.now()}`,
    request,
    datasets,
    assumptions,
    warnings: [],
    outputName: "analysis_output",
    createdAt: new Date().toISOString(),
    steps: [{
      id: "step-1",
      toolName: "query-features",
      inputRefs: [],
      parameters: {},
    }],
  };
}
