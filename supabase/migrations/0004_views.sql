-- =========================================================
-- Local Connect — Migration 0004: Views
-- =========================================================

-- Unified seller directory (artisans + businesses) for search/explore
create or replace view public.v_sellers as
select
  a.id, 'artisan'::text as seller_type, a.business_name as name, a.slug,
  a.craft as category_label, a.status, a.rating_avg, a.rating_count,
  a.follower_count, a.city, a.state, a.cover_image_url, a.created_at
from public.artisans a
union all
select
  b.id, 'business'::text as seller_type, b.business_name as name, b.slug,
  c.name as category_label, b.status, b.rating_avg, b.rating_count,
  b.follower_count, b.city, b.state, b.cover_image_url, b.created_at
from public.businesses b
left join public.categories c on c.id = b.category_id;

-- Listings with resolved seller name/slug for the explore/search grid
create or replace view public.v_listing_cards as
select
  l.id, l.kind, l.title, l.slug, l.price, l.compare_at_price, l.currency,
  l.rating_avg, l.rating_count, l.status, l.is_featured, l.stock_quantity,
  l.category_id, l.created_at,
  coalesce(a.business_name, b.business_name) as seller_name,
  coalesce(a.slug, b.slug) as seller_slug,
  case when a.id is not null then 'artisan' else 'business' end as seller_type,
  (select image_url from public.listing_images li where li.listing_id = l.id order by sort_order limit 1) as thumbnail_url
from public.listings l
left join public.artisans a on a.id = l.artisan_id
left join public.businesses b on b.id = l.business_id;

-- Seller-facing order queue (one row per order_item, seller's perspective)
create or replace view public.v_seller_order_items as
select
  oi.id as order_item_id, oi.order_id, o.order_number, o.placed_at,
  oi.title_snapshot, oi.price_snapshot, oi.quantity, oi.status,
  oi.commission_amount, oi.seller_payout_amount,
  oi.artisan_id, oi.business_id,
  p.full_name as customer_name, p.phone as customer_phone,
  o.customer_id
from public.order_items oi
join public.orders o on o.id = oi.order_id
join public.profiles p on p.id = o.customer_id;

-- Artisan dashboard monthly income summary
create or replace view public.v_artisan_monthly_income as
select
  artisan_id,
  date_trunc('month', created_at) as month,
  sum(seller_payout_amount) as payout_total,
  sum(commission_amount) as commission_total,
  count(*) as order_item_count
from public.order_items
where artisan_id is not null and status not in ('cancelled', 'refunded')
group by artisan_id, date_trunc('month', created_at);

-- Business dashboard monthly income summary
create or replace view public.v_business_monthly_income as
select
  business_id,
  date_trunc('month', created_at) as month,
  sum(seller_payout_amount) as payout_total,
  sum(commission_amount) as commission_total,
  count(*) as order_item_count
from public.order_items
where business_id is not null and status not in ('cancelled', 'refunded')
group by business_id, date_trunc('month', created_at);

-- Admin: platform-wide daily GMV
create or replace view public.v_admin_daily_gmv as
select
  date_trunc('day', placed_at) as day,
  count(distinct id) as order_count,
  sum(total_amount) as gmv
from public.orders
where status not in ('cancelled', 'refunded')
group by date_trunc('day', placed_at);

-- Admin: pending verification queue
create or replace view public.v_pending_verifications as
select
  vr.id, vr.doc_type, vr.document_url, vr.submitted_at,
  coalesce(a.business_name, b.business_name) as applicant_name,
  case when a.id is not null then 'artisan' else 'business' end as applicant_type,
  coalesce(a.id, b.id) as applicant_id
from public.verification_requests vr
left join public.artisans a on a.id = vr.artisan_id
left join public.businesses b on b.id = vr.business_id
where vr.status = 'pending'
order by vr.submitted_at asc;

-- Unread notification counts (used for header badges)
create or replace view public.v_unread_notification_counts as
select profile_id, count(*) as unread_count
from public.notifications
where read_at is null
group by profile_id;
