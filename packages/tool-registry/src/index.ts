import type { ExecutionBoundary } from "@geoworkbench/workflow-schema";

export type ToolCategory = "catalog" | "vector-gis" | "geoai-raster" | "output";
export type ToolAdapter = "arcgis" | "geoai" | "client";

export interface RegisteredTool {
  key: string;
  displayName: string;
  description: string;
  category: ToolCategory;
  adapter: ToolAdapter;
  defaultBoundary: ExecutionBoundary;
  inputSchema?: Record<string, string>;
  outputSchema?: Record<string, string>;
}

/**
 * Canonical tool registry.
 * Every executable plan node must reference a tool registered here.
 */
export const TOOL_REGISTRY: ReadonlyMap<string, RegisteredTool> = new Map<string, RegisteredTool>([
  // Catalog / discovery
  ["resolve-dataset", {
    key: "resolve-dataset",
    displayName: "Resolve Dataset",
    description: "Resolve a dataset from the catalog by ID or search term.",
    category: "catalog",
    adapter: "client",
    defaultBoundary: "client",
  }],
  ["inspect-schema", {
    key: "inspect-schema",
    displayName: "Inspect Schema",
    description: "Inspect the field schema of a dataset.",
    category: "catalog",
    adapter: "client",
    defaultBoundary: "client",
  }],

  // Vector GIS
  ["query-features", {
    key: "query-features",
    displayName: "Query Features",
    description: "Query a feature layer with optional where clause and geometry filter.",
    category: "vector-gis",
    adapter: "arcgis",
    defaultBoundary: "arcgis-service",
  }],
  ["buffer-features", {
    key: "buffer-features",
    displayName: "Buffer Features",
    description: "Create buffer polygons around input features.",
    category: "vector-gis",
    adapter: "arcgis",
    defaultBoundary: "client",
    inputSchema: { distance: "number", unit: "string" },
  }],
  ["intersect-layers", {
    key: "intersect-layers",
    displayName: "Intersect Layers",
    description: "Compute geometric intersection of two layers.",
    category: "vector-gis",
    adapter: "arcgis",
    defaultBoundary: "arcgis-service",
  }],
  ["spatial-join", {
    key: "spatial-join",
    displayName: "Spatial Join",
    description: "Join attributes from one layer to another based on spatial relationship.",
    category: "vector-gis",
    adapter: "arcgis",
    defaultBoundary: "arcgis-service",
  }],
  ["clip-layer", {
    key: "clip-layer",
    displayName: "Clip Layer",
    description: "Clip features in a layer to the extent of a clip geometry.",
    category: "vector-gis",
    adapter: "arcgis",
    defaultBoundary: "arcgis-service",
  }],
  ["summarize-statistics", {
    key: "summarize-statistics",
    displayName: "Summarize Statistics",
    description: "Calculate summary statistics for fields in a feature layer.",
    category: "vector-gis",
    adapter: "arcgis",
    defaultBoundary: "arcgis-service",
  }],
  ["dissolve-features", {
    key: "dissolve-features",
    displayName: "Dissolve Features",
    description: "Aggregate features by attribute value and merge geometries.",
    category: "vector-gis",
    adapter: "arcgis",
    defaultBoundary: "arcgis-service",
  }],
  ["project-layer", {
    key: "project-layer",
    displayName: "Project Layer",
    description: "Reproject features to a different spatial reference.",
    category: "vector-gis",
    adapter: "arcgis",
    defaultBoundary: "client",
  }],

  // GeoAI / raster
  ["load-imagery", {
    key: "load-imagery",
    displayName: "Load Imagery",
    description: "Load imagery from a registered source.",
    category: "geoai-raster",
    adapter: "geoai",
    defaultBoundary: "geoai-runtime",
  }],
  ["run-segmentation", {
    key: "run-segmentation",
    displayName: "Run Segmentation",
    description: "Run semantic segmentation on imagery.",
    category: "geoai-raster",
    adapter: "geoai",
    defaultBoundary: "geoai-runtime",
  }],
  ["run-detection", {
    key: "run-detection",
    displayName: "Run Detection",
    description: "Run object detection on imagery.",
    category: "geoai-raster",
    adapter: "geoai",
    defaultBoundary: "geoai-runtime",
  }],
  ["run-change-detection", {
    key: "run-change-detection",
    displayName: "Run Change Detection",
    description: "Detect changes between two imagery dates.",
    category: "geoai-raster",
    adapter: "geoai",
    defaultBoundary: "geoai-runtime",
  }],
  ["extract-features", {
    key: "extract-features",
    displayName: "Extract Features",
    description: "Extract vector features from raster analysis results.",
    category: "geoai-raster",
    adapter: "geoai",
    defaultBoundary: "geoai-runtime",
  }],

  // Output
  ["create-output", {
    key: "create-output",
    displayName: "Create Output",
    description: "Materialize analysis results as a durable artifact.",
    category: "output",
    adapter: "client",
    defaultBoundary: "client",
  }],
  ["publish-output", {
    key: "publish-output",
    displayName: "Publish Output",
    description: "Publish output to ArcGIS Online or Enterprise.",
    category: "output",
    adapter: "arcgis",
    defaultBoundary: "arcgis-service",
  }],
  ["export-output", {
    key: "export-output",
    displayName: "Export Output",
    description: "Export output as GeoJSON, CSV, or other format.",
    category: "output",
    adapter: "client",
    defaultBoundary: "client",
  }],
]);

/** Look up a tool by key. Returns undefined for unregistered tools. */
export function getTool(key: string): RegisteredTool | undefined {
  return TOOL_REGISTRY.get(key);
}

/** Check whether a tool key is registered. */
export function isToolRegistered(key: string): boolean {
  return TOOL_REGISTRY.has(key);
}

/** Return all tools for a given category. */
export function getToolsByCategory(category: ToolCategory): RegisteredTool[] {
  return [...TOOL_REGISTRY.values()].filter((t) => t.category === category);
}

/** Return all tools for a given adapter. */
export function getToolsByAdapter(adapter: ToolAdapter): RegisteredTool[] {
  return [...TOOL_REGISTRY.values()].filter((t) => t.adapter === adapter);
}
