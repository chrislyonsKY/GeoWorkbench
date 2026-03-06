/**
 * GeoWorkbench Orchestration API
 * 
 * Responsibilities:
 * - Request orchestration and routing
 * - Session management
 * - Dataset discovery coordination
 * - Plan generation and review
 * - Execution strategy and coordination
 * - Artifact persistence
 */
import express from "express";
import cors from "cors";
import { randomUUID } from "node:crypto";
import { config } from "./config.js";
import { logger, createRequestLogger } from "./logger.js";
import { healthHandler } from "./routes/health.js";
import { draftHandler } from "./routes/draft.js";
import { getReviewHandler } from "./routes/review.js";
import { executeHandler } from "./routes/execute.js";
import { getSessionHandler, createSessionHandler, updateSessionHandler } from "./routes/session.js";

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Request correlation ID middleware
app.use((req, res, next) => {
  const correlationId = req.headers["x-correlation-id"] as string || randomUUID();
  res.setHeader("x-correlation-id", correlationId);
  req.log = createRequestLogger(correlationId);
  next();
});

// Request logging middleware
app.use((req, res, next) => {
  const start = Date.now();
  res.on("finish", () => {
    const duration = Date.now() - start;
    req.log.info({
      method: req.method,
      path: req.path,
      status: res.statusCode,
      duration,
    }, "request completed");
  });
  next();
});

// Routes
app.get("/health", healthHandler);

// API v1 routes
app.post("/api/v1/draft", draftHandler);
app.get("/api/v1/reviews/:reviewId", getReviewHandler);
app.post("/api/v1/execute", executeHandler);
app.get("/api/v1/sessions/:sessionId", getSessionHandler);
app.post("/api/v1/sessions", createSessionHandler);
app.patch("/api/v1/sessions/:sessionId", updateSessionHandler);

// TODO: Add artifact endpoints - GET /api/v1/artifacts/:artifactId

// Error handling middleware
app.use((err: Error, req: express.Request, res: express.Response, _next: express.NextFunction) => {
  req.log.error({ err }, "unhandled error");
  res.status(500).json({
    error: "internal_server_error",
    message: config.nodeEnv === "development" ? err.message : "An error occurred",
  });
});

// Start server
const server = app.listen(config.apiPort, () => {
  logger.info({ port: config.apiPort, env: config.nodeEnv }, "API server started");
});

// Graceful shutdown
process.on("SIGTERM", () => {
  logger.info("SIGTERM received, shutting down gracefully");
  server.close(() => {
    logger.info("server closed");
    process.exit(0);
  });
});

// TypeScript augmentation for request logger
declare module "express-serve-static-core" {
  interface Request {
    log: ReturnType<typeof createRequestLogger>;
  }
}

