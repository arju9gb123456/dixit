-- =========================================================
-- DIKSHIT ENTERPRISES — Supabase schema
-- Supabase Dashboard → SQL Editor → paste → Run
-- =========================================================

-- 1) Editable site content (profile, contact, services, material, banners, testimonials, seo)
create table if not exists public.site_content (
  key        text primary key,
  value      jsonb not null,
  updated_at timestamptz default now()
);

-- 2) Projects / gallery
create table if not exists public.projects (
  id          uuid primary key default gen_random_uuid(),
  title       text not null,
  category    text,
  location    text,
  description text,
  image_url   text,
  before_url  text,
  after_url   text,
  is_sample   boolean default false,
  sort        int default 0,
  created_at  timestamptz default now()
);

-- 3) Customer enquiries / quotation requests
create table if not exists public.enquiries (
  id         uuid primary key default gen_random_uuid(),
  name       text not null check (char_length(name) between 1 and 120),
  phone      text not null check (char_length(phone) between 10 and 20),
  email      text check (email is null or char_length(email) <= 160),
  work_type  text check (char_length(work_type) <= 120),
  material   text check (char_length(material) <= 40),
  location   text check (char_length(location) <= 200),
  area       text check (area is null or char_length(area) <= 80),
  message    text check (message is null or char_length(message) <= 3000),
  status     text not null default 'new' check (status in ('new','contacted','quoted','closed')),
  notes      text,
  created_at timestamptz default now()
);

-- ---------- Row Level Security ----------
alter table public.site_content enable row level security;
alter table public.projects     enable row level security;
alter table public.enquiries    enable row level security;

-- Public can READ content & projects
create policy "public read content"  on public.site_content for select using (true);
create policy "public read projects" on public.projects     for select using (true);

-- Public can only INSERT a new enquiry (cannot read others)
create policy "public insert enquiry" on public.enquiries for insert
  to anon, authenticated with check (status = 'new' and notes is null);

-- Logged-in admin can do everything
create policy "admin all content"   on public.site_content for all to authenticated using (true) with check (true);
create policy "admin all projects"  on public.projects     for all to authenticated using (true) with check (true);
create policy "admin read enquiry"  on public.enquiries    for select to authenticated using (true);
create policy "admin update enquiry" on public.enquiries   for update to authenticated using (true) with check (true);
create policy "admin delete enquiry" on public.enquiries   for delete to authenticated using (true);

-- ---------- Storage bucket for images ----------
insert into storage.buckets (id, name, public)
values ('media', 'media', true)
on conflict (id) do nothing;

create policy "public read media"  on storage.objects for select using (bucket_id = 'media');
create policy "admin upload media" on storage.objects for insert to authenticated with check (bucket_id = 'media');
create policy "admin update media" on storage.objects for update to authenticated using (bucket_id = 'media');
create policy "admin delete media" on storage.objects for delete to authenticated using (bucket_id = 'media');

-- NOTE: Authentication → Providers → Email: "Allow new users to sign up" ko OFF rakho,
-- aur admin user Authentication → Users → "Add user" se khud banao.
-- (Warna koi bhi signup karke "authenticated" ban sakta hai.)
