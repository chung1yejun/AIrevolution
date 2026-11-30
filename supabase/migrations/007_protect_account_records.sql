-- Apply after the analysis API that uses reserve_ai_usage() is deployed.
begin;

revoke insert, update, delete, truncate on table public.ai_usage, public.profiles
  from public, anon, authenticated;
grant select on table public.ai_usage, public.profiles to authenticated;

commit;
