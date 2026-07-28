-- =========================================================
-- Local Connect — Seed Data (development only)
-- Run after all migrations. Assumes auth.users rows already
-- exist for the profile IDs below (create via Supabase Auth
-- first, e.g. through the sign-up flow or `supabase.auth.admin`).
-- =========================================================

-- ---------------------------------------------------------
-- Categories
-- ---------------------------------------------------------
insert into public.categories (id, name, slug, icon, sort_order) values
  ('11111111-0000-0000-0000-000000000001', 'Handloom & Textiles', 'handloom-textiles', 'Shirt', 1),
  ('11111111-0000-0000-0000-000000000002', 'Pottery & Ceramics', 'pottery-ceramics', 'Amphora', 2),
  ('11111111-0000-0000-0000-000000000003', 'Jewellery', 'jewellery', 'Gem', 3),
  ('11111111-0000-0000-0000-000000000004', 'Home & Living', 'home-living', 'Home', 4),
  ('11111111-0000-0000-0000-000000000005', 'Food & Spices', 'food-spices', 'Soup', 5),
  ('11111111-0000-0000-0000-000000000006', 'Wellness & Ayurveda', 'wellness-ayurveda', 'Leaf', 6),
  ('11111111-0000-0000-0000-000000000007', 'Repair Services', 'repair-services', 'Wrench', 7),
  ('11111111-0000-0000-0000-000000000008', 'Tailoring & Fashion', 'tailoring-fashion', 'Ruler', 8)
on conflict (id) do nothing;

-- ---------------------------------------------------------
-- NOTE ON AUTH USERS
-- Supabase requires rows in auth.users before profiles can
-- reference them (FK to auth.users). In a real environment,
-- create these via:
--   supabase.auth.admin.createUser({ email, password, user_metadata })
-- and then substitute the returned UUIDs below. The IDs used
-- here are placeholders illustrating the intended shape.
-- ---------------------------------------------------------

-- Example profile seeds (uncomment and replace UUIDs with real
-- auth.users.id values once test accounts are created):
--
-- insert into public.profiles (id, role, full_name, city, state) values
--   ('<uuid-1>', 'artisan', 'Meera Devi', 'Varanasi', 'Uttar Pradesh'),
--   ('<uuid-2>', 'artisan', 'Arjun Prajapati', 'Jaipur', 'Rajasthan'),
--   ('<uuid-3>', 'business', 'Rina Kapoor', 'Kanpur', 'Uttar Pradesh'),
--   ('<uuid-4>', 'customer', 'Ananya Sharma', 'Delhi', 'Delhi'),
--   ('<uuid-5>', 'admin', 'Platform Admin', 'Bengaluru', 'Karnataka');
--
-- insert into public.artisans (profile_id, business_name, slug, craft, years_experience, status, city, state) values
--   ('<uuid-1>', 'Meera Handlooms', 'meera-handlooms', 'Banarasi Silk Weaving', 22, 'verified', 'Varanasi', 'Uttar Pradesh'),
--   ('<uuid-2>', 'Arjun Pottery Studio', 'arjun-pottery-studio', 'Blue Pottery', 15, 'verified', 'Jaipur', 'Rajasthan');
--
-- insert into public.businesses (profile_id, business_name, slug, category_id, status, city, state) values
--   ('<uuid-3>', 'Spice Route Traders', 'spice-route-kanpur', '11111111-0000-0000-0000-000000000005', 'verified', 'Kanpur', 'Uttar Pradesh');

-- ---------------------------------------------------------
-- Site settings defaults
-- ---------------------------------------------------------
insert into public.site_settings (key, value) values
  ('platform_commission_default', '{"artisan": 8.0, "business": 6.0}'),
  ('maintenance_mode', 'false'),
  ('featured_categories_limit', '12'),
  ('currency', '"INR"'),
  ('support_email', '"support@localconnect.in"')
on conflict (key) do nothing;
