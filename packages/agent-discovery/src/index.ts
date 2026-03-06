import type { DatasetCandidate, RequestEnvelope } from "@geoworkbench/workflow-schema";
import type { AgentContext, AgentResult } from "@geoworkbench/agent-core";

export interface CatalogSearchPort {
  search: (query: string, entities?: string[]) => Promise<DatasetCandidate[]>;
}

/**
 * Discovers matching datasets for a request envelope.
 */
export async function discoverDatasets(
  envelope: RequestEnvelope,
  catalog: CatalogSearchPort,
  _context: AgentContext
): Promise<AgentResult<DatasetCandidate[]>> {
  const datasets = await catalog.search(envelope.rawPrompt, envelope.entities);

  const warnings: string[] = [];
  if (datasets.length === 0) {
    warnings.push("No datasets found matching the request.");
  } else if (datasets.every((d) => d.confidence < 0.6)) {
    warnings.push("All discovered datasets have low confidence scores.");
  }

  return {
    agentName: "dataset-discovery",
    payload: datasets,
    ...(warnings.length > 0 ? { warnings } : {}),
  };
}
