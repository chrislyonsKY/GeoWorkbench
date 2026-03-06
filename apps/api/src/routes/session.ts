/**
 * Session endpoint - manages session state.
 * 
 * Session state includes:
 * - Current plan/review references
 * - Created artifacts
 * - Selected datasets
 * - AOI references
 */
import type { Request, Response } from "express";
import { randomUUID } from "node:crypto";
import type { SessionState } from "@geoworkbench/workflow-schema";

// TODO: Replace with actual session store (Redis or database)
const mockSessions = new Map<string, SessionState>();

export async function getSessionHandler(req: Request, res: Response) {
  const sessionId = req.params.sessionId;

  if (!sessionId) {
    return res.status(400).json({
      error: "bad_request",
      message: "sessionId is required",
    });
  }

  req.log.info({ sessionId }, "fetching session");

  let session = mockSessions.get(sessionId);

  if (!session) {
    // Create new session if not found
    session = {
      sessionId,
      artifacts: [],
      selectedDatasets: {},
    };
    mockSessions.set(sessionId, session);
  }

  res.json({
    success: true,
    session,
  });
}

export async function createSessionHandler(req: Request, res: Response) {
  const sessionId = randomUUID();

  const session: SessionState = {
    sessionId,
    artifacts: [],
    selectedDatasets: {},
  };

  mockSessions.set(sessionId, session);

  req.log.info({ sessionId }, "session created");

  res.json({
    success: true,
    session,
  });
}

export async function updateSessionHandler(req: Request, res: Response) {
  const sessionId = req.params.sessionId;

  if (!sessionId) {
    return res.status(400).json({
      error: "bad_request",
      message: "sessionId is required",
    });
  }

  const updates = req.body;

  req.log.info({ sessionId, updates }, "updating session");

  const session = mockSessions.get(sessionId);

  if (!session) {
    return res.status(404).json({
      error: "not_found",
      message: "Session not found",
    });
  }

  // Merge updates
  const updatedSession = { ...session, ...updates, sessionId };
  mockSessions.set(sessionId, updatedSession);

  res.json({
    success: true,
    session: updatedSession,
  });
}
