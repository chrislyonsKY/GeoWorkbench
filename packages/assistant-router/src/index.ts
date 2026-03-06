import type { RequestEnvelope } from "@geoworkbench/workflow-schema";

export type RouteTarget =
  | "help"
  | "intent"
  | "discovery"
  | "planner"
  | "review"
  | "execution"
  | "output";

export function routeRequest(envelope: RequestEnvelope): RouteTarget {
  switch (envelope.requestType) {
    case "navigation":
    case "discovery":
      return "discovery";
    case "analysis":
      return "intent";
    case "export":
      return "output";
    case "explain":
    default:
      return "help";
  }
}
