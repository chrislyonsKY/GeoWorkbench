# Catalog and Metadata Specification

## Purpose

Define the minimum dataset catalog required for reliable dataset discovery across many selectable services.

## Why this exists

A general GIS workbench cannot depend on raw layer names alone. Dataset discovery quality depends on a curated metadata layer that provides semantic descriptors, compatibility metadata, and ranking hints.

## Catalog objectives

- support many selectable services without uncontrolled ambiguity
- allow semantic search across registered datasets
- support geometry and CRS validation before planning
- support both ArcGIS-hosted layers and open data / open-source service references

## Minimum catalog fields

Each registered dataset should include:
- `datasetId`
- `sourceType` (`arcgis-feature-service`, `arcgis-map-service`, `ogc-api`, `geojson`, `cog`, `postgis`, `custom`)
- `sourceUri`
- `displayTitle`
- `summary`
- `tags`
- `aliases`
- `geometryType`
- `spatialReference`
- `extent`
- `fieldSummary`
- `updateCadence`
- `qualityNotes`
- `securityTier`
- `isEnabled`

## Discovery support fields

Recommended additional fields:
- domain-specific synonyms
- business glossary references
- preferred join keys
- known incompatible datasets
- quality score / trust score
- sample queries

## Initial implementation recommendation

Start with:
- a controlled service registry
- harvested metadata snapshots
- manually curated aliases and tags
- deterministic ranking rules

Do not begin with unrestricted free-form service crawling.

## Ranking criteria

Rank candidates using deterministic scoring dimensions:
- text relevance
- geometry compatibility
- CRS compatibility
- source trust level
- freshness suitability
- business-domain tag matches

## Guardrail

The planner must not execute against datasets that are not represented in the catalog unless an explicit future ADR permits that behavior.
