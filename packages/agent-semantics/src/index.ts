import type { SpatialAssumption } from "@geoworkbench/workflow-schema";
import type { AgentContext, AgentResult } from "@geoworkbench/agent-core";

/**
 * Derives spatial assumptions from the raw prompt.
 *
 * Normalizes imprecise spatial language into structured assumptions
 * that the planner can use.
 */
export async function normalizeSemantics(
  rawPrompt: string,
  _context: AgentContext
): Promise<AgentResult<SpatialAssumption[]>> {
  const lp = rawPrompt.toLowerCase();
  const assumptions: SpatialAssumption[] = [];

  if (lp.includes("near") || lp.includes("close to") || lp.includes("nearby")) {
    assumptions.push({
      code: "near-euclidean-default",
      label: "Near interpreted as Euclidean proximity",
      description: "Default to Euclidean distance unless a network analysis source is explicitly configured.",
    });
  }

  if (lp.includes("buffer") || lp.includes("within")) {
    assumptions.push({
      code: "buffer-planar",
      label: "Planar buffer assumed",
      description: "Using planar buffer method. For large extents, consider geodesic.",
    });
  }

  if (lp.includes("overlap") || lp.includes("intersect")) {
    assumptions.push({
      code: "intersection-full-geometry",
      label: "Full geometry intersection",
      description: "Spatial intersection uses full geometry, not centroids.",
    });
  }

  if (lp.includes("largest") || lp.includes("biggest") || lp.includes("most")) {
    assumptions.push({
      code: "rank-by-area-or-count",
      label: "Ranking heuristic",
      description: "Ranking uses area for polygons, count for other geometry types.",
    });
  }

  if (lp.match(/\d+\s*(mile|km|meter|foot|feet|yard)/i)) {
    assumptions.push({
      code: "distance-unit-detected",
      label: "Explicit distance unit",
      description: "Distance unit extracted from prompt will be used as-is.",
    });
  }

  return {
    agentName: "spatial-semantics",
    payload: assumptions,
  };
}

/** @deprecated Use normalizeSemantics instead */
export function deriveDefaultAssumptions(rawPrompt: string): SpatialAssumption[] {
  const assumptions: SpatialAssumption[] = [];

  if (rawPrompt.toLowerCase().includes("near")) {
    assumptions.push({
      code: "near-euclidean-default",
      label: "Near interpreted as Euclidean proximity",
      description: "Default to Euclidean distance unless a network analysis source is explicitly configured."
    });
  }

  return assumptions;
}
