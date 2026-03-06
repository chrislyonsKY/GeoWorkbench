# Prompt: Copilot Feature Kickoff

Use this prompt at the start of implementing a bounded feature.

```text
You are working inside the GeoWorkbench repository.

Follow the project guardrails and copilot instructions.

Task:
<describe feature>

Before writing code:
1. identify the owning package
2. identify contracts that must change
3. identify specs or ADRs that must be updated
4. identify whether the feature is LLM-driven or deterministic
5. preserve review-before-run and provenance requirements

Then produce:
- a short implementation plan
- the contract updates
- the initial file changes
- TODO markers for deferred environment-specific details
```
