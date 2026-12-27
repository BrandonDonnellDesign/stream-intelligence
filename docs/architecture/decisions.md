# Architecture decisions

- Monorepo with pnpm workspaces and Turborepo.
- Next.js 16 App Router for the web product.
- Separate Node.js worker for durable background ingestion.
- Supabase Postgres/Auth/Realtime for cloud deployments.
- Redis + BullMQ for queues and scheduled work.
- Platform adapters isolate API differences.
- AI is built-in but provider-agnostic and evidence-grounded.
- Docker Compose is the self-hosting entry point.
- SaaS and self-hosted share the same application code; environment configuration differs.
