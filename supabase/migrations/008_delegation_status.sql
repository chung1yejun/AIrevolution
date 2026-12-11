begin;

alter table public.delegations
  add constraint delegations_status_check
  check (status in ('신청됨', '접수', '진행 중', '완료'));

-- Keep applicant writes to the existing fields, with status managed in the dashboard.
revoke insert, update on table public.delegations from public, anon, authenticated;
grant insert (id, user_id, agent_id, task_ids, created_at),
      update (id, user_id, agent_id, task_ids, created_at)
  on table public.delegations to authenticated;

commit;
