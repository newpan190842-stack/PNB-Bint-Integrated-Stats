-- STAGED ONLY. Run once after approval, before enabling the client.
-- No visitor identifiers or per-visit records. No anonymous table or RPC access.
begin;
create schema if not exists pnb_visit_private;
revoke all on schema pnb_visit_private from public, anon, authenticated;
grant usage on schema pnb_visit_private to service_role;
create table if not exists pnb_visit_private.counter (
  id integer primary key check (id=1),
  total bigint not null default 0 check(total>=0),
  day_ict date not null default ((now() at time zone 'Asia/Bangkok')::date),
  daily bigint not null default 0 check(daily>=0),
  minute_bucket timestamptz not null default date_trunc('minute',now()),
  minute_count integer not null default 0 check(minute_count>=0)
);
alter table pnb_visit_private.counter enable row level security;
revoke all on pnb_visit_private.counter from public,anon,authenticated;
grant select,update on pnb_visit_private.counter to service_role;
insert into pnb_visit_private.counter(id) values (1) on conflict (id) do nothing;
create or replace function public.pnb_record_page_open()
returns jsonb language plpgsql security invoker set search_path='' as $$
declare r pnb_visit_private.counter%rowtype; t timestamptz; d date; m timestamptz; accepted boolean;
begin
 select * into strict r from pnb_visit_private.counter where id=1 for update;
 t:=clock_timestamp(); d:=(t at time zone 'Asia/Bangkok')::date; m:=date_trunc('minute',t);
 if r.day_ict<>d then r.day_ict:=d; r.daily:=0; end if;
 if r.minute_bucket<>m then r.minute_bucket:=m; r.minute_count:=0; end if;
 accepted:=r.minute_count<60 and r.daily<5000;
 if accepted then r.total:=r.total+1; r.daily:=r.daily+1; r.minute_count:=r.minute_count+1; end if;
 update pnb_visit_private.counter set total=r.total,day_ict=r.day_ict,daily=r.daily,minute_bucket=r.minute_bucket,minute_count=r.minute_count where id=1;
 return jsonb_build_object('total',r.total,'today',r.daily,'date_ict',r.day_ict,'counted',accepted);
end; $$;
revoke all on function public.pnb_record_page_open() from public,anon,authenticated;
grant execute on function public.pnb_record_page_open() to service_role;
commit;
