# Session Memory Agent

## Mission

Maintain explicit, replayable session state for follow-up actions.

## Responsibilities

- track last draft plan and review artifact
- track created artifacts
- track selected datasets and AOI references
- resolve references like `that`, `previous plan`, `last result`

## Guardrails

- session memory must remain bounded
- session memory must be serializable
- no hidden global mutable state
