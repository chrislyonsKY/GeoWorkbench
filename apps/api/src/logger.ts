/**
 * Structured logger using Pino.
 */
import pino from "pino";
import type { LoggerOptions } from "pino";
import { config } from "./config.js";

const loggerOptions: LoggerOptions = {
  level: config.logLevel,
};

if (config.nodeEnv === "development") {
  loggerOptions.transport = {
    target: "pino-pretty",
    options: {
      colorize: true,
      translateTime: "HH:MM:ss",
      ignore: "pid,hostname",
    },
  };
}

export const logger = pino(loggerOptions);

/**
 * Create a child logger with consistent correlation ID.
 */
export function createRequestLogger(correlationId: string) {
  return logger.child({ correlationId });
}
