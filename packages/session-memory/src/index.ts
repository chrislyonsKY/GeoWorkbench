/**
 * Explicit bounded session state.
 *
 * Keep this structure serializable and suitable for replay of user actions.
 */
export interface SessionState {
  sessionId: string;
  lastPrompt?: string;
  lastPlanId?: string;
  lastReviewId?: string;
  artifactIds: string[];
  selectedDatasetIds: string[];
}

/**
 * Creates a minimal session state object.
 */
export function createSessionState(sessionId: string): SessionState {
  return {
    sessionId,
    artifactIds: [],
    selectedDatasetIds: [],
  };
}
