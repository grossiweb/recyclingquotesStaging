import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// ─── OLD CITY SLUG → NEW CITY SLUG ───
const CITY_MAP: Record<string, string> = {
  'atlanta': 'atlanta',
  'austin': 'austin',
  'baltimore': 'baltimore',
  'birmingham': 'birmingham',
  'boston': 'boston',
  'buffalo': 'buffalo',
  'charlotte': 'charlotte',
  'chicago': 'chicago',
  'cincinnati': 'cincinnati',
  'cleveland': 'cleveland',
  'columbus': 'columbus',
  'dallasfort-worth': 'dallas-fort-worth',
  'denver': 'denver',
  'detroit': 'detroit',
  'hartford': 'hartford',
  'houston': 'houston',
  'indianapolis': 'indianapolis',
  'jacksonville': 'jacksonville',
  'kansas-city': 'kansas-city',
  'las-vegas': 'las-vegas',
  'los-angeles': 'los-angeles',
  'louisville': 'louisville',
  'memphis': 'memphis',
  'miamifort-lauterdale': 'miami-fort-lauderdale',
  'milwaukee': 'milwaukee',
  'minneapolisst-paul': 'minneapolis-st-paul',
  'nashville': 'nashville',
  'new-orleans': 'new-orleans',
  'new-york-city': 'new-york-city',
  'oklahoma-city': 'oklahoma-city',
  'orlando': 'orlando',
  'philadelphia': 'philadelphia',
  'phoenix': 'phoenix',
  'pittsburgh': 'pittsburgh',
  'portlandvancouver': 'portland-vancouver',
  'providence': 'providence',
  'raleighcary': 'raleigh-cary',
  'richmond': 'richmond',
  'riversidesan-bernardino': 'riverside-san-bernardino',
  'rochester': 'rochester',
  'sacramento': 'sacramento',
  'salt-lake-city': 'salt-lake-city',
  'san-antonio': 'san-antonio',
  'san-diegocarlsbad': 'san-diego-carlsbad',
  'san-franciscooakland': 'san-francisco-oakland',
  'san-jose': 'san-jose',
  'seattletacoma': 'seattle-tacoma',
  'st-louis': 'st-louis',
  'tampast-petersburg': 'tampa-st-petersburg',
  'tucson': 'tucson',
  'virginia-beach': 'virginia-beach',
  'washington-dc': 'washington-dc',
};

// All old city slugs for pattern matching
const OLD_CITIES = new Set(Object.keys(CITY_MAP));

// ─── OLD MATERIAL SLUG → NEW SERVICE SLUG ───
const MATERIAL_TO_SERVICE: Record<string, string | null> = {
  'electronics': 'electronics-recycling',
  'metal': 'scrap-metal-recycling',
  'paper': 'paper-shredding-recycling',
  'plastic': 'plastic-recycling',
  'cell-phone': 'electronics-recycling',
  'clothingtextile': null,
  'organic': null,
  'chemical': 'hazardous-waste-disposal',
  'automobile': null,
  'pallets': 'pallet-recycling',
  'light-bulbs': 'hazardous-waste-disposal',
  'battery': 'hazardous-waste-disposal',
  'dumpster-rental': 'dumpster-rental',
  'hazardous-waste': 'hazardous-waste-disposal',
  'junk-removal': 'junk-removal',
};

// ─── OLD MATERIAL SLUG → NEW MATERIAL PAGE ───
const MATERIAL_TO_PAGE: Record<string, string | null> = {
  'electronics': 'electronics',
  'metal': 'metals',
  'paper': 'paper',
  'plastic': 'plastics',
  'cell-phone': 'electronics/cell-phones',
  'clothingtextile': 'textiles',
  'organic': 'food-waste',
  'chemical': 'hazardous-materials/chemicals',
  'automobile': null,
  'pallets': 'pallets',
  'light-bulbs': 'hazardous-materials/light-bulbs',
  'battery': 'hazardous-materials/batteries',
  'dumpster-rental': null,
  'hazardous-waste': 'hazardous-materials',
  'junk-removal': null,
};

const OLD_MATERIALS = Object.keys(MATERIAL_TO_SERVICE);

// ─── SERVICE × LOCATION PAGES THAT EXIST ───
const SXL_PAGES: Record<string, Set<string>> = {
  'scrap-metal-recycling': new Set(['chicago','houston','dallas-fort-worth','los-angeles','atlanta','detroit','philadelphia','new-york-city','miami-fort-lauderdale']),
  'electronics-recycling': new Set(['new-york-city','los-angeles','chicago','san-francisco-oakland','seattle-tacoma','austin','boston']),
  'dumpster-rental': new Set(['chicago','atlanta','dallas-fort-worth','houston','phoenix','denver','charlotte','raleigh-cary','orlando','tampa-st-petersburg']),
  'junk-removal': new Set(['chicago','atlanta','los-angeles','dallas-fort-worth','houston','miami-fort-lauderdale','phoenix','charlotte','raleigh-cary']),
  'pallet-recycling': new Set(['chicago','dallas-fort-worth','atlanta','houston','los-angeles','philadelphia','detroit','denver','nashville']),
  'business-recycling-programs': new Set(['new-york-city','los-angeles','chicago','dallas-fort-worth','houston','atlanta','san-francisco-oakland','seattle-tacoma','boston']),
  'it-asset-disposition': new Set(['new-york-city','san-francisco-oakland','chicago','los-angeles','dallas-fort-worth','seattle-tacoma','boston','washington-dc']),
  'data-destruction': new Set(['new-york-city','san-francisco-oakland','chicago','los-angeles','dallas-fort-worth','washington-dc','boston','seattle-tacoma']),
  'hazardous-waste-disposal': new Set(['houston','chicago','los-angeles','dallas-fort-worth','philadelphia','detroit','atlanta','boston','san-francisco-oakland']),
  'paper-shredding-recycling': new Set(['new-york-city','chicago','los-angeles','dallas-fort-worth','atlanta','houston','philadelphia','phoenix','denver']),
  'plastic-recycling': new Set(['los-angeles','chicago','new-york-city','dallas-fort-worth','houston','atlanta','san-francisco-oakland','seattle-tacoma','denver']),
  'shredding-services': new Set(['new-york-city','chicago','los-angeles','dallas-fort-worth','houston','atlanta','washington-dc','philadelphia','boston']),
  'product-destruction': new Set(['chicago','los-angeles','dallas-fort-worth','new-york-city','atlanta','houston','philadelphia','detroit']),
  'waste-audits-consulting': new Set(['new-york-city','chicago','los-angeles','dallas-fort-worth','atlanta','san-francisco-oakland','boston','seattle-tacoma']),
  'take-back-programs': new Set(['new-york-city','los-angeles','chicago','san-francisco-oakland','seattle-tacoma','boston','dallas-fort-worth']),
  'collection-events': new Set(['new-york-city','los-angeles','chicago','dallas-fort-worth','atlanta','houston','san-francisco-oakland','seattle-tacoma']),
};

function getRedirectForCityMaterial(oldCity: string, oldMaterial: string): string {
  const newCity = CITY_MAP[oldCity];
  const serviceSlug = MATERIAL_TO_SERVICE[oldMaterial];

  if (serviceSlug && SXL_PAGES[serviceSlug]?.has(newCity)) {
    return `/${serviceSlug}/${newCity}`;
  }
  if (serviceSlug) {
    return `/services/${serviceSlug}`;
  }
  const materialPage = MATERIAL_TO_PAGE[oldMaterial];
  if (materialPage) {
    return `/materials/${materialPage}`;
  }
  return '/get-a-quote';
}

// Try to parse the path as a city×material URL
function parseCityMaterialUrl(pathname: string): { city: string; material: string } | null {
  // Must end with .html
  if (!pathname.endsWith('.html')) return null;

  const raw = pathname.slice(1); // remove leading /

  // Pattern 2: material-recycling-in-city.html
  // e.g. /electronics-recycling-in-atlanta.html
  const inMatch = raw.match(/^(.+)-recycling-in-(.+)\.html$/);
  if (inMatch) {
    const [, material, city] = inMatch;
    if (OLD_CITIES.has(city) && OLD_MATERIALS.includes(material)) {
      return { city, material };
    }
  }

  // Pattern 1: city-material-recycling.html
  // e.g. /atlanta-electronics-recycling.html
  if (raw.endsWith('-recycling.html')) {
    const base = raw.replace(/\.html$/, '').replace(/-recycling$/, ''); // e.g. "atlanta-electronics"
    for (const mat of OLD_MATERIALS) {
      if (base.endsWith(`-${mat}`)) {
        const city = base.slice(0, -(mat.length + 1));
        if (OLD_CITIES.has(city)) {
          return { city, material: mat };
        }
      }
    }
  }

  return null;
}

export function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  // Only process .html requests (old site URLs)
  if (!pathname.endsWith('.html')) {
    return NextResponse.next();
  }

  const parsed = parseCityMaterialUrl(pathname);
  if (parsed) {
    const destination = getRedirectForCityMaterial(parsed.city, parsed.material);
    const url = request.nextUrl.clone();
    url.pathname = destination;
    url.search = ''; // drop query params
    return NextResponse.redirect(url, 301);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    // Only run middleware on .html paths (old site URLs)
    '/:path*.html',
  ],
};
