export type RequestType = "navigation" | "discovery" | "analysis" | "explain" | "export";

export interface RequestEnvelope {
  requestType: RequestType;
  rawPrompt: string;
  entities: string[];
  operations: string[];
  parameters: Record<string, unknown>;
  outputIntent?: "temporary-layer" | "persistent-layer" | "download";
}

export interface DatasetCandidate {
  datasetId: string;
  serviceUrl: string;
  layerId: number;
  title: string;
  geometryType: "point" | "polyline" | "polygon" | "table" | "raster" | "unknown";
  confidence: number;
  warnings?: string[];
}

export interface SpatialAssumption {
  code: string;
  label: string;
  description: string;
}

// Plan warnings
export interface PlanWarning {
  code: string;
  severity: "high" | "medium" | "low";
  message: string;
  affectedSteps?: string[];
}

// Execution types (defined early for use in PlanNode)
export type ExecutionBoundary = "client" | "arcgis-service" | "server-vector" | "geoai-runtime";

export interface PlanNode {
  id: string;
  toolName: string;
  inputRefs: string[];
  parameters?: Record<string, unknown>;
  executionBoundaryHint?: ExecutionBoundary;
}

export interface AnalysisPlan {
  planId: string;
  request: RequestEnvelope;
  datasets: DatasetCandidate[];
  assumptions: SpatialAssumption[];
  steps: PlanNode[];
  warnings: PlanWarning[];
  outputName: string;
  createdAt: string;
}

export interface ReviewArtifact {
  reviewId: string;
  planId: string;
  datasets: Array<{
    title: string;
    type: string;
    confidence: number;
  }>;
  orderedOperations: Array<{
    step: number;
    operation: string;
    description: string;
  }>;
  assumptions: Array<{
    label: string;
    description: string;
  }>;
  warnings: string[];
  outputName: string;
  expectedOutputType: string;
  executionSummary: string;
  canRevise: boolean;
  createdAt: string;
}

export interface ProvenanceRecord {
  prompt: string;
  planId: string;
  createdAtUtc: string;
  datasetIds: string[];
  toolNames: string[];
  assumptions: string[];
  executionStrategy: string;
  runtimeVersions?: Record<string, string>;
}

// Validation types
export type ValidationSeverity = "blocking" | "warning" | "info";

export interface ValidationFinding {
  severity: ValidationSeverity;
  code: string;
  message: string;
  affectedNodeId?: string;
  affectedDatasetId?: string;
}

export interface ValidationResult {
  valid: boolean;
  findings: ValidationFinding[];
}

// Execution strategy types
export interface ExecutionStrategy {
  strategyId: string;
  planId: string;
  nodeStrategies: Array<{
    nodeId: string;
    boundary: ExecutionBoundary;
    rationale: string;
  }>;
  estimatedCost?: string;
  requiresApproval: boolean;
}

export type ExecutionStatus = "pending" | "running" | "completed" | "failed" | "cancelled";

export interface ExecutionJob {
  jobId: string;
  planId: string;
  status: ExecutionStatus;
  startedAt?: string;
  completedAt?: string;
  currentNodeId?: string;
  error?: string;
  artifacts: string[];
}

// Output types
export interface OutputArtifact {
  artifactId: string;
  planId: string;
  jobId: string;
  name: string;
  type: "layer" | "table" | "file" | "service";
  url?: string;
  metadata: Record<string, unknown>;
  provenance: ProvenanceRecord;
  createdAt: string;
}

// Session types
export interface SessionState {
  sessionId: string;
  currentPlanId?: string;
  currentReviewId?: string;
  artifacts: string[];
  selectedDatasets: Record<string, string>; // datasetAlias -> datasetId
  aoiReference?: string;
}

// Dataset selection (refined from candidate)
export interface DatasetSelection {
  datasetId: string;
  sourceType: "arcgis-feature-service" | "arcgis-map-service" | "ogc-api" | "geojson" | "cog" | "postgis" | "custom";
  serviceUrl: string;
  layerId?: number;
  alias: string;
  confidence: number;
  alternatives?: DatasetCandidate[];
}

// Plan warnings
