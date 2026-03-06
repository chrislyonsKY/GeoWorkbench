# Hybrid Execution Specification

## Purpose

Define how GeoWorkbench decides between client execution, ArcGIS execution, and open-source GeoAI execution.

## Execution modes

### Client
Use for low-cost, interactive, or preview-oriented work:
- view navigation
- local state transforms
- lightweight filtering
- small geometry previews

### ArcGIS execution path
Use for:
- feature service queries
- server-side vector analysis
- geoprocessing services
- durable publication to ArcGIS destinations

### GeoAI execution path
Use for:
- raster and imagery preprocessing
- GPU-backed ML inference
- segmentation, detection, and change detection
- heavy raster-to-vector extraction pipelines

## Strategy inputs

Execution placement should consider:
- dataset types
- expected feature/raster volume
- latency tolerance
- persistence requirements
- privilege requirements
- runtime/tool availability

## Routing principle

The planner suggests likely boundaries, but the execution strategy service makes the final placement decision.

## Guardrail

No execution placement decision should be made inside the UI or by the LLM alone.
