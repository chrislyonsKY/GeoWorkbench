/**
 * Intent Interpretation Agent
 * 
 * Converts natural language into a typed RequestEnvelope.
 */
import type { RequestEnvelope, RequestType } from "@geoworkbench/workflow-schema";
import type { AgentContext, AgentResult } from "@geoworkbench/agent-core";

/**
 * Interprets user intent from natural language prompt.
 * 
 * TODO: Replace with actual LLM-backed implementation using OpenAI API
 */
export async function interpretIntent(
  prompt: string,
  context: AgentContext
): Promise<AgentResult<RequestEnvelope>> {
  // Simple keyword-based mock interpretation
  const lowerPrompt = prompt.toLowerCase();
  
  let requestType: RequestType = "analysis";
  if (lowerPrompt.includes("show") || lowerPrompt.includes("find")) {
    requestType = "discovery";
  } else if (lowerPrompt.includes("explain") || lowerPrompt.includes("why")) {
    requestType = "explain";
  } else if (lowerPrompt.includes("export") || lowerPrompt.includes("download")) {
    requestType = "export";
  }

  // Extract simple entities (very naive implementation)
  const entities: string[] = [];
  if (lowerPrompt.includes("county") || lowerPrompt.includes("counties")) {
    entities.push("counties");
  }
  if (lowerPrompt.includes("city") || lowerPrompt.includes("cities")) {
    entities.push("cities");
  }

  // Extract operations
  const operations: string[] = [];
  if (lowerPrompt.includes("buffer")) {
    operations.push("buffer");
  }
  if (lowerPrompt.includes("intersect") || lowerPrompt.includes("overlap")) {
    operations.push("intersect");
  }
  if (lowerPrompt.includes("within") || lowerPrompt.includes("inside")) {
    operations.push("spatial-filter");
  }

  const envelope: RequestEnvelope = {
    requestType,
    rawPrompt: prompt,
    entities,
    operations,
    parameters: {},
    outputIntent: "temporary-layer",
  };

  return {
    agentName: "intent-interpreter",
    payload: envelope,
    warnings: ["Using simple keyword-based interpretation. Replace with LLM."],
  };
}

/** @deprecated Use interpretIntent instead */
export function createDraftEnvelope(rawPrompt: string): RequestEnvelope {
  return {
    requestType: "analysis",
    rawPrompt,
    entities: [],
    operations: [],
    parameters: {}
  };
}
