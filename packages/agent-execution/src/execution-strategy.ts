/**
 * Execution Strategy Agent
 * 
 * Determines execution placement for plan nodes.
 */
import { randomUUID } from "node:crypto";
import type {
  AnalysisPlan,
  ExecutionStrategy,
  ExecutionBoundary,
} from "@geoworkbench/workflow-schema";
import type { AgentContext, AgentResult } from "@geoworkbench/agent-core";

/**
 * Determines execution strategy for a validated plan.
 * 
 * Considers:
 * - Dataset types and sizes
 * - Tool requirements
 * - Performance characteristics
 * - Output requirements
 */
export async function determineExecutionStrategy(
  plan: AnalysisPlan,
  context: AgentContext
): Promise<AgentResult<ExecutionStrategy>> {
  const strategyId = randomUUID();

  const nodeStrategies = plan.steps.map((step) => {
    let boundary: ExecutionBoundary = "client";
    let rationale = "Default to client-side execution";

    // Use hint if provided
    if (step.executionBoundaryHint) {
      boundary = step.executionBoundaryHint;
      rationale = `Using plan hint: ${step.executionBoundaryHint}`;
    } else {
      // Determine based on tool name
      if (step.toolName.includes("raster") || step.toolName.includes("imagery")) {
        boundary = "geoai-runtime";
        rationale = "Raster operations should run on GeoAI runtime";
      } else if (
        step.toolName.includes("geoprocessing") ||
        step.toolName.includes("publish")
      ) {
        boundary = "arcgis-service";
        rationale = "Geoprocessing and publish operations require ArcGIS server";
      } else if (step.toolName.includes("query") || step.toolName.includes("buffer")) {
        // Could be client or server depending on data size
        // For now, default to client
        boundary = "client";
        rationale = "Simple spatial operations can run client-side";
      }
    }

    return {
      nodeId: step.id,
      boundary,
      rationale,
    };
  });

  // Check if all are client-side
  const requiresServer = nodeStrategies.some((ns) => ns.boundary !== "client");

  const strategy: ExecutionStrategy = {
    strategyId,
    planId: plan.planId,
    nodeStrategies,
    requiresApproval: requiresServer,
  };

  return {
    agentName: "execution-strategy",
    payload: strategy,
  };
}
