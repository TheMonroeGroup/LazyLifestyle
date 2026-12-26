create extension if not exists pgcrypto;

create type public.app_role as enum ('member','admin');
create type public.product_kind as enum ('affiliate','square_direct');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text unique,
  avatar_url text,
  role public.app_role not null default 'member',
  bio text,
  pronouns text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create table public.posts (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  excerpt text not null default '',
  content jsonb not null default '[]'::jsonb,
  cover_image text,
  cover_image_alt text not null default '',
  category text not null check (category in ('life','relationships','fashion','entertainment','politics')),
  author_name text not null check (author_name in ('AyJay Monroe','Katherine')),
  social_video_url text,
  is_featured boolean not null default false,
  status text not null default 'draft' check (status in ('draft','published','archived')),
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create table public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text not null default '',
  image_url text,
  image_alt text not null default '',
  category text not null check (category in ('beauty','home','tech','fashion','lazy_essentials','accountability_tools')),
  product_type public.product_kind not null,
  affiliate_url text,
  price_cents integer,
  square_item_id text,
  click_count bigint not null default 0,
  is_featured boolean not null default false,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint product_destination check (
    (product_type = 'affiliate' and affiliate_url is not null and price_cents is null)
    or (product_type = 'square_direct' and price_cents is not null and price_cents >= 0)
  )
);
create table public.forum_threads (
  id uuid primary key default gen_random_uuid(),
  board text not null check (board in ('general','accountability','fashion','tea')),
  title text not null,
  body text not null,
  author_id uuid not null references public.profiles(id) on delete cascade,
  likes_count integer not null default 0 check (likes_count >= 0),
  is_pinned boolean not null default false,
  is_flagged boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create table public.forum_replies (
  id uuid primary key default gen_random_uuid(),
  thread_id uuid not null references public.forum_threads(id) on delete cascade,
  author_id uuid not null references public.profiles(id) on delete cascade,
  parent_reply_id uuid references public.forum_replies(id) on delete cascade,
  body text not null,
  likes_count integer not null default 0 check (likes_count >= 0),
  is_flagged boolean not null default false,
  created_at timestamptz not null default now()
);
create table public.newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null unique check (email = lower(email)),
  consent_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);
create table public.thread_likes (
  thread_id uuid not null references public.forum_threads(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (thread_id,user_id)
);
create table public.reply_likes (
  reply_id uuid not null references public.forum_replies(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (reply_id,user_id)
);
create table public.post_bookmarks (
  post_id uuid not null references public.posts(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (post_id,user_id)
);
create table public.affiliate_clicks (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  user_id uuid references public.profiles(id) on delete set null,
  clicked_at timestamptz not null default now(),
  referrer text
);
create table public.community_reports (
  id uuid primary key default gen_random_uuid(),
  reporter_id uuid not null references public.profiles(id) on delete cascade,
  thread_id uuid references public.forum_threads(id) on delete cascade,
  reply_id uuid references public.forum_replies(id) on delete cascade,
  reason text not null,
  status text not null default 'open' check (status in ('open','reviewed','dismissed')),
  created_at timestamptz not null default now(),
  constraint report_target check ((thread_id is not null)::int + (reply_id is not null)::int = 1)
);
create table public.social_embeds (
  id uuid primary key default gen_random_uuid(),
  creator text not null check (creator in ('AyJay Monroe','Katherine')),
  platform text not null check (platform in ('tiktok','instagram','youtube')),
  url text not null,
  title text not null,
  alt_text text not null,
  is_featured boolean not null default false,
  created_at timestamptz not null default now()
);

create index posts_public_feed on public.posts(status,published_at desc);
create index posts_category_feed on public.posts(category,status,published_at desc);
create index forum_threads_board_feed on public.forum_threads(board,created_at desc);
create index affiliate_clicks_product_date on public.affiliate_clicks(product_id,clicked_at desc);

create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public
as $$ select exists(select 1 from public.profiles where id = auth.uid() and role = 'admin'); $$;
revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to authenticated;

create or replace function public.protect_profile_role()
returns trigger language plpgsql security definer set search_path = public
as $$ begin
  if new.role is distinct from old.role and not public.is_admin() then
    raise exception 'Only an administrator may change profile roles';
  end if;
  new.updated_at = now();
  return new;
end; $$;
create trigger profiles_protect_role before update on public.profiles
for each row execute function public.protect_profile_role();

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public
as $$ begin
  insert into public.profiles(id, username, avatar_url)
  values(new.id, coalesce(new.raw_user_meta_data->>'user_name', split_part(new.email,'@',1)), new.raw_user_meta_data->>'avatar_url')
  on conflict (id) do nothing;
  return new;
end; $$;
create trigger on_auth_user_created after insert on auth.users
for each row execute function public.handle_new_user();

alter table public.profiles enable row level security;
alter table public.posts enable row level security;
alter table public.products enable row level security;
alter table public.forum_threads enable row level security;
alter table public.forum_replies enable row level security;
alter table public.newsletter_subscribers enable row level security;
alter table public.thread_likes enable row level security;
alter table public.reply_likes enable row level security;
alter table public.post_bookmarks enable row level security;
alter table public.affiliate_clicks enable row level security;
alter table public.community_reports enable row level security;
alter table public.social_embeds enable row level security;

create policy "Profiles are publicly readable" on public.profiles for select using (true);
create policy "Members update own profile" on public.profiles for update to authenticated using (id = auth.uid() or public.is_admin()) with check (id = auth.uid() or public.is_admin());
create policy "Admins manage profiles" on public.profiles for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "Published posts are public" on public.posts for select using (status = 'published' or public.is_admin());
create policy "Admins manage posts" on public.posts for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "Active products are public" on public.products for select using (is_active = true or public.is_admin());
create policy "Admins manage products" on public.products for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "Threads are readable" on public.forum_threads for select using (not is_flagged or author_id = auth.uid() or public.is_admin());
create policy "Members create threads" on public.forum_threads for insert to authenticated with check (author_id = auth.uid());
create policy "Authors edit own threads" on public.forum_threads for update to authenticated using (author_id = auth.uid() or public.is_admin()) with check (author_id = auth.uid() or public.is_admin());
create policy "Admins delete threads" on public.forum_threads for delete to authenticated using (public.is_admin());

create policy "Replies are readable" on public.forum_replies for select using (not is_flagged or author_id = auth.uid() or public.is_admin());
create policy "Members create replies" on public.forum_replies for insert to authenticated with check (author_id = auth.uid());
create policy "Authors edit own replies" on public.forum_replies for update to authenticated using (author_id = auth.uid() or public.is_admin()) with check (author_id = auth.uid() or public.is_admin());
create policy "Authors and admins delete replies" on public.forum_replies for delete to authenticated using (author_id = auth.uid() or public.is_admin());

create policy "Public can subscribe" on public.newsletter_subscribers for insert with check (true);
create policy "Admins view subscribers" on public.newsletter_subscribers for select to authenticated using (public.is_admin());
create policy "Admins manage subscribers" on public.newsletter_subscribers for delete to authenticated using (public.is_admin());

create policy "Thread likes readable" on public.thread_likes for select using (true);
create policy "Users like threads" on public.thread_likes for insert to authenticated with check (user_id = auth.uid());
create policy "Users unlike threads" on public.thread_likes for delete to authenticated using (user_id = auth.uid());
create policy "Reply likes readable" on public.reply_likes for select using (true);
create policy "Users like replies" on public.reply_likes for insert to authenticated with check (user_id = auth.uid());
create policy "Users unlike replies" on public.reply_likes for delete to authenticated using (user_id = auth.uid());

create policy "Users read own bookmarks" on public.post_bookmarks for select to authenticated using (user_id = auth.uid() or public.is_admin());
create policy "Users create own bookmarks" on public.post_bookmarks for insert to authenticated with check (user_id = auth.uid());
create policy "Users delete own bookmarks" on public.post_bookmarks for delete to authenticated using (user_id = auth.uid());

create policy "No public click read" on public.affiliate_clicks for select to authenticated using (public.is_admin());
create policy "Anyone can log affiliate click" on public.affiliate_clicks for insert with check (true);

create policy "Users create reports" on public.community_reports for insert to authenticated with check (reporter_id = auth.uid());
create policy "Users view own reports and admins all" on public.community_reports for select to authenticated using (reporter_id = auth.uid() or public.is_admin());
create policy "Admins manage reports" on public.community_reports for update to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "Admins delete reports" on public.community_reports for delete to authenticated using (public.is_admin());

create policy "Social embeds are public" on public.social_embeds for select using (true);
create policy "Admins manage social embeds" on public.social_embeds for all to authenticated using (public.is_admin()) with check (public.is_admin());

grant usage on schema public to anon, authenticated;
grant select on public.profiles, public.posts, public.products, public.forum_threads, public.forum_replies, public.social_embeds to anon, authenticated;
grant insert, update, delete on public.profiles, public.posts, public.products, public.forum_threads, public.forum_replies, public.social_embeds to authenticated;
grant insert on public.newsletter_subscribers, public.affiliate_clicks to anon, authenticated;
grant select, delete on public.newsletter_subscribers to authenticated;
grant select, insert, delete on public.thread_likes, public.reply_likes, public.post_bookmarks to authenticated;
grant select, insert, update, delete on public.community_reports to authenticated;


-- Restrict member updates to content-safe operations. Authors may create and
-- delete their own content, while moderation flags and pinning stay admin-only.
drop policy if exists "Authors edit own threads" on public.forum_threads;
drop policy if exists "Authors edit own replies" on public.forum_replies;

-- Keep denormalized like counts accurate for public feeds.
create or replace function public.sync_thread_like_count()
returns trigger language plpgsql security definer set search_path = public
as $func$
declare target_id uuid;
begin
  if tg_op = 'DELETE' then target_id := old.thread_id; else target_id := new.thread_id; end if;
  update public.forum_threads
  set likes_count = (select count(*) from public.thread_likes where thread_id = target_id)
  where id = target_id;
  if tg_op = 'DELETE' then return old; else return new; end if;
end;
$func$;
create trigger thread_likes_sync_count
after insert or delete on public.thread_likes
for each row execute function public.sync_thread_like_count();

create or replace function public.sync_reply_like_count()
returns trigger language plpgsql security definer set search_path = public
as $func$
declare target_id uuid;
begin
  if tg_op = 'DELETE' then target_id := old.reply_id; else target_id := new.reply_id; end if;
  update public.forum_replies
  set likes_count = (select count(*) from public.reply_likes where reply_id = target_id)
  where id = target_id;
  if tg_op = 'DELETE' then return old; else return new; end if;
end;
$func$;
create trigger reply_likes_sync_count
after insert or delete on public.reply_likes
for each row execute function public.sync_reply_like_count();

-- Only log clicks against active affiliate products; do not expose the raw
-- tracking table for arbitrary public inserts.
create or replace function public.record_affiliate_click(p_product_id uuid, p_referrer text default null)
returns text language plpgsql security definer set search_path = public
as $func$
declare target_url text;
begin
  select affiliate_url into target_url
  from public.products
  where id = p_product_id and product_type = 'affiliate' and is_active = true;
  if target_url is null or target_url !~* '^https://' then
    raise exception 'Product unavailable';
  end if;
  insert into public.affiliate_clicks(product_id, user_id, referrer)
  values (p_product_id, auth.uid(), left(p_referrer, 255));
  update public.products set click_count = click_count + 1 where id = p_product_id;
  return target_url;
end;
$func$;
revoke all on function public.record_affiliate_click(uuid, text) from public;
grant execute on function public.record_affiliate_click(uuid, text) to anon, authenticated;
revoke insert on public.affiliate_clicks from anon, authenticated;

-- Public newsletter signup goes through a constrained RPC rather than direct
-- table inserts. CAPTCHA/double opt-in are still required before production.
create or replace function public.subscribe_newsletter(p_email text)
returns text language plpgsql security definer set search_path = public
as $func$
declare normalized_email text := lower(btrim(p_email));
declare inserted_count integer;
begin
  if normalized_email is null or length(normalized_email) > 254
     or normalized_email !~ '^[A-Z0-9.!#$%&''*+/=?^_`{|}~-]+@[A-Z0-9.-]+\.[A-Z]{2,}$' then
    raise exception 'Please enter a valid email address';
  end if;
  insert into public.newsletter_subscribers(email)
  values (normalized_email)
  on conflict (email) do nothing;
  get diagnostics inserted_count = row_count;
  if inserted_count = 0 then return 'already_subscribed'; end if;
  return 'subscribed';
end;
$func$;
revoke all on function public.subscribe_newsletter(text) from public;
grant execute on function public.subscribe_newsletter(text) to anon, authenticated;
revoke insert on public.newsletter_subscribers from anon, authenticated;
