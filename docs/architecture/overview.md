# Architecture overview

## Runtime boundaries
1. Web app: authentication, workspace UI, user-facing queries, API endpoints.
2. Ingestion workers: scheduled discovery, platform webhooks, polling, retries, normalization.
3. Queue/cache: BullMQ + Redis for scheduling, concurrency, deduplication and backoff.
4. PostgreSQL: canonical entities and time-series snapshots.
5. Intelligence package: deterministic analytics first; AI explanations grounded in retrieved evidence.

## Ingestion flow
Platform API / webhook -> adapter -> normalized event -> queue -> persistence -> snapshot
-> analytics -> Realtime/UI and alert evaluation.

## Data integrity
- Store raw provider identifiers alongside normalized IDs.
- Record observed_at, source platform, and metric availability.
- Distinguish zero from unavailable or not returned.
- Preserve snapshots; do not overwrite history with the latest value.
- Deduplicate webhook deliveries and polling results.
- Respect provider quotas, rate limits, OAuth scopes and terms.

## Global discovery
Discovery is a first-class product feature. Each platform adapter supports query/filter
capabilities only where the platform API permits them. Search breadth and refresh
frequency must be quota-aware and transparent to users.

## AI safety and quality
AI receives structured, permission-scoped evidence. Responses should cite the underlying
streams/snapshots and clearly state when evidence is incomplete. AI does not invent
viewer counts, platform capabilities, or historical metrics.
