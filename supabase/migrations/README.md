# Database migrations

Create timestamped migrations with the Supabase CLI (`supabase migration new <name>`).
All tables in exposed schemas must enable RLS. Workspace membership and role checks
must be enforced server-side and in database policies. Never rely on user-editable
user metadata for authorization.
