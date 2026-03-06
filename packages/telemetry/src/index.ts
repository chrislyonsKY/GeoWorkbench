export interface LogEvent {
  eventName: string;
  traceId: string;
  timestampUtc: string;
  details?: Record<string, unknown>;
}

export function createLogEvent(eventName: string, traceId: string, details?: Record<string, unknown>): LogEvent {
  return {
    eventName,
    traceId,
    timestampUtc: new Date().toISOString(),
    details
  };
}
