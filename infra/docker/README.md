# Self-hosting

The self-host profile will run the web app, worker, Redis, and a PostgreSQL/Supabase-compatible
backend. Supabase Auth and Realtime require additional services or a hosted Supabase project.
The initial Compose file is intentionally limited to Redis until the full service topology
and persistent-volume strategy are finalized.
