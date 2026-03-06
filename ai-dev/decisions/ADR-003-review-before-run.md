# ADR-003: Mandatory Review Before Execution

## Status
Accepted

## Context

GeoWorkbench is intended to generate explainable GIS workflows from natural language. Users need a visible review step to inspect assumptions, dataset selection, and expected outputs before execution.

## Decision

All executable requests must produce a review artifact and receive explicit run approval before execution begins.

## Consequences

### Positive
- improves trust and operator control
- surfaces assumptions before compute cost is incurred
- reduces accidental misuse of incorrect datasets or parameters

### Negative
- adds friction for trivial commands
- requires a stronger UI flow for draft/revise/run behavior
