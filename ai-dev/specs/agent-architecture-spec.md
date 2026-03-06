# Agent Architecture Specification

## Status
Working specification

## Product target
GeoWorkbench is a general GIS workbench over many selectable services with:

- natural-language request intake
- explainable plan generation
- mandatory review-before-run
- persistent outputs with provenance
- hybrid ArcGIS + open-source execution support

## Architectural principle

Only a small subset of the system is meaningfully LLM-driven. The platform is not a free-form chat system. It is a planner-driven spatial analysis engine with deterministic execution boundaries.

## Agent groups

### 1. Orchestration layer

#### Assistant Orchestrator Agent
Responsibilities:
- intake and route user requests
- maintain top-level request lifecycle state
- dispatch to the correct downstream agent chain
- enforce review-before-run for executable workflows

Inputs:
- raw prompt
- session context
- UI context

Outputs:
- route decision
- execution mode (`draft`, `review`, `run`, `revise`, `save`)

#### Session Memory Agent
Responsibilities:
- maintain explicit session state
- track prior plans, artifacts, and selected datasets
- resolve follow-up references like "run that" or "revise the last plan"

Constraint:
- session memory must remain bounded and serializable

#### Help / UX Guidance Agent
Responsibilities:
- explain available capabilities
- answer workflow questions
- describe why execution was blocked or reviewed

Constraint:
- informational only; no execution authority

### 2. Understanding layer

#### Intent Interpretation Agent
Responsibilities:
- convert free text into a typed request envelope
- infer requested output mode, AOI references, and likely operation family

Outputs:
- `RequestEnvelope`

#### Dataset Discovery Agent
Responsibilities:
- search registered datasets and services
- rank candidates using semantic metadata and compatibility checks
- return explicit ambiguity if confidence is low

Outputs:
- ranked `DatasetCandidate[]`

#### Spatial Semantics Agent
Responsibilities:
- normalize vague GIS terms like `near`, `largest`, `inside`, `change`, `adjacent`
- produce explicit assumptions and normalization notes

Outputs:
- `SpatialAssumption[]`

#### Workflow Planner Agent
Responsibilities:
- produce a typed `AnalysisPlan`
- map requested work to supported tool-backed nodes only
- avoid unsupported or destructive behavior

Constraint:
- plan generation is bounded by tool registry and policy

#### Plan Review Agent
Responsibilities:
- convert machine plan into a user-facing review artifact
- summarize datasets, assumptions, steps, expected outputs, and warnings
- support explicit revision loops

Outputs:
- `ReviewArtifact`

### 3. Governance layer

#### Validation and Safety Agent
Responsibilities:
- validate schema compatibility
- validate geometry compatibility
- validate policy and safety constraints
- block unsupported workflows before execution

Outputs:
- validation result with blocking/non-blocking findings

#### Execution Strategy Agent
Responsibilities:
- determine where each plan should execute
- choose client, ArcGIS server/service, or GeoAI runtime path
- emit routing rationale and execution constraints

Outputs:
- `ExecutionStrategy`

### 4. Execution layer

#### Tool Invocation Agent
Responsibilities:
- translate validated plan nodes into deterministic tool calls
- call only registered tools
- capture execution telemetry and node-level status

#### Output Materialization Agent
Responsibilities:
- create durable artifacts
- attach provenance records
- publish or export to approved targets
- standardize artifact naming and metadata

## LLM-driven vs deterministic boundaries

### LLM-driven by design
- intent interpretation
- spatial semantics normalization
- workflow drafting
- review explanation wording

### Deterministic by design
- schema inspection
- candidate ranking final scoring
- validation and policy checks
- execution strategy selection
- tool invocation
- output materialization
- provenance generation

## Execution policy

### Client-side
Use for:
- navigation
- lightweight map interactions
- previews
- minor filtering
- limited local geometry operations

### ArcGIS execution path
Use for:
- feature service queries
- geoprocessing tasks
- hosted analysis or publish flows
- enterprise GIS data access

### Open-source / GeoAI path
Use for:
- raster preprocessing
- imagery inference
- segmentation / detection workflows
- GPU-oriented ML jobs

## Architectural invariants

1. Every executable request must produce a review artifact.
2. Every plan node must be serializable and replayable.
3. Every durable artifact must include provenance.
4. Source systems remain read-only in v1.
5. Only tool-backed steps are executable.
