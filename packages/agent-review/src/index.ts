import { randomUUID } from "node:crypto";
import type { AnalysisPlan, ReviewArtifact } from "@geoworkbench/workflow-schema";
import type { AgentContext, AgentResult } from "@geoworkbench/agent-core";

/**
 * Creates a user-facing review artifact from an analysis plan.
 */
export async function generateReview(
  plan: AnalysisPlan,
  _context: AgentContext
): Promise<AgentResult<ReviewArtifact>> {
  const reviewId = randomUUID();

  const review: ReviewArtifact = {
    reviewId,
    planId: plan.planId,
    datasets: plan.datasets.map((ds) => ({
      title: ds.title,
      type: ds.geometryType,
      confidence: ds.confidence,
    })),
    orderedOperations: plan.steps
      .filter((s) => s.toolName !== "create-output")
      .map((step, index) => ({
        step: index + 1,
        operation: step.toolName,
        description: describeStep(step.toolName, step.parameters),
      })),
    assumptions: plan.assumptions.map((a) => ({
      label: a.label,
      description: a.description,
    })),
    warnings: plan.warnings.map((w) => w.message),
    outputName: plan.outputName,
    expectedOutputType: inferOutputType(plan),
    executionSummary: summarizeExecution(plan),
    canRevise: true,
    createdAt: new Date().toISOString(),
  };

  return {
    agentName: "plan-review",
    payload: review,
  };
}

function describeStep(tool: string, params?: Record<string, unknown>): string {
  switch (tool) {
    case "buffer-features":
      return `Buffer features by ${params?.distance ?? "?"} ${params?.unit ?? "units"}`;
    case "intersect-layers":
      return "Find spatial intersection between layers";
    case "query-features":
      return "Query and filter features";
    case "spatial-join":
      return "Join layers based on spatial relationship";
    case "clip-layer":
      return "Clip features to boundary";
    case "dissolve-features":
      return "Dissolve features by common attribute";
    case "summarize-statistics":
      return "Calculate summary statistics";
    default:
      return tool;
  }
}

function inferOutputType(plan: AnalysisPlan): string {
  const analysisSteps = plan.steps.filter((s) => s.toolName !== "create-output");
  const last = analysisSteps[analysisSteps.length - 1];
  if (!last) return "unknown";
  if (last.toolName.includes("buffer") || last.toolName.includes("intersect")) return "polygon layer";
  if (last.toolName.includes("query")) return (plan.datasets[0]?.geometryType ?? "feature") + " layer";
  return "feature layer";
}

function summarizeExecution(plan: AnalysisPlan): string {
  const hints = plan.steps.map((s) => s.executionBoundaryHint).filter(Boolean);
  const unique = [...new Set(hints)];
  const opCount = plan.steps.filter((s) => s.toolName !== "create-output").length;
  if (unique.length === 1 && unique[0] === "client") return `Client-side analysis with ${opCount} operation${opCount !== 1 ? "s" : ""}`;
  if (unique.every((h) => h === "arcgis-service" || h === "server-vector")) return `Server-side analysis with ${opCount} operation${opCount !== 1 ? "s" : ""}`;
  return `Hybrid analysis with ${opCount} operation${opCount !== 1 ? "s" : ""}`;
}

/** @deprecated Use generateReview instead */
export function createReviewArtifact(plan: AnalysisPlan): ReviewArtifact {
  return {
    reviewId: randomUUID(),
    planId: plan.planId,
    datasets: plan.datasets.map((d) => ({ title: d.title, type: d.geometryType, confidence: d.confidence })),
    orderedOperations: plan.steps.map((s, i) => ({ step: i + 1, operation: s.toolName, description: s.toolName })),
    assumptions: plan.assumptions.map((a) => ({ label: a.label, description: a.description })),
    warnings: plan.warnings.map((w) => w.message),
    outputName: plan.outputName,
    expectedOutputType: "feature layer",
    executionSummary: "Hybrid analysis",
    canRevise: true,
    createdAt: new Date().toISOString(),
  };
}
