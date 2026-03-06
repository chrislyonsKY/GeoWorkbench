# Hybrid Reference Architecture

## Intent

This document describes how GeoWorkbench combines ArcGIS web GIS capabilities with open-source geospatial and GeoAI compute.

## High-level model

```text
ArcGIS Maps SDK UI
  -> Orchestration API
      -> Planning / Validation / Review
      -> ArcGIS Adapter
      -> GeoAI Adapter
      -> Artifact + Provenance Store
```

## ArcGIS responsibilities

ArcGIS is the primary web GIS surface and enterprise integration path.

Use ArcGIS for:
- map rendering
- map context and assistant context
- feature service access
- geoprocessing service calls
- hosted layer publication where appropriate

## Open-source / GeoAI responsibilities

Open-source runtime is the heavy compute and ML path.

Use GeoAI/open-source runtime for:
- raster preprocessing
- tiling and imagery preparation
- segmentation / detection inference
- change detection
- raster-to-vector extraction workflows

## Orchestration API responsibilities

The API does not perform raw heavy compute itself. It coordinates:
- request lifecycle
- session state
- dataset discovery
- planning and review generation
- execution strategy
- job dispatch to adapters
- artifact registration and provenance capture

## Why adapters matter

Adapters keep runtime-specific concerns isolated.

### ArcGIS adapter
Owns:
- ArcGIS REST calls
- token/service integration details
- geoprocessing and publish wrappers

### GeoAI adapter
Owns:
- Python or service-facing inference calls
- raster job parameters
- ML runtime result normalization

## Recommended first implementation boundary

For the first runnable slice, keep the system intentionally narrow:
- mocked planner and review flow
- mocked ArcGIS adapter responses
- mocked GeoAI adapter responses
- no real publication
- no unrestricted service discovery

Then replace mocks incrementally once contracts are stable.
