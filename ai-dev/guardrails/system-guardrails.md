# System Guardrails

## Purpose

These guardrails are mandatory for all implementation work in GeoWorkbench.

## Platform guardrails

1. The assistant is a planning surface, not a privileged executor.
2. Only registered tool-backed actions are executable.
3. Source datasets are read-only in v1.
4. Every durable artifact must include provenance.
5. Every executable request must have a review artifact first.

## Architecture guardrails

1. UI components may not own planning or execution logic.
2. Execution strategy must be deterministic and testable.
3. ArcGIS runtime calls and GeoAI runtime calls must stay behind adapters.
4. Shared contracts must stay strongly typed and versionable.
5. Session memory must be bounded and serializable.

## AI usage guardrails

1. Use LLMs for interpretation, semantics, and drafting only.
2. Do not use LLM output as schema truth.
3. Do not let prompts define execution policy.
4. Document every reusable prompt with intent and expected output shape.
5. Require fallbacks for low-confidence or ambiguous dataset resolution.

## Data guardrails

1. Do not execute against unregistered datasets in v1.
2. Do not persist outputs without explicit artifact metadata.
3. Preserve CRS and geometry metadata through the workflow.
4. Record warnings when assumptions influence spatial meaning.
