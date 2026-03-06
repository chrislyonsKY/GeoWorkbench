import type { DatasetCandidate } from "@geoworkbench/workflow-schema";

/**
 * Registered dataset catalog.
 * 
 * TODO: Replace with database-backed catalog with harvested metadata.
 */
const CATALOG: DatasetCandidate[] = [
  {
    datasetId: "us-counties",
    serviceUrl: "https://services.arcgis.com/P3ePLMYs2RVChkJx/ArcGIS/rest/services/USA_Counties_Generalized/FeatureServer",
    layerId: 0,
    title: "US Counties",
    geometryType: "polygon",
    confidence: 0.92,
  },
  {
    datasetId: "us-cities",
    serviceUrl: "https://services.arcgis.com/P3ePLMYs2RVChkJx/ArcGIS/rest/services/USA_Major_Cities/FeatureServer",
    layerId: 0,
    title: "US Major Cities",
    geometryType: "point",
    confidence: 0.88,
  },
  {
    datasetId: "us-states",
    serviceUrl: "https://services.arcgis.com/P3ePLMYs2RVChkJx/ArcGIS/rest/services/USA_States_Generalized/FeatureServer",
    layerId: 0,
    title: "US States",
    geometryType: "polygon",
    confidence: 0.90,
  },
  {
    datasetId: "world-countries",
    serviceUrl: "https://services.arcgis.com/P3ePLMYs2RVChkJx/ArcGIS/rest/services/World_Countries/FeatureServer",
    layerId: 0,
    title: "World Countries",
    geometryType: "polygon",
    confidence: 0.85,
  },
];

/** Aliases for fuzzy entity matching. */
const ALIASES: Record<string, string[]> = {
  "us-counties": ["county", "counties", "us county"],
  "us-cities": ["city", "cities", "us city", "major cities", "towns"],
  "us-states": ["state", "states", "us state"],
  "world-countries": ["country", "countries", "nations", "world"],
};

/**
 * Search the registered catalog by entities and raw query.
 *
 * Returns ranked candidates with confidence scores.
 */
export async function searchCatalog(
  query: string,
  entities: string[] = []
): Promise<DatasetCandidate[]> {
  const lower = query.toLowerCase();
  const scored = CATALOG.map((ds) => {
    let score = 0;

    // Title matching
    if (lower.includes(ds.title.toLowerCase())) score += 0.4;

    // Alias matching against entities
    const aliases = ALIASES[ds.datasetId] ?? [];
    for (const entity of entities) {
      const ent = entity.toLowerCase();
      if (aliases.some((a) => a.includes(ent) || ent.includes(a))) score += 0.5;
      if (ds.title.toLowerCase().includes(ent)) score += 0.3;
    }

    // Raw query token matching
    for (const alias of aliases) {
      if (lower.includes(alias)) score += 0.3;
    }

    return {
      ...ds,
      confidence: Math.min(ds.confidence + score, 0.99),
    };
  });

  return scored
    .filter((d) => d.confidence > 0.5)
    .sort((a, b) => b.confidence - a.confidence);
}
