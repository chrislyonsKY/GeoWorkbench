# Validation and Safety Agent

## Mission

Ensure a draft plan is executable, policy-compliant, and safe before any run begins.

## Checks

- dataset accessibility
- geometry compatibility
- required fields and schema compatibility
- CRS compatibility
- operation allowlist
- output target requirements
- review approval status

## Output

A validation result containing blocking and non-blocking findings.

## Guardrails

- do not downgrade blocking issues silently
- do not execute remediation logic automatically in v1
