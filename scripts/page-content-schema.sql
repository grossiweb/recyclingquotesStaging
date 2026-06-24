-- ════════════════════════════════════════════════════════════════
-- Editable page content (CMS for static pages)
-- Run this ONCE in the Supabase SQL Editor:
--   Supabase Dashboard → SQL Editor → New query → paste → Run
--
-- Powers the admin "Content" tab. Each row is one editable text field.
-- The site reads these via lib/queries.ts -> getPageContent() and falls
-- back to hardcoded defaults if a row is missing, so the site keeps
-- working even before this table is seeded.
-- ════════════════════════════════════════════════════════════════

create table if not exists page_content (
  key        text primary key,
  value      text,
  updated_at timestamptz default now()
);

-- Match the permissive access the rest of the admin relies on
-- (the admin panel reads/writes with the public anon key).
alter table page_content enable row level security;

drop policy if exists "page_content_all" on page_content;
create policy "page_content_all" on page_content
  for all using (true) with check (true);

-- ─── Default content (safe to re-run; existing rows are kept) ───
insert into page_content (key, value) values
  ('home_cta_title',     'Ready to Start Recycling Smarter?'),
  ('home_cta_subtitle',  'Get a free quote in minutes. Our team will provide you with the best recycling solutions for your business.'),
  ('footer_tagline',     'Get quick, dependable recycling solutions for end-of-life products, materials, and business waste — with guidance you can trust.'),
  ('about_mission_p1',   'We believe every business — regardless of size, industry, or location — should have access to certified, transparent, and affordable recycling services. Our mission is to eliminate the complexity of commercial recycling by connecting businesses with a nationwide network of vetted, certified processors who handle everything from pickup to compliance documentation.'),
  ('about_mission_p2',   'We measure our success not in revenue, but in tons diverted from landfills, compliance certificates issued, and the sustainability goals we help our clients achieve. Since 2005, that has meant over 500,000 tons diverted, a 92% material recovery rate, and a zero-landfill commitment across our certified network.'),
  ('ourstory_mission_p1','We started Recycling Quotes because we saw a disconnect: businesses wanted to recycle responsibly, but navigating the fragmented world of recycling vendors, certifications, and regulations was overwhelming. A manufacturer in Dallas shouldn''t need a sustainability degree to recycle their scrap metal properly.'),
  ('ourstory_mission_p2','Our mission has remained the same since 2005: eliminate the complexity of commercial recycling by connecting businesses with a vetted, certified network of processors who handle everything from pickup to compliance documentation. One call, one contract, complete accountability.'),
  ('ourstory_mission_p3','We measure success not in revenue, but in tons diverted from landfills, compliance certificates issued, and the sustainability goals we help our clients achieve.'),
  ('whychoose_hero_desc','We''re not the only recycling company. But we are the only one with a nationwide certified network, 17 services under one contract, and documentation that satisfies every compliance framework you face.'),
  ('founder_enabled',    'true'),
  ('founder_heading',    'Why I Started Recycling Quotes'),
  ('founder_name',       'Daniel Pineda'),
  ('founder_role',       'Founder'),
  ('founder_image',      'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=640&h=760&fit=crop'),
  ('founder_body',       'Twenty years ago, I watched good businesses get turned away or overcharged simply because recycling was made far more complicated than it needed to be. I knew there had to be a better way — one built on honesty, real certifications, and treating every customer like a neighbor.

So in 2005 I started Recycling Quotes with a simple promise: make responsible recycling easy, transparent, and accessible to any business, no matter its size. Two decades later, that promise still drives everything we do.

This is still personal to me. When you call us, you''re not just another account — you''re part of the reason I started this in the first place.')
on conflict (key) do nothing;
