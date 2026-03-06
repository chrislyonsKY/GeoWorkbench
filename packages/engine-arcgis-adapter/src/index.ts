/**
 * ArcGIS execution adapter boundary.
 *
 * This package owns ArcGIS-specific runtime calls once real implementation
 * begins. Keep portal/auth/service details out of higher-level planning code.
 */
export interface ArcgisExecutionRequest {
  toolKey: string;
  payload: Record<string, unknown>;
}

export interface ArcgisExecutionResult {
  status: 'success' | 'error';
  message: string;
  outputRef?: string;
}

/**
 * Executes a registered ArcGIS-backed tool.
 * TODO: Replace stub with real ArcGIS REST / SDK integration.
 */
export async function executeArcgisTool(
  request: ArcgisExecutionRequest,
): Promise<ArcgisExecutionResult> {
  return {
    status: 'success',
    message: `ArcGIS adapter stub executed ${request.toolKey}`,
    outputRef: `arcgis:${request.toolKey}:stub-output`,
  };
}
