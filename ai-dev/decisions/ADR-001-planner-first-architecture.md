# ADR-001: Planner-First Architecture

## Status
Accepted

## Context

GeoWorkbench must support many selectable services, explicit review-before-run, and persistent outputs. A direct chat-to-map or chat-to-tool model is insufficient for explainability, auditability, and safe execution.

## Decision

Adopt a planner-first architecture where:
- the assistant handles intake and routing
- requests are normalized into typed envelopes
- workflows are drafted as typed plans
- deterministic tools execute validated, approved plans
- all durable outputs include provenance

## Consequences

### Positive
- improves explainability
- reduces hallucinated tool execution
- supports auditability and replay
- aligns with enterprise GIS implementation patterns

### Negative
- increases upfront schema and tooling design work
- requires stronger catalog and metadata discipline
