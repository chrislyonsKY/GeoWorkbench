# ADR-002: Hybrid ArcGIS + Open-Source Execution

## Status
Accepted

## Context

GeoWorkbench needs to preserve ArcGIS web GIS capabilities while also enabling open-source raster and GeoAI execution patterns similar to Python-based geospatial ML stacks.

## Decision

Adopt a hybrid execution model with explicit adapters:
- ArcGIS adapter for feature services, geoprocessing, and hosted publication
- open-source / GeoAI adapter for imagery, raster, and ML inference workflows
- shared planning language and provenance layer across both paths

## Consequences

### Positive
- allows ArcGIS strengths and open-source strengths to coexist
- keeps the web app centered on ArcGIS Maps SDK for JavaScript
- avoids forcing raster/ML workflows into vector-only execution paths

### Negative
- introduces more deployment complexity
- requires stronger adapter contracts and runtime checks
