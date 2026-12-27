# Stream Intelligence

A cross-platform live-stream discovery and analytics platform for YouTube, Twitch, and Kick.

## Product decisions
- Global discovery across all supported platforms, not only followed creators.
- Built-in AI analyst, with AI features isolated behind provider interfaces.
- Cloud SaaS and self-hosted deployment targets.
- Independent ingestion workers; the dashboard is not responsible for keeping collection alive.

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

The starter UI runs without platform credentials. Integrations remain disabled until credentials and OAuth flows are configured.

## Important platform-data rule
Each metric must carry its platform, source, timestamp, and availability status. Never imply that a metric is available on all platforms when the underlying API does not expose it. Respect platform API terms, quotas, OAuth scopes, rate limits, and retention requirements.

## Current status
Foundation scaffold only. No live platform API calls, OAuth credentials, production database, billing, or AI provider key are configured yet.
