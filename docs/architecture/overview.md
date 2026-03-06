# GeoWorkbench Architecture Overview

GeoWorkbench is a **planner-driven spatial analysis engine** with a conversational front door and a hybrid ArcGIS + open-source execution model.

## Core principle

The assistant is not allowed to execute GIS or GeoAI logic directly. It may:
- interpret a request
- normalize assumptions
- draft a typed workflow
- explain the plan and warnings

Deterministic services must:
- validate datasets
- validate policy and safety rules
- choose execution targets
- invoke registered tools
- materialize outputs with provenance

## Primary runtime path

1. user submits request
2. orchestrator routes request and resolves mode
3. intent agent creates request envelope
4. discovery agent resolves candidate datasets
5. semantics agent emits normalized assumptions
6. planner drafts a typed analysis plan
7. review agent produces a review artifact
8. validation agent checks compatibility and policy
9. execution strategy selects client / ArcGIS / GeoAI path
10. execution agent invokes registered tools through adapters
11. output agent persists artifacts with provenance
12. session memory stores references for follow-up actions

## Architectural layers

### 1. Interaction layer
- ArcGIS Maps SDK for JavaScript app shell
- assistant panel
- map host
- review panel
- artifact browser

### 2. Planning layer
- orchestrator
- intent interpretation
- dataset discovery
- spatial semantics
- workflow planner
- review formatter

### 3. Governance layer
- validation and safety
- execution strategy
- provenance policy
- telemetry

### 4. Execution layer
- ArcGIS execution adapter
- GeoAI execution adapter
- tool registry
- artifact storage

## Key invariants

- review before run is mandatory
- all executable steps are tool-backed
- source systems are read-only in v1
- all durable outputs require provenance
- execution placement is explicit and testable
