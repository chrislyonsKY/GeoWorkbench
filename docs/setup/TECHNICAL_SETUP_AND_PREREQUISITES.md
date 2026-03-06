# Technical Setup and Prerequisites

This document highlights the recommended local setup, implementation prerequisites, and platform assumptions for building GeoWorkbench in VS Code with GitHub Copilot.

## 1. Product baseline

GeoWorkbench is centered on the ArcGIS Maps SDK for JavaScript and is designed to extend beyond pure web GIS by routing heavy or specialized work to deterministic ArcGIS or open-source execution paths.

## 2. Why the scaffold uses a package-managed workspace

The project assumes modern tooling, package-managed dependencies, and shared TypeScript contracts. Even before real ArcGIS AI component wiring begins, the repository is structured so that custom planning and adapter logic can live in bounded packages rather than being mixed into UI code.

## 3. Required local prerequisites

### Required
- Node.js 20 or later
- npm 10 or later
- Visual Studio Code
- Git
- GitHub account with Copilot access
- ArcGIS developer credentials appropriate to the target environment

### Strongly recommended
- ArcGIS Online developer account or ArcGIS Enterprise environment for secured service testing
- PostgreSQL and PostGIS for the catalog and artifact metadata store
- Python 3.11+ for future GeoAI service or local experimentation
- a local `.env` strategy for portal URL, auth, database, and API settings
- a browser profile dedicated to ArcGIS auth testing

### Optional but likely useful later
- Docker Desktop or Podman for running API/database/worker services locally
- Redis if background jobs are introduced
- a GPU-capable runtime if imagery inference becomes part of the first milestones

## 4. Recommended VS Code setup

Extensions:
- GitHub Copilot
- GitHub Copilot Chat
- ESLint
- Prettier
- EditorConfig
- DotENV
- TypeScript and JavaScript Language Features
- SQLTools or PostgreSQL extension
- REST Client or Thunder Client for API testing

Workspace practices:
- enable format on save
- use TypeScript strict mode
- keep Copilot Chat grounded with the repo docs in `ai-dev/` and `docs/`

## 5. Frontend prerequisites

The web app should be built with:
- TypeScript
- Vite or equivalent modern bundler
- React
- ArcGIS Maps SDK for JavaScript integration
- explicit state for session, review, and artifacts

Recommended early dependencies:
- `react`
- `react-dom`
- `vite`
- `typescript`
- `zod`
- `zustand` or equivalent state library

## 6. Backend prerequisites

The API layer exists because GeoWorkbench requires:
- request orchestration
- dataset discovery and metadata lookup
- validation and execution strategy
- artifact persistence
- bounded adapter calls

Recommended dependencies:
- `typescript`
- `tsx`
- `express` or `fastify`
- `zod`
- `pino`
- `pg`
- typed SQL layer such as `drizzle-orm`

## 7. ArcGIS prerequisites

Plan for:
- a baseline web map item for the initial host context
- one or more registered feature services for early testing
- a portal / organization strategy for auth and future publishing
- item/layer metadata harvesting for the dataset catalog

## 8. Open-source / GeoAI prerequisites

Do not start by implementing a full GPU pipeline. For the scaffold stage, only plan the boundary.

Likely future options:
- Python + FastAPI service
- geospatial libs such as GeoPandas / Rasterio
- ML stack such as PyTorch or task-specific inference libraries

Keep this behind the `engine-geoai-adapter` contract.

## 9. Authentication prerequisites

Decide early between:
- browser-led ArcGIS authentication
- backend-owned service credentials for controlled operations
- hybrid auth where publication/export may require backend service credentials

Record the decision in a future ADR before implementing real publish flows.

## 10. Catalog prerequisites

Because the platform supports many selectable services, do not begin with unrestricted service crawling. Start with:
- a registered service catalog
- harvested metadata snapshots
- curated aliases and tags
- geometry and CRS metadata
- basic trust/security tiers

## 11. Local environment variables to plan for

Suggested variables:
- `APP_ENV`
- `WEB_PORT`
- `API_PORT`
- `PORTAL_URL`
- `ARCGIS_CLIENT_ID`
- `ARCGIS_REDIRECT_URI`
- `DATABASE_URL`
- `LOG_LEVEL`
- `CATALOG_SEED_PATH`
- `GEOAI_SERVICE_URL`

Do not commit real values. Add `.env.example` when the first runnable slice is created.

## 12. Suggested bootstrap sequence

1. install Node.js, npm, VS Code, and Git
2. install Copilot extensions
3. review `ai-dev/guardrails/system-guardrails.md`
4. stand up the API shell first
5. stand up the web shell second
6. compile shared workflow contracts
7. create a mocked dataset catalog response
8. create a mocked review artifact response
9. wire a simple request -> draft plan -> review UI flow
10. add deterministic validation before adding real execution
