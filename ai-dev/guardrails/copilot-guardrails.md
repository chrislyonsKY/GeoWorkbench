# Copilot Guardrails

## Purpose

Use this file to keep Copilot-assisted implementation aligned with the system design.

## Rules

- Prefer adding or extending contracts before generating implementation logic.
- Prefer deterministic helpers over opaque prompt-heavy solutions.
- Prefer adapters over cross-package direct calls.
- Prefer explicit TODO markers over invented environment-specific details.
- Prefer narrow modules with public JSDoc over large mixed-responsibility classes.

## Do not allow Copilot to

- wire direct GIS execution into React components
- invent runtime credentials or auth assumptions
- publish outputs without provenance
- add implicit mutable singletons for session or request state
- mix ArcGIS and GeoAI adapter concerns in one file
