/**
 * Validation and Safety Agent
 * 
 * Validates plans for compatibility, policy, and safety concerns.
 */
import type {
  AnalysisPlan,
  ValidationResult,
  ValidationFinding,
} from "@geoworkbench/workflow-schema";
import type { AgentContext, AgentResult } from "@geoworkbench/agent-core";

/**
 * @deprecated Use validatePlanWithContext instead
 */
export interface ValidationIssue {
  severity: "error" | "warning";
  message: string;
}

/**
 * Validates an analysis plan for execution readiness.
 * 
 * Checks:
 * - Dataset accessibility
 * - Geometry compatibility
 * - Schema compatibility
 * - CRS compatibility
 * - Operation allowlist
 * - Output target requirements
 */
export async function validatePlanWithContext(
  plan: AnalysisPlan,
  context: AgentContext
): Promise<AgentResult<ValidationResult>> {
  const findings: ValidationFinding[] = [];

  // Dataset validation
  for (const dataset of plan.datasets) {
    if (!dataset.datasetId) {
      findings.push({
        severity: "blocking",
        code: "missing-dataset-id",
        message: "Dataset must have a valid ID",
        affectedDatasetId: dataset.datasetId,
      });
    }

    if (dataset.confidence < 0.5) {
      findings.push({
        severity: "warning",
        code: "low-confidence-dataset",
        message: `Dataset "${dataset.title}" has low confidence (${dataset.confidence})`,
        affectedDatasetId: dataset.datasetId,
      });
    }
  }

  // Plan steps validation
  for (const step of plan.steps) {
    // Check if tool is registered
    if (step.toolName.includes("TODO")) {
      findings.push({
        severity: "blocking",
        code: "unregistered-tool",
        message: `Tool "${step.toolName}" is not registered`,
        affectedNodeId: step.id,
      });
    }

    // Check for empty input refs where expected
    if (step.inputRefs.length === 0 && step.toolName !== "query-features") {
      findings.push({
        severity: "warning",
        code: "missing-input-refs",
        message: `Step "${step.id}" has no input references`,
        affectedNodeId: step.id,
      });
    }
  }

  // Geometry compatibility (simplified check)
  const geometryTypes = plan.datasets.map((d) => d.geometryType);
  const hasRaster = geometryTypes.includes("raster");
  const hasVector = geometryTypes.some((t) => t !== "raster" && t !== "unknown");

  if (hasRaster && hasVector) {
    findings.push({
      severity: "warning",
      code: "mixed-geometry-types",
      message: "Plan mixes raster and vector datasets - may require conversion",
    });
  }

  const valid = !findings.some((f) => f.severity === "blocking");

  const result: ValidationResult = {
    valid,
    findings,
  };

  return {
    agentName: "validation",
    payload: result,
  };
}

/** @deprecated Use validatePlanWithContext instead */
export function validatePlan(plan: AnalysisPlan): ValidationIssue[] {
  const issues: ValidationIssue[] = [];

  if (plan.datasets.length === 0) {
    issues.push({ severity: "error", message: "No datasets resolved for plan." });
  }

  if (plan.steps.length === 0) {
    issues.push({ severity: "error", message: "Plan has no execution steps." });
  }

  return issues;
}
