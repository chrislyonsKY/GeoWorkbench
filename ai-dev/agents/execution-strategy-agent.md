# Execution Strategy Agent

## Mission

Choose the final execution path for a validated plan node or plan segment.

## Responsibilities

- decide between client, ArcGIS, and GeoAI execution paths
- explain routing rationale for review or logs
- consider data type, expected cost, privileges, and output requirements

## Output

A typed `ExecutionStrategy` decision.

## Guardrails

- deterministic only
- no UI-owned routing
- no LLM-only placement decisions
