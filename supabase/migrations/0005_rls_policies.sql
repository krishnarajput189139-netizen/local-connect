-- =========================================================
-- Local Connect — Migration 0005: Row Level Security
-- =========================================================

-- ---------------------------------------------------------
-- Helper: current user's role, cached per statement
-- ---------------------------------------------------------
create or replace function public.current_role_is(target user_role)
returns boolean language sql stable as $$
  select exists (
    select 1 from public.profiles where id = auth.uid() and role = target
  );
$$;

create or replace function public.is_admin()
returns boolean language sql stable as $$
  select public.current_role_is('admin');
$$;

create or replace function public.owns_artisan(check_artisan_id uuid)
returns boolean language sql stable as $$
  select exists (
    select 1 from public.artisans where id = check_artisan_id and profile_id = auth.uid()
  );
$$;

create or replace function public.owns_business(check_business_id uuid)
returns boolean language sql stable as $$
  select exists (
    select 1 from public.businesses where id = check_business_id and profile_id = auth.uid()
  );
$$;

-- ---------------------------------------------------------
-- Enable RLS everywhere
-- ---------------------------------------------------------
alter table public.profiles enable row level security;
alter table public.addresses enable row level security;
alter table public.categories enable row level security;
alter table public.artisans enable row level security;
alter table public.artisan_gallery enable row level security;
alter table public.businesses enable row level security;
alter table public.listings enable row level security;
alter table public.listing_images enable row level security;
alter table public.listing_variants enable row level security;
alter table public.follows enable row level security;
alter table public.wishlist_items enable row level security;
alter table public.cart_items enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.order_status_history enable row level security;
alter table public.payments enable row level security;
alter table public.reviews enable row level security;
alter table public.conversations enable row level security;
alter table public.messages enable row level security;
alter table public.notifications enable row level security;
alter table public.coupons enable row level security;
alter table public.offers enable row level security;
alter table public.events enable row level security;
alter table public.verification_requests enable row level security;
alter table public.reports enable row level security;
alter table public.site_settings enable row level security;
alter table public.ai_recommendation_events enable row level security;

-- ---------------------------------------------------------
-- PROFILES
-- ---------------------------------------------------------
create policy "profiles_select_public" on public.profiles
  for select using (true);
create policy "profiles_update_self" on public.profiles
  for update using (auth.uid() = id);
create policy "profiles_admin_all" on public.profiles
  for all using (public.is_admin());

-- ---------------------------------------------------------
-- ADDRESSES (private to owner)
-- ---------------------------------------------------------
create policy "addresses_owner_all" on public.addresses
  for all using (auth.uid() = profile_id) with check (auth.uid() = profile_id);
create policy "addresses_admin_read" on public.addresses
  for select using (public.is_admin());

-- ---------------------------------------------------------
-- CATEGORIES (public read, admin write)
-- ---------------------------------------------------------
create policy "categories_select_public" on public.categories
  for select using (true);
create policy "categories_admin_write" on public.categories
  for insert with check (public.is_admin());
create policy "categories_admin_update" on public.categories
  for update using (public.is_admin());
create policy "categories_admin_delete" on public.categories
  for delete using (public.is_admin());

-- ---------------------------------------------------------
-- ARTISANS
-- ---------------------------------------------------------
create policy "artisans_select_public" on public.artisans
  for select using (status = 'verified' or profile_id = auth.uid() or public.is_admin());
create policy "artisans_insert_self" on public.artisans
  for insert with check (profile_id = auth.uid());
create policy "artisans_update_owner_or_admin" on public.artisans
  for update using (profile_id = auth.uid() or public.is_admin());

create policy "artisan_gallery_select_public" on public.artisan_gallery
  for select using (true);
create policy "artisan_gallery_write_owner" on public.artisan_gallery
  for all using (public.owns_artisan(artisan_id)) with check (public.owns_artisan(artisan_id));

-- ---------------------------------------------------------
-- BUSINESSES
-- ---------------------------------------------------------
create policy "businesses_select_public" on public.businesses
  for select using (status = 'verified' or profile_id = auth.uid() or public.is_admin());
create policy "businesses_insert_self" on public.businesses
  for insert with check (profile_id = auth.uid());
create policy "businesses_update_owner_or_admin" on public.businesses
  for update using (profile_id = auth.uid() or public.is_admin());

-- ---------------------------------------------------------
-- LISTINGS
-- ---------------------------------------------------------
create policy "listings_select_active_public" on public.listings
  for select using (
    status = 'active'
    or public.owns_artisan(artisan_id)
    or public.owns_business(business_id)
    or public.is_admin()
  );
create policy "listings_insert_owner" on public.listings
  for insert with check (public.owns_artisan(artisan_id) or public.owns_business(business_id));
create policy "listings_update_owner_or_admin" on public.listings
  for update using (public.owns_artisan(artisan_id) or public.owns_business(business_id) or public.is_admin());
create policy "listings_delete_owner_or_admin" on public.listings
  for delete using (public.owns_artisan(artisan_id) or public.owns_business(business_id) or public.is_admin());

create policy "listing_images_select_public" on public.listing_images
  for select using (true);
create policy "listing_images_write_owner" on public.listing_images
  for all using (
    exists (
      select 1 from public.listings l where l.id = listing_id
      and (public.owns_artisan(l.artisan_id) or public.owns_business(l.business_id))
    )
  );

create policy "listing_variants_select_public" on public.listing_variants
  for select using (true);
create policy "listing_variants_write_owner" on public.listing_variants
  for all using (
    exists (
      select 1 from public.listings l where l.id = listing_id
      and (public.owns_artisan(l.artisan_id) or public.owns_business(l.business_id))
    )
  );

-- ---------------------------------------------------------
-- FOLLOWS / WISHLIST / CART (private to the actor)
-- ---------------------------------------------------------
create policy "follows_select_own_or_target_owner" on public.follows
  for select using (follower_id = auth.uid() or public.owns_artisan(artisan_id) or public.owns_business(business_id));
create policy "follows_write_own" on public.follows
  for all using (follower_id = auth.uid()) with check (follower_id = auth.uid());

create policy "wishlist_owner_all" on public.wishlist_items
  for all using (profile_id = auth.uid()) with check (profile_id = auth.uid());

create policy "cart_owner_all" on public.cart_items
  for all using (profile_id = auth.uid()) with check (profile_id = auth.uid());

-- ---------------------------------------------------------
-- ORDERS
-- ---------------------------------------------------------
create policy "orders_select_customer_or_admin" on public.orders
  for select using (customer_id = auth.uid() or public.is_admin());
create policy "orders_insert_customer" on public.orders
  for insert with check (customer_id = auth.uid());
create policy "orders_update_customer_or_admin" on public.orders
  for update using (customer_id = auth.uid() or public.is_admin());

create policy "order_items_select_relevant" on public.order_items
  for select using (
    public.owns_artisan(artisan_id)
    or public.owns_business(business_id)
    or public.is_admin()
    or exists (select 1 from public.orders o where o.id = order_id and o.customer_id = auth.uid())
  );
create policy "order_items_insert_via_order" on public.order_items
  for insert with check (
    exists (select 1 from public.orders o where o.id = order_id and o.customer_id = auth.uid())
  );
create policy "order_items_update_seller_or_admin" on public.order_items
  for update using (public.owns_artisan(artisan_id) or public.owns_business(business_id) or public.is_admin());

create policy "order_status_history_select_relevant" on public.order_status_history
  for select using (
    exists (
      select 1 from public.order_items oi where oi.id = order_item_id and (
        public.owns_artisan(oi.artisan_id) or public.owns_business(oi.business_id) or public.is_admin()
        or exists (select 1 from public.orders o where o.id = oi.order_id and o.customer_id = auth.uid())
      )
    )
  );

create policy "payments_select_relevant" on public.payments
  for select using (
    public.is_admin() or exists (select 1 from public.orders o where o.id = order_id and o.customer_id = auth.uid())
  );

-- ---------------------------------------------------------
-- REVIEWS
-- ---------------------------------------------------------
create policy "reviews_select_public" on public.reviews
  for select using (true);
create policy "reviews_insert_reviewer" on public.reviews
  for insert with check (reviewer_id = auth.uid());
create policy "reviews_update_reviewer_or_seller_reply" on public.reviews
  for update using (
    reviewer_id = auth.uid() or public.owns_artisan(artisan_id) or public.owns_business(business_id) or public.is_admin()
  );

-- ---------------------------------------------------------
-- MESSAGING
-- ---------------------------------------------------------
create policy "conversations_select_participant" on public.conversations
  for select using (
    customer_id = auth.uid() or public.owns_artisan(artisan_id) or public.owns_business(business_id) or public.is_admin()
  );
create policy "conversations_insert_customer" on public.conversations
  for insert with check (customer_id = auth.uid());

create policy "messages_select_participant" on public.messages
  for select using (
    exists (
      select 1 from public.conversations c where c.id = conversation_id and (
        c.customer_id = auth.uid() or public.owns_artisan(c.artisan_id) or public.owns_business(c.business_id)
      )
    ) or public.is_admin()
  );
create policy "messages_insert_participant" on public.messages
  for insert with check (
    sender_id = auth.uid() and exists (
      select 1 from public.conversations c where c.id = conversation_id and (
        c.customer_id = auth.uid() or public.owns_artisan(c.artisan_id) or public.owns_business(c.business_id)
      )
    )
  );

-- ---------------------------------------------------------
-- NOTIFICATIONS (private to owner)
-- ---------------------------------------------------------
create policy "notifications_owner_select" on public.notifications
  for select using (profile_id = auth.uid());
create policy "notifications_owner_update" on public.notifications
  for update using (profile_id = auth.uid());

-- ---------------------------------------------------------
-- MARKETING: COUPONS / OFFERS / EVENTS
-- ---------------------------------------------------------
create policy "coupons_select_public_active" on public.coupons
  for select using (is_active = true or public.owns_business(business_id) or public.owns_artisan(artisan_id) or public.is_admin());
create policy "coupons_write_owner" on public.coupons
  for all using (public.owns_business(business_id) or public.owns_artisan(artisan_id) or public.is_admin());

create policy "offers_select_public" on public.offers for select using (true);
create policy "offers_write_owner" on public.offers
  for all using (public.owns_business(business_id) or public.owns_artisan(artisan_id) or public.is_admin());

create policy "events_select_public" on public.events for select using (true);
create policy "events_write_owner" on public.events
  for all using (public.owns_business(business_id) or public.owns_artisan(artisan_id) or public.is_admin());

-- ---------------------------------------------------------
-- VERIFICATION REQUESTS
-- ---------------------------------------------------------
create policy "verification_select_owner_or_admin" on public.verification_requests
  for select using (public.owns_artisan(artisan_id) or public.owns_business(business_id) or public.is_admin());
create policy "verification_insert_owner" on public.verification_requests
  for insert with check (public.owns_artisan(artisan_id) or public.owns_business(business_id));
create policy "verification_update_admin" on public.verification_requests
  for update using (public.is_admin());

-- ---------------------------------------------------------
-- REPORTS
-- ---------------------------------------------------------
create policy "reports_insert_reporter" on public.reports
  for insert with check (reporter_id = auth.uid());
create policy "reports_select_reporter_or_admin" on public.reports
  for select using (reporter_id = auth.uid() or public.is_admin());
create policy "reports_update_admin" on public.reports
  for update using (public.is_admin());

-- ---------------------------------------------------------
-- SITE SETTINGS (admin only)
-- ---------------------------------------------------------
create policy "site_settings_admin_all" on public.site_settings
  for all using (public.is_admin());
create policy "site_settings_select_public_flags" on public.site_settings
  for select using (true);

-- ---------------------------------------------------------
-- AI RECOMMENDATION EVENTS
-- ---------------------------------------------------------
create policy "ai_events_insert_self" on public.ai_recommendation_events
  for insert with check (profile_id = auth.uid() or profile_id is null);
create policy "ai_events_select_admin" on public.ai_recommendation_events
  for select using (public.is_admin());
