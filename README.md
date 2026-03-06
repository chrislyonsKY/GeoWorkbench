# GeoWorkbench

GeoWorkbench is a planner-driven, agent-based spatial analysis engine scaffold built for **ArcGIS Maps SDK for JavaScript** on the frontend and a **hybrid ArcGIS + open-source geospatial compute stack** behind a controlled execution layer.

This repository is intentionally structured for **VS Code + GitHub Copilot**, with explicit contracts, bounded agent responsibilities, AI-development assets, and architecture records that are meant to be extended before large-scale implementation begins.

## Product intent

GeoWorkbench accepts natural-language requests, discovers datasets across registered GIS services, drafts an explainable analysis plan, requires user review before execution, and materializes persistent outputs with provenance.

The long-term product shape is:

```text
User Request
  -> Assistant Orchestrator
  -> Intent Interpretation
  -> Dataset Discovery
  -> Spatial Semantics
  -> Workflow Planner
  -> Plan Review
  -> Validation / Safety
  -> Execution Strategy
  -> Tool Invocation
  -> Output Materialization
  -> Artifact Store + Session Memory
```

## Architectural stance

The architecture is intentionally **planner-first** and **contract-first**.

- The assistant is the entry point, not the execution engine.
- LLM-backed agents are limited to interpretation, semantics, and planning.
- All GIS and GeoAI execution must run through a deterministic tool registry.
- Every executable request must produce a review artifact before execution.
- All durable outputs must include provenance and reproducibility metadata.
- Source datasets are read-only in v1; the system creates derived outputs instead.

## Hybrid strategy

GeoWorkbench is designed to support both:

- **ArcGIS services and hosted GIS capabilities** for map context, vector services, geoprocessing, and enterprise integration.
- **Open-source geospatial and GeoAI services** for raster processing, ML inference, change detection, feature extraction, and heavy compute.

This means the scaffold supports a three-engine model:

```text
ArcGIS UI + Assistant
  -> Planner / Orchestration API
      -> ArcGIS Execution Adapter
      -> Open-Source GeoAI Adapter
      -> Shared Artifact / Provenance Layer
```

## Included in this revision

- renamed project identity to **GeoWorkbench**
- revised architecture documentation for hybrid ArcGIS + open-source execution
- expanded `ai-dev/` workspace with:
  - agent definitions
  - skills
  - guardrails
  - specifications
  - prompts
  - decision records
- updated Copilot instructions for VS Code implementation discipline
- added scaffold packages for:
  - ArcGIS execution adapter
  - GeoAI execution adapter
  - session memory
- updated setup guide and implementation instructions

## Workspace layout

```text
apps/
  web/                         React + ArcGIS Maps SDK shell
  api/                         Node/TypeScript orchestration API shell
packages/
  agent-core/                  shared contracts and agent types
  assistant-router/            top-level routing/orchestration
  agent-intent/
  agent-discovery/
  agent-semantics/
  agent-planner/
  agent-review/
  agent-validation/
  agent-execution/
  agent-output/
  catalog/                     dataset registry and semantic metadata
  tool-registry/               deterministic execution registry
  workflow-schema/             typed IR between NL and execution
  telemetry/                   structured logging and traces
  session-memory/              bounded session state contracts
  engine-arcgis-adapter/       ArcGIS execution boundary
  engine-geoai-adapter/        open-source GeoAI execution boundary
.github/
  copilot-instructions.md
ai-dev/
  README.md
  agents/
  skills/
  guardrails/
  prompts/
  specs/
  decisions/
docs/
  architecture/
  setup/
```

## Deliberately deferred

The scaffold does **not** yet implement production infrastructure for:

- real ArcGIS authentication flows
- real semantic search or embedding infrastructure
- actual vector database integration
- job queue and worker runtime
- durable publishing to ArcGIS Online / Enterprise
- GPU-backed raster inference pipelines
- complete automated test coverage

Those decisions are staged in the specs and ADRs rather than hard-coded prematurely.

## Recommended implementation sequence

1. Get the shared workflow contracts compiling.
2. Stand up the API shell and health/config endpoints.
3. Stand up the web shell with baseline ArcGIS map host.
4. Implement session memory and mocked dataset catalog.
5. Implement mocked planner -> review artifact flow.
6. Add validation and execution strategy services.
7. Add ArcGIS execution adapter.
8. Add GeoAI execution adapter.
9. Add artifact persistence and provenance.
10. Add real auth, jobs, and publish/export targets.

## Important reading order

Read these before coding major features:

1. `docs/setup/TECHNICAL_SETUP_AND_PREREQUISITES.md`
2. `docs/setup/IMPLEMENTATION_INSTRUCTIONS.md`
3. `docs/architecture/overview.md`
4. `docs/architecture/hybrid-reference-architecture.md`
5. `ai-dev/specs/agent-architecture-spec.md`
6. `ai-dev/specs/workflow-language-spec.md`
7. `ai-dev/guardrails/system-guardrails.md`
# GeoWorkbench
