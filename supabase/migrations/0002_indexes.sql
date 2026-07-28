-- =========================================================
-- Local Connect — Migration 0002: Indexes
-- =========================================================

-- Profiles
create index idx_profiles_role on public.profiles(role);
create index idx_profiles_city on public.profiles(city);
create index idx_profiles_location on public.profiles using gist(location);
create unique index idx_profiles_username on public.profiles(username) where username is not null;

create index idx_addresses_profile on public.addresses(profile_id);

-- Categories
create index idx_categories_parent on public.categories(parent_id);
create index idx_categories_slug on public.categories(slug);

-- Artisans
create index idx_artisans_profile on public.artisans(profile_id);
create index idx_artisans_status on public.artisans(status);
create index idx_artisans_location on public.artisans using gist(location);
create index idx_artisans_city on public.artisans(city);
create index idx_artisan_gallery_artisan on public.artisan_gallery(artisan_id);

-- Businesses
create index idx_businesses_profile on public.businesses(profile_id);
create index idx_businesses_status on public.businesses(status);
create index idx_businesses_category on public.businesses(category_id);
create index idx_businesses_location on public.businesses using gist(location);
create index idx_businesses_city on public.businesses(city);

-- Listings
create index idx_listings_artisan on public.listings(artisan_id);
create index idx_listings_business on public.listings(business_id);
create index idx_listings_category on public.listings(category_id);
create index idx_listings_status on public.listings(status);
create index idx_listings_kind on public.listings(kind);
create index idx_listings_featured on public.listings(is_featured) where is_featured = true;
create index idx_listings_price on public.listings(price);
create index idx_listings_search on public.listings using gin(search_vector);
create index idx_listings_title_trgm on public.listings using gin(title gin_trgm_ops);

create index idx_listing_images_listing on public.listing_images(listing_id);
create index idx_listing_variants_listing on public.listing_variants(listing_id);

-- Follows / wishlist / cart
create index idx_follows_follower on public.follows(follower_id);
create index idx_follows_artisan on public.follows(artisan_id);
create index idx_follows_business on public.follows(business_id);
create index idx_wishlist_profile on public.wishlist_items(profile_id);
create index idx_cart_profile on public.cart_items(profile_id);

-- Orders
create index idx_orders_customer on public.orders(customer_id);
create index idx_orders_status on public.orders(status);
create index idx_orders_placed_at on public.orders(placed_at desc);
create index idx_order_items_order on public.order_items(order_id);
create index idx_order_items_artisan on public.order_items(artisan_id);
create index idx_order_items_business on public.order_items(business_id);
create index idx_order_items_status on public.order_items(status);
create index idx_order_status_history_item on public.order_status_history(order_item_id);
create index idx_payments_order on public.payments(order_id);

-- Reviews
create index idx_reviews_listing on public.reviews(listing_id);
create index idx_reviews_artisan on public.reviews(artisan_id);
create index idx_reviews_business on public.reviews(business_id);
create index idx_reviews_reviewer on public.reviews(reviewer_id);

-- Messaging
create index idx_conversations_customer on public.conversations(customer_id);
create index idx_conversations_artisan on public.conversations(artisan_id);
create index idx_conversations_business on public.conversations(business_id);
create index idx_messages_conversation on public.messages(conversation_id, created_at);
create index idx_messages_sender on public.messages(sender_id);

-- Notifications
create index idx_notifications_profile on public.notifications(profile_id, created_at desc);
create index idx_notifications_unread on public.notifications(profile_id) where read_at is null;

-- Marketing
create index idx_coupons_business on public.coupons(business_id);
create index idx_coupons_artisan on public.coupons(artisan_id);
create index idx_coupons_code on public.coupons(code);
create index idx_offers_business on public.offers(business_id);
create index idx_offers_artisan on public.offers(artisan_id);
create index idx_events_business on public.events(business_id);
create index idx_events_artisan on public.events(artisan_id);
create index idx_events_starts_at on public.events(starts_at);

-- Verification & reports
create index idx_verification_status on public.verification_requests(status);
create index idx_verification_artisan on public.verification_requests(artisan_id);
create index idx_verification_business on public.verification_requests(business_id);
create index idx_reports_status on public.reports(status);
create index idx_reports_listing on public.reports(listing_id);

-- AI events
create index idx_ai_events_profile on public.ai_recommendation_events(profile_id);
create index idx_ai_events_listing on public.ai_recommendation_events(listing_id);
