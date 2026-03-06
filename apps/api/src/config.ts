/**
 * Configuration loader with environment variable validation.
 */
import { config as loadEnv } from "dotenv";
import { z } from "zod";

// Load .env from project root
loadEnv({ path: "../../.env" });

const configSchema = z.object({
  nodeEnv: z.enum(["development", "production", "test"]).default("development"),
  apiPort: z.coerce.number().default(3010),
  webPort: z.coerce.number().default(3000),
  logLevel: z.enum(["debug", "info", "warn", "error"]).default("info"),
  
  // ArcGIS configuration
  esriApiKey: z.string().optional(),
  esriClientId: z.string().optional(),
  portalUrl: z.string().optional(),
  
  // OpenAI configuration (for LLM-backed agents)
  openaiApiKey: z.string().optional(),
  
  // Database configuration (for future use)
  databaseUrl: z.string().optional(),
  
  // TODO: Add catalog seed path when catalog is implemented
  // TODO: Add GeoAI service URL when GeoAI adapter is implemented
});

export type Config = z.infer<typeof configSchema>;

function loadConfig(): Config {
  const rawConfig = {
    nodeEnv: process.env.NODE_ENV,
    apiPort: process.env.API_PORT,
    webPort: process.env.WEB_PORT,
    logLevel: process.env.LOG_LEVEL,
    esriApiKey: process.env.ESRI_API_KEY,
    esriClientId: process.env.ESRI_CLIENT_ID,
    portalUrl: process.env.PORTAL_URL,
    openaiApiKey: process.env.OPENAI_API_KEY,
    databaseUrl: process.env.DATABASE_URL,
  };

  return configSchema.parse(rawConfig);
}

export const config = loadConfig();
