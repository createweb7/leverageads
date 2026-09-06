-- Ad Films: YouTube video entries shown as their own tab on the public
-- portfolio page. Admin pastes a YouTube URL; the video id/title are
-- resolved server-side (via YouTube's oEmbed endpoint) at save time.
-- Run this once in the Supabase SQL Editor.

create table if not exists ad_films (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  youtube_url text not null,
  youtube_id text not null,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

alter table ad_films enable row level security;

create policy "public read ad_films" on ad_films
  for select using (true);

create index if not exists ad_films_sort_order_idx on ad_films (sort_order);
