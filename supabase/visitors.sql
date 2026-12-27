-- أرقام الزوار: بتتجاب على السيرفر من GoatCounter وبتتحفظ في Supabase.
-- الواجهة (لوحة التحكم) بتقرأ من public.visitor_stats بس، فمش متوقفة على
-- إن متصفح الزائر يوصل goatcounter.com خالص.
--
-- ملاحظة مهمة: pg_net بيبعت الطلبات بعد ما الترنزاكشن يخلص، فمينفعش نطلب
-- ونقرأ الرد في نفس الترنزاكشن. عشان كده فيه وظيفتين + جوبين cron:
--   visitor_fetch   كل 10 دقايق   -> بتبعت الطلبات وبتخزن أرقامها
--   visitor_collect بعدها بـ 3 دقايق -> بتقرأ الردود وبتحدّث الجدول

create extension if not exists pg_net;
create extension if not exists pg_cron;

create table if not exists public.visitor_stats (
  id int primary key default 1,
  today int not null default 0,
  week int not null default 0,
  month int not null default 0,
  pages jsonb not null default '[]'::jsonb,
  countries jsonb not null default '[]'::jsonb,
  fetched_at timestamptz not null default now(),
  constraint visitor_stats_single check (id = 1)
);

alter table public.visitor_stats enable row level security;
drop policy if exists visitor_stats_staff_read on public.visitor_stats;
create policy visitor_stats_staff_read on public.visitor_stats for select to authenticated
  using (public.my_role() in ('owner','admin'));
grant select on public.visitor_stats to authenticated;
grant select on public.visitor_stats to service_role;
revoke all on public.visitor_stats from anon;

insert into public.visitor_stats (id) values (1) on conflict (id) do nothing;

create table if not exists public.visitor_fetch_ids (
  id int primary key default 1,
  r1 bigint, r2 bigint, r3 bigint,
  asked_at timestamptz not null default now(),
  constraint visitor_fetch_ids_single check (id = 1)
);
alter table public.visitor_fetch_ids enable row level security;

create or replace function public.visitor_fetch() returns void
language plpgsql security definer set search_path = public, net as $$
declare
  tk text;
  s text := to_char(current_date - 29, 'YYYY-MM-DD');
  e text := to_char(current_date + 1, 'YYYY-MM-DD');
  a bigint; b bigint; c bigint;
begin
  select value into tk from public.app_settings where key = 'goatcounter_token';
  if tk is null or length(tk) < 10 then return; end if;
  select net.http_get(url := 'https://novera.goatcounter.com/api/v0/stats/total?start=' || s || '&end=' || e,
    headers := jsonb_build_object('Authorization', 'Bearer ' || tk)) into a;
  select net.http_get(url := 'https://novera.goatcounter.com/api/v0/stats/hits?start=' || s || '&end=' || e || '&limit=50',
    headers := jsonb_build_object('Authorization', 'Bearer ' || tk)) into b;
  select net.http_get(url := 'https://novera.goatcounter.com/api/v0/stats/locations?start=' || s || '&end=' || e || '&limit=50',
    headers := jsonb_build_object('Authorization', 'Bearer ' || tk)) into c;
  insert into public.visitor_fetch_ids (id, r1, r2, r3, asked_at) values (1, a, b, c, now())
  on conflict (id) do update set r1 = excluded.r1, r2 = excluded.r2, r3 = excluded.r3, asked_at = excluded.asked_at;
end $$;

create or replace function public.visitor_collect() returns void
language plpgsql security definer set search_path = public, net as $$
#variable_conflict use_variable
declare
  ids record;
  wk text := to_char(current_date - 6, 'YYYY-MM-DD');
  tdy text := to_char(current_date, 'YYYY-MM-DD');
  j jsonb; d jsonb; n int;
  t int := 0; w int := 0; m int := 0;
  v_pages jsonb; v_countries jsonb;
begin
  select * into ids from public.visitor_fetch_ids where id = 1;
  if ids.r1 is null then return; end if;

  select content::jsonb into j from net._http_response where id = ids.r1 and status_code = 200;
  if j is null then return; end if;
  m := coalesce((j->>'total')::int, 0);
  for d in select * from jsonb_array_elements(coalesce(j->'stats', '[]'::jsonb)) loop
    select coalesce(sum(x::int), 0) into n from jsonb_array_elements_text(coalesce(d->'hourly', '[]'::jsonb)) x;
    if (d->>'day') >= wk then w := w + n; end if;
    if (d->>'day') = tdy then t := t + n; end if;
  end loop;

  select content::jsonb into j from net._http_response where id = ids.r2 and status_code = 200;
  select coalesce(jsonb_agg(jsonb_build_object('path', p, 'count', c) order by c desc), '[]'::jsonb) into v_pages
  from (
    select case when rtrim(regexp_replace(h->>'path', '\?.*$', ''), '/') = ''
                then '/' else rtrim(regexp_replace(h->>'path', '\?.*$', ''), '/') end as p,
           sum((h->>'count')::int) as c
    from jsonb_array_elements(coalesce(j->'hits', '[]'::jsonb)) h
    group by 1 order by 2 desc limit 5
  ) z;

  select content::jsonb into j from net._http_response where id = ids.r3 and status_code = 200;
  select coalesce(jsonb_agg(jsonb_build_object('name', nm, 'count', c) order by c desc), '[]'::jsonb) into v_countries
  from (
    select coalesce(st->>'name', '') as nm, sum((st->>'count')::int) as c
    from jsonb_array_elements(coalesce(j->'stats', '[]'::jsonb)) st
    group by 1 order by 2 desc limit 5
  ) z;

  update public.visitor_stats vs
     set today = t, week = w, month = m,
         pages = coalesce(v_pages, '[]'::jsonb),
         countries = coalesce(v_countries, '[]'::jsonb),
         fetched_at = now()
   where vs.id = 1;
end $$;

do $$
begin
  if exists (select 1 from cron.job where jobname = 'novera-visitors') then perform cron.unschedule('novera-visitors'); end if;
  if exists (select 1 from cron.job where jobname = 'novera-visitors-fetch') then perform cron.unschedule('novera-visitors-fetch'); end if;
  if exists (select 1 from cron.job where jobname = 'novera-visitors-collect') then perform cron.unschedule('novera-visitors-collect'); end if;
end $$;
select cron.schedule('novera-visitors-fetch', '*/10 * * * *', $$select public.visitor_fetch();$$);
select cron.schedule('novera-visitors-collect', '3-59/10 * * * *', $$select public.visitor_collect();$$);
