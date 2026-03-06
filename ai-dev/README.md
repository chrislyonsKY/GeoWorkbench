# AI-Dev Workspace

This folder contains the planning, prompting, governance, and architecture assets used to build GeoWorkbench with AI-assisted development tools such as GitHub Copilot.

## Purpose

The goal of this workspace is to keep implementation aligned to:

- the product architecture
- agent responsibilities
- execution constraints
- hybrid ArcGIS + open-source design boundaries
- documentation-first development discipline

## Structure

- `agents/` — role definitions for domain and implementation agents
- `skills/` — repeatable build patterns and development workflows
- `guardrails/` — mandatory safety, architecture, and governance constraints
- `prompts/` — reusable prompts for Copilot or chat-based coding sessions
- `specs/` — system specifications and contract references
- `decisions/` — ADR-style architectural decisions and tradeoffs

## Working agreement

When a feature changes system behavior, update:

1. the relevant spec
2. the relevant decision record
3. the relevant guardrail if a new constraint was introduced
4. the implementation prompt if the feature is expected to be repeated

## Suggested usage in VS Code

Use these files as the canonical context when prompting Copilot Chat or other coding assistants.

Recommended order of reference:

1. `guardrails/system-guardrails.md`
2. relevant spec in `specs/`
3. relevant ADR in `decisions/`
4. relevant agent definition in `agents/`
5. relevant prompt in `prompts/`
