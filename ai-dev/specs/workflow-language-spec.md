# Workflow Language Specification

## Status
Working specification

## Purpose

Provide the typed intermediate representation between natural-language requests and deterministic GIS / GeoAI execution.

The workflow language must be:
- serializable
- replayable
- inspectable
- tool-backed
- provenance-ready

## Core entities

- `RequestEnvelope`
- `DatasetCandidate`
- `DatasetSelection`
- `SpatialAssumption`
- `AnalysisPlan`
- `PlanNode`
- `PlanWarning`
- `ReviewArtifact`
- `ValidationFinding`
- `ExecutionStrategy`
- `ExecutionJob`
- `OutputArtifact`
- `ProvenanceRecord`

## Request envelope

Required capabilities:
- preserve the original user utterance
- normalize intent family
- identify output intent
- capture map/session references
- support revision of previous plans

## Dataset candidate requirements

Every dataset candidate must include enough metadata for planning and validation:
- source id
- service URL or registered key
- layer id / item id where applicable
- title
- geometry type
- spatial reference metadata
- searchable aliases/tags
- field snapshot or field summary
- confidence score

## Plan node categories

### Catalog / discovery nodes
- `resolve-dataset`
- `inspect-schema`
- `inspect-spatial-reference`

### Vector GIS nodes
- `query-features`
- `buffer-features`
- `intersect-layers`
- `spatial-join`
- `clip-layer`
- `summarize-statistics`
- `dissolve-features`
- `project-layer`

### GeoAI / raster nodes
- `load-imagery`
- `tile-imagery`
- `run-segmentation`
- `run-detection`
- `run-change-detection`
- `polygonize-raster`
- `extract-features`

### Output nodes
- `create-output`
- `publish-output`
- `export-output`
- `record-provenance`

## Plan node requirements

Each node must specify:
- stable node id
- tool key
- input references
- parameter payload
- expected output reference
- execution boundary hint
- retry / failure semantics where relevant

## Execution boundary hints

Allowable boundary hints:
- `client`
- `arcgis-service`
- `server-vector`
- `geoai-runtime`

These are hints, not final execution decisions. The execution strategy service resolves final placement.

## Review artifact requirements

A review artifact must clearly expose:
- selected datasets
- ranked alternatives if relevant
- normalized assumptions
- ordered steps
- warnings
- expected artifacts
- run constraints

## Provenance requirements

Every durable output must include a provenance record containing:
- original request
- normalized request envelope
- selected datasets
- final approved plan
- execution strategy
- timestamps
- producing runtime/tool versions
- warnings and assumptions

## Design constraints

1. The workflow language must support both ArcGIS vector operations and open-source GeoAI operations.
2. The language must not require direct LLM access during execution.
3. Plans must remain valid even when executed asynchronously.
4. Output references must be explicit and stable.
