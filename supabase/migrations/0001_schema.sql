-- =========================================================
-- Local Connect — Migration 0001: Extensions, Enums, Tables
-- =========================================================

create extension if not exists "uuid-ossp";
create extension if not exists "pgcrypto";
create extension if not exists "pg_trgm";
create extension if not exists "postgis";

-- ---------------------------------------------------------
-- ENUMS
-- ---------------------------------------------------------
create type user_role as enum ('customer', 'artisan', 'business', 'admin');
create type seller_status as enum ('pending', 'verified', 'rejected', 'suspended');
create type listing_status as enum ('draft', 'active', 'out_of_stock', 'archived');
create type order_status as enum (
  'pending_payment', 'confirmed', 'processing', 'shipped',
  'out_for_delivery', 'delivered', 'cancelled', 'refunded', 'returned'
);
create type payment_status as enum ('pending', 'authorized', 'paid', 'failed', 'refunded');
create type payment_provider as enum ('razorpay', 'stripe', 'cod');
create type listing_kind as enum ('product', 'service');
create type verification_doc_type as enum ('gst', 'pan', 'aadhaar', 'shop_license', 'udyam', 'bank_proof');
create type notification_kind as enum (
  'order_update', 'message', 'follow', 'review', 'system',
  'verification', 'promotion', 'low_stock'
);
create type report_status as enum ('open', 'reviewing', 'resolved', 'dismissed');
create type coupon_type as enum ('flat', 'percentage');

-- ---------------------------------------------------------
-- PROFILES (extends auth.users)
-- ---------------------------------------------------------
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  role user_role not null default 'customer',
  full_name text not null,
  username text unique,
  avatar_url text,
  phone text,
  phone_verified boolean not null default false,
  email_verified boolean not null default false,
  bio text,
  city text,
  state text,
  country text default 'India',
  location geography(point, 4326),
  is_active boolean not null default true,
  last_seen_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
comment on table public.profiles is 'One row per auth.users, holds shared identity + role data.';

create table public.addresses (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid not null references public.profiles(id) on delete cascade,
  label text not null default 'Home',
  recipient_name text not null,
  phone text not null,
  line1 text not null,
  line2 text,
  city text not null,
  state text not null,
  postal_code text not null,
  country text not null default 'India',
  location geography(point, 4326),
  is_default boolean not null default false,
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------
-- CATEGORIES (self-referencing for subcategories)
-- ---------------------------------------------------------
create table public.categories (
  id uuid primary key default gen_random_uuid(),
  parent_id uuid references public.categories(id) on delete set null,
  name text not null,
  slug text not null unique,
  description text,
  icon text,
  image_url text,
  is_active boolean not null default true,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------
-- ARTISANS
-- ---------------------------------------------------------
create table public.artisans (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid not null unique references public.profiles(id) on delete cascade,
  business_name text not null,
  slug text not null unique,
  craft text not null,
  story text,
  years_experience int default 0,
  cover_image_url text,
  status seller_status not null default 'pending',
  gst_number text,
  pan_number text,
  bank_account_name text,
  bank_account_number text,
  bank_ifsc text,
  commission_rate numeric(5,2) not null default 8.00,
  rating_avg numeric(3,2) not null default 0,
  rating_count int not null default 0,
  follower_count int not null default 0,
  total_sales numeric(12,2) not null default 0,
  location geography(point, 4326),
  city text,
  state text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.artisan_gallery (
  id uuid primary key default gen_random_uuid(),
  artisan_id uuid not null references public.artisans(id) on delete cascade,
  image_url text not null,
  caption text,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------
-- BUSINESSES
-- ---------------------------------------------------------
create table public.businesses (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid not null unique references public.profiles(id) on delete cascade,
  business_name text not null,
  slug text not null unique,
  category_id uuid references public.categories(id) on delete set null,
  description text,
  cover_image_url text,
  logo_url text,
  status seller_status not null default 'pending',
  gst_number text,
  pan_number text,
  bank_account_name text,
  bank_account_number text,
  bank_ifsc text,
  commission_rate numeric(5,2) not null default 6.00,
  rating_avg numeric(3,2) not null default 0,
  rating_count int not null default 0,
  follower_count int not null default 0,
  total_sales numeric(12,2) not null default 0,
  location geography(point, 4326),
  address text,
  city text,
  state text,
  postal_code text,
  opening_hours jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ---------------------------------------------------------
-- LISTINGS: PRODUCTS + SERVICES (share common attributes)
-- ---------------------------------------------------------
create table public.listings (
  id uuid primary key default gen_random_uuid(),
  kind listing_kind not null,
  artisan_id uuid references public.artisans(id) on delete cascade,
  business_id uuid references public.businesses(id) on delete cascade,
  category_id uuid references public.categories(id) on delete set null,
  title text not null,
  slug text not null unique,
  description text,
  price numeric(10,2) not null,
  compare_at_price numeric(10,2),
  currency text not null default 'INR',
  sku text,
  stock_quantity int default 0,
  duration_minutes int,
  status listing_status not null default 'draft',
  is_featured boolean not null default false,
  is_customizable boolean not null default false,
  rating_avg numeric(3,2) not null default 0,
  rating_count int not null default 0,
  view_count int not null default 0,
  order_count int not null default 0,
  search_vector tsvector,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint listing_owner_check check (
    (artisan_id is not null and business_id is null) or
    (artisan_id is null and business_id is not null)
  )
);

create table public.listing_images (
  id uuid primary key default gen_random_uuid(),
  listing_id uuid not null references public.listings(id) on delete cascade,
  image_url text not null,
  alt_text text,
  sort_order int not null default 0
);

create table public.listing_variants (
  id uuid primary key default gen_random_uuid(),
  listing_id uuid not null references public.listings(id) on delete cascade,
  name text not null,
  price_delta numeric(10,2) not null default 0,
  stock_quantity int default 0,
  sku text
);

-- ---------------------------------------------------------
-- FOLLOWS / WISHLIST
-- ---------------------------------------------------------
create table public.follows (
  id uuid primary key default gen_random_uuid(),
  follower_id uuid not null references public.profiles(id) on delete cascade,
  artisan_id uuid references public.artisans(id) on delete cascade,
  business_id uuid references public.businesses(id) on delete cascade,
  created_at timestamptz not null default now(),
  constraint follow_target_check check (
    (artisan_id is not null and business_id is null) or
    (artisan_id is null and business_id is not null)
  ),
  unique (follower_id, artisan_id, business_id)
);

create table public.wishlist_items (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid not null references public.profiles(id) on delete cascade,
  listing_id uuid not null references public.listings(id) on delete cascade,
  created_at timestamptz not null default now(),
  unique (profile_id, listing_id)
);

-- ---------------------------------------------------------
-- CART
-- ---------------------------------------------------------
create table public.cart_items (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid not null references public.profiles(id) on delete cascade,
  listing_id uuid not null references public.listings(id) on delete cascade,
  variant_id uuid references public.listing_variants(id) on delete set null,
  quantity int not null default 1 check (quantity > 0),
  created_at timestamptz not null default now(),
  unique (profile_id, listing_id, variant_id)
);

-- ---------------------------------------------------------
-- ORDERS
-- ---------------------------------------------------------
create table public.orders (
  id uuid primary key default gen_random_uuid(),
  order_number text not null unique,
  customer_id uuid not null references public.profiles(id) on delete restrict,
  address_id uuid references public.addresses(id) on delete set null,
  status order_status not null default 'pending_payment',
  subtotal numeric(12,2) not null default 0,
  discount_amount numeric(12,2) not null default 0,
  shipping_amount numeric(12,2) not null default 0,
  tax_amount numeric(12,2) not null default 0,
  total_amount numeric(12,2) not null default 0,
  coupon_id uuid,
  notes text,
  placed_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  listing_id uuid not null references public.listings(id) on delete restrict,
  artisan_id uuid references public.artisans(id) on delete set null,
  business_id uuid references public.businesses(id) on delete set null,
  variant_id uuid references public.listing_variants(id) on delete set null,
  title_snapshot text not null,
  price_snapshot numeric(10,2) not null,
  quantity int not null default 1,
  status order_status not null default 'pending_payment',
  scheduled_at timestamptz,
  commission_amount numeric(10,2) not null default 0,
  seller_payout_amount numeric(10,2) not null default 0,
  created_at timestamptz not null default now()
);

create table public.order_status_history (
  id uuid primary key default gen_random_uuid(),
  order_item_id uuid not null references public.order_items(id) on delete cascade,
  status order_status not null,
  note text,
  created_at timestamptz not null default now()
);

create table public.payments (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  provider payment_provider not null,
  provider_payment_id text,
  provider_order_id text,
  status payment_status not null default 'pending',
  amount numeric(12,2) not null,
  currency text not null default 'INR',
  raw_response jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ---------------------------------------------------------
-- REVIEWS
-- ---------------------------------------------------------
create table public.reviews (
  id uuid primary key default gen_random_uuid(),
  order_item_id uuid references public.order_items(id) on delete set null,
  reviewer_id uuid not null references public.profiles(id) on delete cascade,
  listing_id uuid references public.listings(id) on delete cascade,
  artisan_id uuid references public.artisans(id) on delete cascade,
  business_id uuid references public.businesses(id) on delete cascade,
  rating int not null check (rating between 1 and 5),
  title text,
  comment text,
  seller_reply text,
  seller_replied_at timestamptz,
  is_verified_purchase boolean not null default false,
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------
-- MESSAGING
-- ---------------------------------------------------------
create table public.conversations (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid not null references public.profiles(id) on delete cascade,
  artisan_id uuid references public.artisans(id) on delete cascade,
  business_id uuid references public.businesses(id) on delete cascade,
  last_message_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  unique (customer_id, artisan_id, business_id)
);

create table public.messages (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid not null references public.conversations(id) on delete cascade,
  sender_id uuid not null references public.profiles(id) on delete cascade,
  content text not null,
  attachment_url text,
  read_at timestamptz,
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------
-- NOTIFICATIONS
-- ---------------------------------------------------------
create table public.notifications (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid not null references public.profiles(id) on delete cascade,
  kind notification_kind not null,
  title text not null,
  body text,
  link text,
  read_at timestamptz,
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------
-- COUPONS / OFFERS / EVENTS (business-side marketing)
-- ---------------------------------------------------------
create table public.coupons (
  id uuid primary key default gen_random_uuid(),
  business_id uuid references public.businesses(id) on delete cascade,
  artisan_id uuid references public.artisans(id) on delete cascade,
  code text not null unique,
  type coupon_type not null default 'percentage',
  value numeric(10,2) not null,
  min_order_amount numeric(10,2) default 0,
  max_discount_amount numeric(10,2),
  usage_limit int,
  usage_count int not null default 0,
  starts_at timestamptz not null default now(),
  expires_at timestamptz,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.orders
  add constraint orders_coupon_fk foreign key (coupon_id) references public.coupons(id) on delete set null;

create table public.offers (
  id uuid primary key default gen_random_uuid(),
  business_id uuid references public.businesses(id) on delete cascade,
  artisan_id uuid references public.artisans(id) on delete cascade,
  title text not null,
  description text,
  discount_percentage numeric(5,2),
  banner_image_url text,
  starts_at timestamptz not null default now(),
  expires_at timestamptz,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table public.events (
  id uuid primary key default gen_random_uuid(),
  business_id uuid references public.businesses(id) on delete cascade,
  artisan_id uuid references public.artisans(id) on delete cascade,
  title text not null,
  description text,
  banner_image_url text,
  starts_at timestamptz not null,
  ends_at timestamptz,
  location text,
  is_online boolean not null default false,
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------
-- VERIFICATION REQUESTS (admin workflow)
-- ---------------------------------------------------------
create table public.verification_requests (
  id uuid primary key default gen_random_uuid(),
  artisan_id uuid references public.artisans(id) on delete cascade,
  business_id uuid references public.businesses(id) on delete cascade,
  doc_type verification_doc_type not null,
  document_url text not null,
  status seller_status not null default 'pending',
  reviewed_by uuid references public.profiles(id) on delete set null,
  reviewer_notes text,
  submitted_at timestamptz not null default now(),
  reviewed_at timestamptz,
  constraint verification_target_check check (
    (artisan_id is not null and business_id is null) or
    (artisan_id is null and business_id is not null)
  )
);

-- ---------------------------------------------------------
-- REPORTS (trust & safety)
-- ---------------------------------------------------------
create table public.reports (
  id uuid primary key default gen_random_uuid(),
  reporter_id uuid not null references public.profiles(id) on delete cascade,
  listing_id uuid references public.listings(id) on delete cascade,
  reported_profile_id uuid references public.profiles(id) on delete cascade,
  reason text not null,
  details text,
  status report_status not null default 'open',
  resolved_by uuid references public.profiles(id) on delete set null,
  resolved_at timestamptz,
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------
-- ADMIN SETTINGS (key-value site config)
-- ---------------------------------------------------------
create table public.site_settings (
  key text primary key,
  value jsonb not null,
  updated_by uuid references public.profiles(id) on delete set null,
  updated_at timestamptz not null default now()
);

-- ---------------------------------------------------------
-- AI RECOMMENDATION LOG (for future model training/analysis)
-- ---------------------------------------------------------
create table public.ai_recommendation_events (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid references public.profiles(id) on delete set null,
  listing_id uuid references public.listings(id) on delete cascade,
  surface text not null,
  clicked boolean not null default false,
  created_at timestamptz not null default now()
);
