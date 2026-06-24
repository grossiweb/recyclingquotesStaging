/** @type {import('next').NextConfig} */
const nextConfig = {
  trailingSlash: false,
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'recycling-quote.vercel.app' },
    ],
  },
  async redirects() {
    const redirects = [];

    // ══════════════════════════════════════════════
    // 1. HOMEPAGE & CORE PAGES
    // ══════════════════════════════════════════════
    redirects.push(
      { source: '/index.php', destination: '/', permanent: true },
      { source: '/index.php/About-Us', destination: '/about', permanent: true },
      { source: '/index.php/About-Us/', destination: '/about', permanent: true },
      { source: '/about-us', destination: '/about', permanent: true },
      { source: '/index.php/contact.html', destination: '/contact', permanent: true },
    );

    // ══════════════════════════════════════════════
    // 2. ABOUT / RESOURCE PAGES
    // ══════════════════════════════════════════════
    redirects.push(
      { source: '/index.php/recycling-news.html', destination: '/resources/news', permanent: true },
      { source: '/index.php/recycling-videos.html', destination: '/resources/videos', permanent: true },
      { source: '/index.php/recycling-tips.html', destination: '/resources/blog', permanent: true },
      { source: '/index.php/recycling-statistics.html', destination: '/resources/statistics', permanent: true },
      { source: '/index.php/Recycling-Articles', destination: '/resources/blog', permanent: true },
      { source: '/index.php/Recycling-Articles/', destination: '/resources/blog', permanent: true },
    );

    // Individual articles → blog hub
    for (const slug of [
      'understanding-plastic-recycling',
      'recycling-metals-101',
      'a-history-of-recycling',
      'good-recycling-habits',
      'household-items-that-require-special-disposal',
      'green-cleaners-vs-regular-cleaners',
      'which-electronics-to-recycle',
      'make-a-difference-with-cell-phone-recycling',
      'everyday-recycling',
    ]) {
      redirects.push({
        source: `/index.php/Recycling-Articles/${slug}.html`,
        destination: '/resources/blog',
        permanent: true,
      });
    }
    redirects.push(
      { source: '/index.php/25-pallet-articles-worth-reading.html', destination: '/resources/blog', permanent: true },
    );

    // ══════════════════════════════════════════════
    // 3. SERVICES HUB PAGES
    // ══════════════════════════════════════════════
    redirects.push(
      { source: '/index.php/what-we-recycle.html', destination: '/services', permanent: true },
      { source: '/index.php/schedule-a-pick-up.html', destination: '/get-a-quote', permanent: true },
      { source: '/index.php/industries-serviced.html', destination: '/industries', permanent: true },
    );

    // ══════════════════════════════════════════════
    // 4. MATERIAL INFO PAGES
    // ══════════════════════════════════════════════
    redirects.push(
      { source: '/index.php/electronics-recycling.html', destination: '/materials/electronics', permanent: true },
      { source: '/index.php/metal-recycling.html', destination: '/materials/metals', permanent: true },
      { source: '/index.php/paper-recycling.html', destination: '/materials/paper', permanent: true },
      { source: '/index.php/plastic-recycling.html', destination: '/materials/plastics', permanent: true },
      { source: '/index.php/cell-phone-recycling.html', destination: '/materials/electronics/cell-phones', permanent: true },
      { source: '/index.php/textile-a-fabric-recycling.html', destination: '/materials/textiles', permanent: true },
      { source: '/index.php/organics-recycling.html', destination: '/materials/food-waste', permanent: true },
      { source: '/index.php/chemical-recycling.html', destination: '/materials/hazardous-materials/chemicals', permanent: true },
      { source: '/index.php/vehicle-recycling.html', destination: '/materials', permanent: true },
      { source: '/index.php/list-of-acceptable-items-for-junk-removal.html', destination: '/services/junk-removal', permanent: true },
      { source: '/index.php/recycling-pallets.html', destination: '/materials/pallets', permanent: true },
      { source: '/index.php/recycling-light-bulbs.html', destination: '/materials/hazardous-materials/light-bulbs', permanent: true },
      { source: '/index.php/recycling-batteries.html', destination: '/materials/hazardous-materials/batteries', permanent: true },
      { source: '/index.php/renting-dumpsters.html', destination: '/services/dumpster-rental', permanent: true },
      { source: '/index.php/recycling-hazardous-materials.html', destination: '/materials/hazardous-materials', permanent: true },
    );

    // ══════════════════════════════════════════════
    // 5. SCHEDULE PICKUP PAGES → /get-a-quote
    // ══════════════════════════════════════════════
    for (const page of [
      'schedule-electronics-recycling',
      'schedule-metal-recycling',
      'schedule-paper-recycling',
      'schedule-plastic-recycling',
      'schedule-cell-phone-recycling',
      'schedule-clothingtextile-recycling',
      'schedule-organic-recycling',
      'schedule-chemical-recycling',
      'schedule-automobile-recycling',
      'schedule-battery-recycling',
      'schedule-pallets-recycling',
      'schedule-junk-removal',
      'schedule-light-bulbs-recycling',
      'schedule-hazardous-waste-recycling',
      'schedule-dumpster-rental',
    ]) {
      redirects.push({
        source: `/index.php/${page}.html`,
        destination: '/get-a-quote',
        permanent: true,
      });
    }

    // ══════════════════════════════════════════════
    // 6. INDUSTRY PAGES
    // ══════════════════════════════════════════════
    redirects.push(
      { source: '/index.php/automotive-industry.html', destination: '/industries/automotive', permanent: true },
      { source: '/index.php/banking-a-finance-industry.html', destination: '/industries/banking-finance', permanent: true },
      { source: '/index.php/construction-industry.html', destination: '/industries/construction', permanent: true },
      { source: '/index.php/education-industry.html', destination: '/industries/education', permanent: true },
      { source: '/index.php/food-services-industry.html', destination: '/industries/food-services', permanent: true },
      { source: '/index.php/government.html', destination: '/industries/government', permanent: true },
      { source: '/index.php/healthcare-industry.html', destination: '/industries/healthcare', permanent: true },
      { source: '/index.php/hospitality-industry.html', destination: '/industries/hospitality', permanent: true },
      { source: '/index.php/manufacturing-industry.html', destination: '/industries/manufacturing', permanent: true },
      { source: '/index.php/property-management.html', destination: '/industries/real-estate', permanent: true },
      { source: '/index.php/retail-industry.html', destination: '/industries/retail', permanent: true },
    );

    // ══════════════════════════════════════════════
    // 7. SPECIAL SERVICE PAGES
    // ══════════════════════════════════════════════
    redirects.push(
      { source: '/index.php/consumer-take-back-programs.html', destination: '/services/take-back-programs', permanent: true },
      { source: '/index.php/collection-events.html', destination: '/services/collection-events', permanent: true },
    );

    // ══════════════════════════════════════════════
    // 8. CATCH-ALL for remaining index.php paths
    // ══════════════════════════════════════════════
    redirects.push({
      source: '/index.php/:path*',
      destination: '/',
      permanent: true,
    });

    // NOTE: City × Material redirects (1500+) are handled in middleware.ts
    // to stay under Vercel's route limit.

    return redirects;
  },
};

module.exports = nextConfig;
