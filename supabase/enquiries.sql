-- Run in the approved Supabase project before enabling production enquiries.
create table if not exists public.enquiries (
 reference uuid primary key, created_at timestamptz not null default now(),
 type text not null check(type in ('project','equipment','service')),
 department text not null check(department in ('projects','product sales','service')),
 name text not null, company text not null, contact text not null, location text not null,
 context text not null default '', description text not null, technical text not null default '',
 consent boolean not null check(consent)
);
alter table public.enquiries enable row level security;
revoke all on public.enquiries from anon, authenticated;
grant insert,select on public.enquiries to service_role;
