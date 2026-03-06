# Skill: Hybrid Tool Integration

## Use when
Adding a new ArcGIS-backed tool or a new GeoAI/open-source compute tool.

## Required steps

1. register the tool in the tool registry contract
2. document the expected input/output shape
3. define which adapter owns execution
4. update hybrid execution spec if routing rules change
5. update provenance expectations for the new tool
6. add validation rules for incompatible inputs

## Guardrail

Do not make a tool directly callable from UI or planning code without validation and execution strategy involvement.
