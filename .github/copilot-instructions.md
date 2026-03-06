# GitHub Copilot Instructions

## Project context

This repository implements **GeoWorkbench**, a planner-driven spatial analysis engine with:

- ArcGIS Maps SDK for JavaScript as the primary web GIS surface
- a Node/TypeScript orchestration API
- deterministic GIS and GeoAI execution boundaries
- hybrid ArcGIS + open-source compute support
- review-before-run requirements
- persistent outputs with provenance

Copilot must treat this repository as **architecture-first**, **contract-first**, and **guardrail-first**.

## Core implementation philosophy

Use AI for:
- intent interpretation
- spatial semantics normalization
- workflow drafting
- developer productivity inside bounded contracts

Do **not** use AI-driven logic for:
- execution safety decisions
- schema truth
- provenance generation rules
- source data modification
- bypassing the review flow

## Non-negotiable rules

1. Never bypass shared contracts in `packages/workflow-schema` and `packages/agent-core`.
2. Never let React components directly perform planning, validation, or execution.
3. Never invent GIS or GeoAI tools outside the tool registry.
4. Never execute a workflow that has not produced a review artifact.
5. Never persist an output without provenance.
6. Never mutate source layers or source services in v1.
7. Never add cross-package coupling when an adapter boundary is more appropriate.
8. Never use `any` in shared contracts or public APIs.
9. Never embed large opaque prompts without documenting purpose, expected output, and fallback behavior.
10. Never merge ArcGIS-specific and open-source compute logic into one unbounded service.

## Required design constraints

- Keep LLM-backed behavior limited to interpretation and drafting.
- Keep all execution deterministic and tool-backed.
- Keep session memory bounded, explicit, and replayable.
- Keep dataset resolution based on catalog metadata, not raw guessing.
- Keep hybrid execution decisions explicit and testable.
- Keep provenance attached to every durable artifact.

## Package boundaries

### Frontend (`apps/web`)
Responsible for:
- map host
- assistant shell
- session visualization
- review UI
- artifact browsing

Must not contain:
- catalog ranking logic
- plan validation logic
- execution strategy logic
- direct publishing logic

### Backend (`apps/api`)
Responsible for:
- orchestration endpoints
- config loading
- session API
- review flow endpoints
- execution coordination
- artifact persistence endpoints

### Shared packages
Use shared packages for:
- request envelopes
- analysis plans
- dataset candidates
- tool contracts
- provenance records
- review artifact structures

## Hybrid execution guidance

Treat execution as three layers:

1. **planner/orchestrator** — chooses what should happen
2. **execution strategy** — decides where it should happen
3. **adapter** — performs the bounded call to ArcGIS or GeoAI runtime

Use the ArcGIS adapter for:
- feature service queries
- vector overlays
- geoprocessing service invocation
- hosted output publication

Use the GeoAI adapter for:
- raster preprocessing
- segmentation / detection inference
- imagery change detection
- ML-backed extraction workflows

## Code-generation checklist

Before generating code for any feature:

1. Identify the owning package.
2. Identify the contract or spec to extend.
3. Check whether the feature changes architecture, guardrails, or decisions.
4. Decide whether the feature is deterministic or LLM-backed.
5. Preserve the review-before-run flow.
6. Preserve provenance and artifact metadata.
7. Add TODO markers where environment-specific details are intentionally deferred.

## Documentation discipline

When adding or changing behavior, update the relevant file(s):

- `ai-dev/specs/`
- `ai-dev/decisions/`
- `ai-dev/guardrails/`
- `docs/architecture/`
- `docs/setup/`

## Preferred coding patterns

- TypeScript everywhere except for config and docs
- discriminated unions for stateful contracts
- pure functions for ranking, validation, and planning transforms
- narrow adapters around ArcGIS and GeoAI runtime calls
- structured logs with correlation IDs
- zod or equivalent runtime validation at I/O boundaries
- explicit TODO markers for deployment-sensitive logic

## Prohibited shortcuts

- direct planning in UI components
- direct publication from UI components
- hidden global mutable state
- raw unvalidated service responses passed through the system
- undocumented assumptions inside prompts
- collapsing planner and execution strategy into one service
