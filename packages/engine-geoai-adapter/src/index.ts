/**
 * GeoAI execution adapter boundary.
 *
 * This package owns calls to future Python/FastAPI/worker-backed raster and ML
 * pipelines. Higher-level code should not depend on runtime specifics.
 */
export interface GeoAiExecutionRequest {
  toolKey: string;
  payload: Record<string, unknown>;
}

export interface GeoAiExecutionResult {
  status: 'success' | 'error';
  message: string;
  outputRef?: string;
}

/**
 * Executes a registered GeoAI-backed tool.
 * TODO: Replace stub with real service dispatch.
 */
export async function executeGeoAiTool(
  request: GeoAiExecutionRequest,
): Promise<GeoAiExecutionResult> {
  return {
    status: 'success',
    message: `GeoAI adapter stub executed ${request.toolKey}`,
    outputRef: `geoai:${request.toolKey}:stub-output`,
  };
}
