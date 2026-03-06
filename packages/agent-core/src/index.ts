export interface AgentContext {
  sessionId: string;
  userId?: string;
  traceId: string;
}

export interface AgentResult<TPayload> {
  agentName: string;
  payload: TPayload;
  warnings?: string[];
}
