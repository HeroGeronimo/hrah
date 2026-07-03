-- Run this in Supabase SQL Editor.
-- After running it, replace SUPABASE_ANON_KEY in supabase-config.js.

create extension if not exists pgcrypto;

create table if not exists reviewers (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  class_name text not null,
  color text not null,
  keyword text not null unique
);

alter table reviewers add column if not exists class_name text;
alter table reviewers add column if not exists color text;
alter table reviewers add column if not exists keyword text;
update reviewers set class_name = name where class_name is null;
update reviewers set color = '#000000' where color is null;
alter table reviewers alter column class_name set not null;
alter table reviewers alter column color set not null;
alter table reviewers alter column keyword set not null;

create table if not exists restaurants (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  comment text,
  logo_name text,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

alter table restaurants add column if not exists is_active boolean not null default true;

create table if not exists ratings (
  id uuid primary key default gen_random_uuid(),
  restaurant_id uuid not null references restaurants(id) on delete cascade,
  reviewer_id uuid not null references reviewers(id) on delete cascade,
  food numeric,
  interior numeric,
  service numeric,
  price numeric,
  updated_at timestamptz not null default now(),
  unique (restaurant_id, reviewer_id)
);

alter table reviewers enable row level security;
alter table restaurants enable row level security;
alter table ratings enable row level security;

drop policy if exists "public can read restaurants" on restaurants;
create policy "public can read restaurants"
on restaurants for select
to anon
using (true);

drop policy if exists "public can read ratings" on ratings;
create policy "public can read ratings"
on ratings for select
to anon
using (true);

create or replace view reviewer_public as
select id, name, class_name, color
from reviewers;

grant select on reviewer_public to anon;

drop function if exists login_reviewer(text);
drop function if exists save_rating(text, uuid, numeric, numeric, numeric, numeric);
drop function if exists add_restaurant(text, text, text);
drop function if exists add_restaurant(text, text, text, boolean);

create or replace function login_reviewer(p_keyword text)
returns table(id uuid, name text, class_name text, color text)
language sql
security definer
set search_path = public
as $$
  select reviewers.id, reviewers.name, reviewers.class_name, reviewers.color
  from reviewers
  where reviewers.keyword = p_keyword
  limit 1;
$$;

create or replace function save_rating(
  p_keyword text,
  p_restaurant_id uuid,
  p_food numeric,
  p_interior numeric,
  p_service numeric,
  p_price numeric
)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  v_reviewer_id uuid;
begin
  select id into v_reviewer_id
  from reviewers
  where keyword = p_keyword;

  if v_reviewer_id is null then
    raise exception 'bad keyword';
  end if;

  insert into ratings (restaurant_id, reviewer_id, food, interior, service, price, updated_at)
  values (p_restaurant_id, v_reviewer_id, p_food, p_interior, p_service, p_price, now())
  on conflict (restaurant_id, reviewer_id)
  do update set
    food = excluded.food,
    interior = excluded.interior,
    service = excluded.service,
    price = excluded.price,
    updated_at = now();
end;
$$;

create or replace function add_restaurant(
  p_keyword text,
  p_name text,
  p_comment text,
  p_is_active boolean default true
)
returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  v_reviewer_id uuid;
  v_restaurant_id uuid;
begin
  select id into v_reviewer_id
  from reviewers
  where keyword = p_keyword;

  if v_reviewer_id is null then
    raise exception 'bad keyword';
  end if;

  insert into restaurants (name, comment, is_active)
  values (p_name, p_comment, p_is_active)
  returning id into v_restaurant_id;

  return v_restaurant_id;
end;
$$;

grant execute on function login_reviewer(text) to anon;
grant execute on function save_rating(text, uuid, numeric, numeric, numeric, numeric) to anon;
grant execute on function add_restaurant(text, text, text, boolean) to anon;

insert into reviewers (name, class_name, color, keyword) values
  ('Haml', 'Haml', '#6fdb16', 'haml-key'),
  ('Razm', 'Razm', '#f05363', 'razm-key'),
  ('Aram', 'Aram', '#f5b731', 'aram-key'),
  ('Hayk', 'Hayk', '#7f81f0', 'hayk-key')
on conflict (keyword) do update set
  name = excluded.name,
  class_name = excluded.class_name,
  color = excluded.color;

insert into restaurants (name, comment, logo_name, is_active) values
  ('Tashir Pizza', 'Northern avenue or wherever you want', 'tashir.png', true),
  ('Twins Smashburgers', '40 Pushkin street', 'twins.png', true),
  ('Queen Burger', '25 Tigran Mets avenue', 'queen.png', true),
  ('Burgery', '3/37 Amiryan street', 'Burgery.png', true),
  ('Kentucky Fried Chicken', 'near Pizza Hut or near you', 'kfc.png', true),
  ('Mr. Gyros', 'not in Athens', 'mrgyros.png', true),
  ('Black Angus Burger', 'Stunning balcony on Northern ave and more', 'blackangus.png', true)
on conflict do nothing;

with
restaurant_ids as (
  select id, name from restaurants
),
reviewer_ids as (
  select id, name from reviewers
),
seed as (
  select * from (values
    ('Tashir Pizza', 'Haml', 2.5, 3, 2, 5),
    ('Tashir Pizza', 'Razm', 3.5, 3, 1, 5),
    ('Tashir Pizza', 'Aram', 5, 3, 2, 4),
    ('Tashir Pizza', 'Hayk', 4, 3, 2, 4),
    ('Twins Smashburgers', 'Haml', 4.5, 4.5, 4.5, 1.5),
    ('Twins Smashburgers', 'Razm', 4, 4, 5, 3),
    ('Twins Smashburgers', 'Aram', 4.5, 4, 5, 2),
    ('Queen Burger', 'Haml', 4, 5, 4, 2),
    ('Queen Burger', 'Razm', 4, 5, 4, 3),
    ('Queen Burger', 'Aram', 4.5, 4.5, 4, 3),
    ('Burgery', 'Haml', 5, 4, 3, 4),
    ('Burgery', 'Razm', 4.5, 4, 3, 3.5),
    ('Kentucky Fried Chicken', 'Haml', 3.5, 3.5, 3.5, 4.5),
    ('Kentucky Fried Chicken', 'Razm', 4.5, 3.5, 3, 4.5),
    ('Kentucky Fried Chicken', 'Aram', 4.5, 4, 3, 4.5),
    ('Kentucky Fried Chicken', 'Hayk', 2.5, 3, 2, 4),
    ('Mr. Gyros', 'Haml', 3.5, 3, 3, 4),
    ('Mr. Gyros', 'Razm', 3, 2.5, 2, 4),
    ('Mr. Gyros', 'Hayk', 3, 3, 2, 4),
    ('Black Angus Burger', 'Haml', 4.5, 4.5, 4, 3),
    ('Black Angus Burger', 'Hayk', 4.5, 4, 2.5, 3.5)
  ) as s(restaurant_name, reviewer_name, food, interior, service, price)
)
insert into ratings (restaurant_id, reviewer_id, food, interior, service, price)
select restaurant_ids.id, reviewer_ids.id, seed.food, seed.interior, seed.service, seed.price
from seed
join restaurant_ids on restaurant_ids.name = seed.restaurant_name
join reviewer_ids on reviewer_ids.name = seed.reviewer_name
on conflict (restaurant_id, reviewer_id) do nothing;
