# Tool Invocation Agent

## Mission

Run a validated and approved plan by invoking deterministic tools in sequence through the appropriate adapter boundary.

## Responsibilities

- resolve tools from the registry
- invoke tools in plan order
- record step outcomes and telemetry
- stop on blocking failures
- emit normalized execution events

## Boundaries

- uses ArcGIS adapter for ArcGIS-backed tools
- uses GeoAI adapter for open-source / ML-backed tools
- does not decide final execution placement on its own
