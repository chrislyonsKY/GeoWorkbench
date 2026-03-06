# Implementation Instructions

## Purpose

This document is the technical implementation playbook for evolving the GeoWorkbench scaffold into a runnable first milestone.

## Development posture

Build the system in vertical slices, but preserve the architecture boundaries from the beginning.

Do not start with full GIS execution.
Do not start with unrestricted dataset discovery.
Do not start with raster ML.

Start with contracts, mocked flows, and reviewable artifacts.

## Milestone 1: compile the contracts

Target outcome:
- all shared packages compile
- shared request, plan, review, and artifact contracts exist
- package names and imports are stable

Implementation tasks:
1. finalize `packages/workflow-schema` exported types
2. finalize `packages/agent-core` shared agent I/O contracts
3. add basic package build/typecheck scripts where needed
4. add placeholder tests or test TODO files for deterministic packages

## Milestone 2: API shell

Target outcome:
- `apps/api` serves a health endpoint
- config loading and logger bootstrap exist
- placeholder endpoints exist for request draft, review fetch, and session state

Implementation tasks:
1. create `src/server.ts`
2. create `src/config.ts`
3. create `src/routes/health.ts`
4. create draft/review/session route placeholders
5. add request correlation id handling

## Milestone 3: web shell

Target outcome:
- `apps/web` loads a basic app shell
- map host placeholder exists
- assistant input panel exists
- review panel exists

Implementation tasks:
1. create a minimal layout with map, assistant, and review panes
2. wire assistant input to mocked API draft endpoint
3. render a mocked review artifact
4. keep all planning logic on the API side

## Milestone 4: mocked planning chain

Target outcome:
- request -> request envelope
- mocked dataset candidates
- mocked assumptions
- mocked analysis plan
- rendered review artifact

Implementation tasks:
1. implement deterministic stubs in the agent packages
2. keep generated plan simple and typed
3. attach warnings and assumptions even in mocks
4. return stable fake ids for artifacts and plans

## Milestone 5: validation and execution strategy

Target outcome:
- draft plans can be validated
- execution path can be selected as mocked `client`, `arcgis-service`, or `geoai-runtime`

Implementation tasks:
1. add validation result contracts
2. add execution strategy contracts
3. implement simple deterministic routing rules
4. surface warnings in review UI

## Milestone 6: adapters

Target outcome:
- ArcGIS adapter and GeoAI adapter compile
- both expose typed stub methods
- tool registry can resolve adapter-owned tools

Implementation tasks:
1. define adapter interfaces
2. add stub implementations
3. add telemetry hooks
4. add normalized error shapes

## Milestone 7: artifact and provenance flow

Target outcome:
- output artifacts have metadata and provenance
- session memory tracks created artifacts

Implementation tasks:
1. create artifact contracts
2. create provenance contracts
3. attach provenance in output materialization stubs
4. render artifact list in UI

## General coding rules

- treat contracts as the primary source of truth
- prefer pure functions for ranking/validation/transforms
- use TODO markers for environment-specific details
- update specs/ADRs/guardrails when architecture changes
