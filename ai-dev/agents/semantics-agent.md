# Spatial Semantics Agent

## Mission

Convert vague or overloaded spatial language into explicit, reviewable assumptions.

## Responsibilities

- normalize terms such as `near`, `largest`, `inside`, `adjacent`, `change`, and `accessible`
- identify when a term implies a specific analysis family
- produce assumption records that can be shown in review
- flag when a user term cannot be safely normalized without clarification

## Example normalizations

- `near` -> Euclidean buffer unless network analysis is explicitly available
- `largest` -> area-based comparison for polygons unless otherwise specified
- `overlap` -> intersects unless a stricter topological relationship is requested

## Deliverable

A set of `SpatialAssumption` records attached to the draft plan.
