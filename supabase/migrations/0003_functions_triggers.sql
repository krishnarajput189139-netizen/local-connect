-- =========================================================
-- Local Connect — Migration 0003: Functions & Triggers
-- =========================================================

-- ---------------------------------------------------------
-- Generic updated_at toucher
-- ---------------------------------------------------------
create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger trg_profiles_updated_at before update on public.profiles
  for each row execute function public.set_updated_at();
create trigger trg_artisans_updated_at before update on public.artisans
  for each row execute function public.set_updated_at();
create trigger trg_businesses_updated_at before update on public.businesses
  for each row execute function public.set_updated_at();
create trigger trg_listings_updated_at before update on public.listings
  for each row execute function public.set_updated_at();
create trigger trg_orders_updated_at before update on public.orders
  for each row execute function public.set_updated_at();
create trigger trg_payments_updated_at before update on public.payments
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------
-- Auto-create profile row when a new auth user signs up
-- Role and full_name arrive via raw_user_meta_data set at sign-up
-- ---------------------------------------------------------
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, role, full_name, email_verified)
  values (
    new.id,
    coalesce((new.raw_user_meta_data ->> 'role')::user_role, 'customer'),
    coalesce(new.raw_user_meta_data ->> 'full_name', split_part(new.email, '@', 1)),
    new.email_confirmed_at is not null
  );
  return new;
end;
$$;

create trigger trg_on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ---------------------------------------------------------
-- Human-readable order numbers: LC-YYYYMMDD-XXXXX
-- ---------------------------------------------------------
create sequence if not exists public.order_number_seq;

create or replace function public.generate_order_number()
returns trigger language plpgsql as $$
begin
  if new.order_number is null then
    new.order_number := 'LC-' || to_char(now(), 'YYYYMMDD') || '-' ||
      lpad(nextval('public.order_number_seq')::text, 5, '0');
  end if;
  return new;
end;
$$;

create trigger trg_orders_order_number before insert on public.orders
  for each row execute function public.generate_order_number();

-- ---------------------------------------------------------
-- Keep listings.search_vector current for full-text search
-- ---------------------------------------------------------
create or replace function public.listings_search_vector_update()
returns trigger language plpgsql as $$
begin
  new.search_vector :=
    setweight(to_tsvector('english', coalesce(new.title, '')), 'A') ||
    setweight(to_tsvector('english', coalesce(new.description, '')), 'B');
  return new;
end;
$$;

create trigger trg_listings_search_vector
  before insert or update of title, description on public.listings
  for each row execute function public.listings_search_vector_update();

-- ---------------------------------------------------------
-- Recalculate rating_avg / rating_count after review changes
-- ---------------------------------------------------------
create or replace function public.recalculate_ratings()
returns trigger language plpgsql as $$
declare
  target_listing uuid := coalesce(new.listing_id, old.listing_id);
  target_artisan uuid := coalesce(new.artisan_id, old.artisan_id);
  target_business uuid := coalesce(new.business_id, old.business_id);
begin
  if target_listing is not null then
    update public.listings l set
      rating_avg = coalesce((select avg(rating) from public.reviews where listing_id = target_listing), 0),
      rating_count = (select count(*) from public.reviews where listing_id = target_listing)
    where l.id = target_listing;
  end if;

  if target_artisan is not null then
    update public.artisans a set
      rating_avg = coalesce((select avg(rating) from public.reviews where artisan_id = target_artisan), 0),
      rating_count = (select count(*) from public.reviews where artisan_id = target_artisan)
    where a.id = target_artisan;
  end if;

  if target_business is not null then
    update public.businesses b set
      rating_avg = coalesce((select avg(rating) from public.reviews where business_id = target_business), 0),
      rating_count = (select count(*) from public.reviews where business_id = target_business)
    where b.id = target_business;
  end if;

  return null;
end;
$$;

create trigger trg_reviews_recalculate
  after insert or update or delete on public.reviews
  for each row execute function public.recalculate_ratings();

-- ---------------------------------------------------------
-- Maintain follower_count on artisans/businesses
-- ---------------------------------------------------------
create or replace function public.adjust_follower_count()
returns trigger language plpgsql as $$
begin
  if tg_op = 'INSERT' then
    if new.artisan_id is not null then
      update public.artisans set follower_count = follower_count + 1 where id = new.artisan_id;
    end if;
    if new.business_id is not null then
      update public.businesses set follower_count = follower_count + 1 where id = new.business_id;
    end if;
  elsif tg_op = 'DELETE' then
    if old.artisan_id is not null then
      update public.artisans set follower_count = greatest(follower_count - 1, 0) where id = old.artisan_id;
    end if;
    if old.business_id is not null then
      update public.businesses set follower_count = greatest(follower_count - 1, 0) where id = old.business_id;
    end if;
  end if;
  return null;
end;
$$;

create trigger trg_follows_adjust_count
  after insert or delete on public.follows
  for each row execute function public.adjust_follower_count();

-- ---------------------------------------------------------
-- Decrement stock and bump order_count when an order_item is created
-- ---------------------------------------------------------
create or replace function public.apply_order_item_effects()
returns trigger language plpgsql as $$
begin
  update public.listings
  set
    stock_quantity = greatest(stock_quantity - new.quantity, 0),
    order_count = order_count + 1
  where id = new.listing_id and kind = 'product';

  insert into public.order_status_history (order_item_id, status, note)
  values (new.id, new.status, 'Order item created');

  return new;
end;
$$;

create trigger trg_order_items_effects
  after insert on public.order_items
  for each row execute function public.apply_order_item_effects();

-- ---------------------------------------------------------
-- Log order_item status transitions + notify customer
-- ---------------------------------------------------------
create or replace function public.log_order_status_change()
returns trigger language plpgsql as $$
declare
  v_customer_id uuid;
begin
  if new.status is distinct from old.status then
    insert into public.order_status_history (order_item_id, status)
    values (new.id, new.status);

    select customer_id into v_customer_id from public.orders where id = new.order_id;

    insert into public.notifications (profile_id, kind, title, body, link)
    values (
      v_customer_id,
      'order_update',
      'Order status updated',
      new.title_snapshot || ' is now ' || replace(new.status::text, '_', ' '),
      '/customer/orders'
    );
  end if;
  return new;
end;
$$;

create trigger trg_order_items_status_change
  after update of status on public.order_items
  for each row execute function public.log_order_status_change();

-- ---------------------------------------------------------
-- Notify seller on new message
-- ---------------------------------------------------------
create or replace function public.touch_conversation_on_message()
returns trigger language plpgsql as $$
begin
  update public.conversations set last_message_at = new.created_at where id = new.conversation_id;
  return new;
end;
$$;

create trigger trg_messages_touch_conversation
  after insert on public.messages
  for each row execute function public.touch_conversation_on_message();

-- ---------------------------------------------------------
-- Helper: compute seller commission + payout on order_item insert
-- ---------------------------------------------------------
create or replace function public.compute_order_item_commission()
returns trigger language plpgsql as $$
declare
  v_rate numeric(5,2) := 8.00;
  v_gross numeric(12,2) := new.price_snapshot * new.quantity;
begin
  if new.artisan_id is not null then
    select commission_rate into v_rate from public.artisans where id = new.artisan_id;
  elsif new.business_id is not null then
    select commission_rate into v_rate from public.businesses where id = new.business_id;
  end if;

  new.commission_amount := round(v_gross * v_rate / 100, 2);
  new.seller_payout_amount := v_gross - new.commission_amount;
  return new;
end;
$$;

create trigger trg_order_items_commission
  before insert on public.order_items
  for each row execute function public.compute_order_item_commission();
