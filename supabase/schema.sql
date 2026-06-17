create extension if not exists "pgcrypto";

create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamp with time zone not null default now(),
  name text not null,
  phone text not null,
  email text,
  preferred_contact_method text not null,
  property_location text not null,
  property_type text not null,
  usable_area_sqft integer not null,
  room_count text not null,
  has_floor_plan boolean not null default false,
  has_existing_quotation boolean not null default false,
  renovation_scope text[] not null default '{}',
  budget_range text not null,
  expected_start_time text not null,
  urgency_level text not null,
  advisor_needs text[] not null default '{}',
  selected_service text,
  selected_membership text,
  partner_type text,
  status text not null default '新查詢',
  lead_score integer not null default 0,
  notes text
);

alter table public.leads
  add column if not exists selected_service text,
  add column if not exists selected_membership text,
  add column if not exists partner_type text;

create table if not exists public.lead_files (
  id uuid primary key default gen_random_uuid(),
  created_at timestamp with time zone not null default now(),
  lead_id uuid not null references public.leads(id) on delete cascade,
  file_type text not null,
  file_name text not null,
  -- MVP stores either a legacy public URL or, preferably, a private Supabase Storage path.
  -- New uploads should store private paths like leads/{lead_id}/{file_type}/{timestamp}-{file_name}.
  -- Display code generates temporary signed URLs from private paths.
  file_url text
);

create table if not exists public.consultant_reports (
  id uuid primary key default gen_random_uuid(),
  created_at timestamp with time zone not null default now(),
  updated_at timestamp with time zone not null default now(),
  lead_id uuid not null references public.leads(id) on delete cascade,
  status text not null default '草稿',
  share_token text unique,
  share_enabled boolean not null default false,
  share_created_at timestamp with time zone,
  payment_status text not null default '未付款',
  payment_amount_hkd integer,
  payment_method text,
  payment_note text,
  paid_at timestamp with time zone,
  budget_analysis text not null default '',
  cost_drivers text not null default '',
  source_material_recommendations text not null default '',
  project_risk_notes text not null default '',
  possible_variation_items text not null default '',
  work_sequence_recommendations text not null default '',
  inspection_priorities text not null default '',
  next_advisor_recommendations text not null default '',
  internal_notes text
);

-- Existing projects that already created consultant_reports can run this file again.
alter table public.consultant_reports
  add column if not exists share_token text unique,
  add column if not exists share_enabled boolean not null default false,
  add column if not exists share_created_at timestamp with time zone,
  add column if not exists payment_status text not null default '未付款',
  add column if not exists payment_amount_hkd integer,
  add column if not exists payment_method text,
  add column if not exists payment_note text,
  add column if not exists paid_at timestamp with time zone;

create index if not exists leads_created_at_idx on public.leads (created_at desc);
create index if not exists leads_status_idx on public.leads (status);
create index if not exists leads_lead_score_idx on public.leads (lead_score desc);
create index if not exists leads_selected_service_idx on public.leads (selected_service);
create index if not exists leads_selected_membership_idx on public.leads (selected_membership);
create index if not exists leads_partner_type_idx on public.leads (partner_type);
create index if not exists lead_files_lead_id_idx on public.lead_files (lead_id);
create index if not exists consultant_reports_lead_id_idx on public.consultant_reports (lead_id);
create index if not exists consultant_reports_status_idx on public.consultant_reports (status);
create index if not exists consultant_reports_updated_at_idx on public.consultant_reports (updated_at desc);
create index if not exists consultant_reports_share_token_idx on public.consultant_reports (share_token);
create index if not exists consultant_reports_payment_status_idx on public.consultant_reports (payment_status);

alter table public.leads enable row level security;
alter table public.lead_files enable row level security;
alter table public.consultant_reports enable row level security;

-- MVP demo policies:
-- Inserts are allowed with the anon key so /start can submit leads without full auth.
-- Select policies below are DEVELOPMENT ONLY for the mock /admin/leads demo.
-- Do not deploy public lead select policies with real customer data.
-- Replace development select policies with admin auth / protected server route before production.
drop policy if exists "Allow anon lead insert for MVP demo" on public.leads;
create policy "Allow anon lead insert for MVP demo"
on public.leads for insert
to anon
with check (true);

-- DEVELOPMENT ONLY. Remove before production and replace with admin auth / protected server route.
drop policy if exists "Development only anon lead read for MVP demo admin" on public.leads;
create policy "Development only anon lead read for MVP demo admin"
on public.leads for select
to anon
using (true);

drop policy if exists "Allow anon lead file insert for MVP demo" on public.lead_files;
create policy "Allow anon lead file insert for MVP demo"
on public.lead_files for insert
to anon
with check (true);

-- DEVELOPMENT ONLY. Remove before production and replace with admin auth / protected server route.
drop policy if exists "Development only anon lead file read for MVP demo admin" on public.lead_files;
create policy "Development only anon lead file read for MVP demo admin"
on public.lead_files for select
to anon
using (true);

-- DEVELOPMENT ONLY. Authenticated users can manage admin report drafts in the MVP.
-- Replace with role-based admin auth / protected server routes before production.
drop policy if exists "Development only anon consultant report insert" on public.consultant_reports;
drop policy if exists "Development only authenticated consultant report insert" on public.consultant_reports;
create policy "Development only authenticated consultant report insert"
on public.consultant_reports for insert
to authenticated
with check (true);

-- DEVELOPMENT ONLY. Authenticated users can update report drafts and share settings in the MVP.
-- Replace with role-based admin auth / protected server routes before production.
drop policy if exists "Development only anon consultant report update" on public.consultant_reports;
drop policy if exists "Development only authenticated consultant report update" on public.consultant_reports;
create policy "Development only authenticated consultant report update"
on public.consultant_reports for update
to authenticated
using (true)
with check (true);

-- DEVELOPMENT ONLY. Authenticated users can read admin reports in the MVP.
-- Replace with role-based admin auth / protected server routes before production.
drop policy if exists "Development only anon consultant report read" on public.consultant_reports;
drop policy if exists "Development only authenticated consultant report read" on public.consultant_reports;
create policy "Development only authenticated consultant report read"
on public.consultant_reports for select
to authenticated
using (true);

-- Public share links use cryptographically random tokens generated in app code.
-- Anonymous users may only read reports explicitly enabled for sharing.
drop policy if exists "Public shared consultant report read" on public.consultant_reports;
create policy "Public shared consultant report read"
on public.consultant_reports for select
to anon
using (share_enabled = true and share_token is not null);

-- Storage bucket setup:
-- Create a private bucket named "lead-files" in Supabase Storage.
-- New uploads store private storage paths in lead_files.file_url.
-- The app creates temporary signed URLs client-side for MVP viewing.
-- DEVELOPMENT ONLY. For production, prefer private bucket + protected server routes or authenticated customer/admin access.
drop policy if exists "Development only anon upload lead files" on storage.objects;
create policy "Development only anon upload lead files"
on storage.objects for insert
to anon
with check (bucket_id = 'lead-files');

drop policy if exists "Development only anon read lead files" on storage.objects;
create policy "Development only anon read lead files"
on storage.objects for select
to anon
using (bucket_id = 'lead-files');

drop policy if exists "Development only authenticated read lead files" on storage.objects;
create policy "Development only authenticated read lead files"
on storage.objects for select
to authenticated
using (bucket_id = 'lead-files');
