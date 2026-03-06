/**
 * Health check route.
 */
import type { Request, Response } from "express";
import { config } from "../config.js";

export function healthHandler(_req: Request, res: Response) {
  res.json({
    ok: true,
    service: "geoworkbench-api",
    version: "0.1.0",
    environment: config.nodeEnv,
    timestamp: new Date().toISOString(),
  });
}
