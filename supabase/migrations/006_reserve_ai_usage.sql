begin;

-- Deploy this function before the API starts calling it.
create or replace function public.reserve_ai_usage() returns integer
language sql volatile security definer
set search_path = ''
as $$
  insert into public.ai_usage as usage (user_id, day, count)
  values (auth.uid(), (statement_timestamp() at time zone 'Asia/Seoul')::date, 1)
  on conflict (user_id, day) do update
    set count = greatest(usage.count, 0) + 1
    where usage.count < 5
  returning 5 - count;
$$;

revoke all on function public.reserve_ai_usage() from public, anon;
grant execute on function public.reserve_ai_usage() to authenticated;
commit;
