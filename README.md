# Stream Intelligence

A standalone cross-platform live-stream discovery and analytics platform for YouTube, Twitch, and Kick.

## Product direction
- Global discovery across public live streams, not only followed creators.
- Built-in AI analyst, grounded in collected evidence and source snapshots.
- Cloud SaaS and self-hosted deployment targets.
- Independent ingestion workers; the dashboard must not be responsible for keeping collection alive.

## Monorepo
- `apps/web`: Next.js 16 App Router dashboard and server API.
- `apps/worker`: Node.js background ingestion and scheduled polling.
- `packages/platform-adapters`: normalized platform contracts and adapters.
- `packages/intelligence`: metric calculations, anomaly detection and AI interfaces.
- `packages/shared`: shared types and validation.
- `packages/database`: database types and SQL helpers.
- `supabase/migrations`: versioned schema and RLS policies.
- `infra`: Docker and deployment assets.
- `docs`: architecture and integration notes.

## Local development
Prerequisites: Node.js 22+, pnpm 10+, Docker (optional).

```bash
corepack enable
pnpm install
cp .env.example .env.local
pnpm dev
```

The dashboard currently uses clearly labeled illustrative records to develop and test the discovery experience. No platform credentials are required for the preview.

## Data integrity rules
Every metric must carry its platform, source, observation timestamp, and availability status. Never imply that a metric is available on every platform when the underlying API does not expose it. Distinguish a true zero from an unavailable metric. Respect provider API terms, quotas, OAuth scopes, rate limits, and retention requirements. AI analysis must cite the collected evidence it relies on and disclose uncertainty.

## Current implementation status
- [x] Monorepo foundation and platform-neutral stream contracts.
- [x] Responsive discovery dashboard preview.
- [x] Search, platform/category filters, audience/growth sorting, and saved-stream UI state.
- [ ] Supabase schema, authentication, and workspace RLS.
- [ ] Live platform adapters and credential/OAuth flows.
- [ ] Durable snapshots, scheduled ingestion, and historical analytics.
- [ ] Creator profiles, alerts, and evidence-grounded AI analyst.

**Important:** The discovery cards and metrics are sample data, not live platform results. No live API ingestion, production database, OAuth credentials, billing, or AI provider is configured yet. Kick API access and available public discovery fields must be validated before promising feature parity.
