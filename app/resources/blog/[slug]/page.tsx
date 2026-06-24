import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { JsonLd, webPageSchema } from '@/lib/schema';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import { CTABlock, ScrollReveal } from '@/components/ui';

// Blog post data — will move to Supabase later
const BLOG_POSTS: Record<string, {
  slug: string; title: string; tag: string; date: string;
  description: string; image: string; readTime: string;
  content: { type: 'p' | 'h2' | 'h3' | 'ul'; text: string | string[] }[];
  related: string[];
}> = {
  'ewaste-compliance-guide-2026': {
    slug: 'ewaste-compliance-guide-2026',
    title: 'The Complete Guide to E-Waste Compliance in 2026',
    tag: 'Compliance',
    date: 'March 2026',
    description: 'Everything you need to know about federal and state e-waste regulations for your business. RCRA requirements, state-specific rules, and how to avoid penalties.',
    image: 'https://images.unsplash.com/photo-1550581190-9c1c48d21d6c?w=1200&h=600&fit=crop',
    readTime: '8 min read',
    content: [
      { type: 'p', text: 'Electronic waste regulations are tightening across the United States. In 2026, businesses face stricter reporting requirements, higher penalties for non-compliance, and expanded definitions of what constitutes regulated e-waste. This guide covers everything you need to know to stay compliant.' },
      { type: 'h2', text: 'Federal E-Waste Regulations' },
      { type: 'p', text: 'The Resource Conservation and Recovery Act (RCRA) remains the primary federal framework governing e-waste disposal. Under RCRA, businesses that generate hazardous electronic waste must follow cradle-to-grave tracking requirements — from the point of generation through transportation, treatment, and final disposal.' },
      { type: 'p', text: 'The EPA can impose fines of up to $70,117 per day per violation for RCRA non-compliance. Common violations include improper storage of CRT monitors, failure to characterize waste streams, and shipping e-waste without proper manifests.' },
      { type: 'h2', text: 'State-Specific Requirements' },
      { type: 'p', text: 'Twenty-five states plus the District of Columbia have enacted e-waste recycling laws that go beyond federal requirements. California, New York, and Illinois have the most comprehensive programs, requiring manufacturers to fund collection programs and businesses to use certified recyclers.' },
      { type: 'ul', text: ['California: SB 20/50 requires a recycling fee on covered electronic devices and mandates certified processing', 'New York: Electronic Equipment Recycling and Reuse Act requires manufacturers to provide free collection', 'Illinois: Electronic Products Recycling and Reuse Act covers a broad range of electronic devices'] },
      { type: 'h2', text: 'How to Stay Compliant' },
      { type: 'p', text: 'The simplest path to compliance is working with a certified recycler that holds R2 or e-Stewards certification. These certifications ensure your e-waste is processed according to the highest environmental and data security standards, and the recycler provides all necessary documentation.' },
      { type: 'ul', text: ['Conduct an annual e-waste audit to identify all electronic devices in your organization', 'Use only R2 or e-Stewards certified recyclers for all electronics disposal', 'Maintain chain-of-custody documentation for every shipment', 'Ensure data destruction certificates are provided for all data-bearing devices', 'Review state-specific requirements for your operating locations'] },
    ],
    related: ['esg-reporting-recycling', 'reduce-waste-disposal-costs'],
  },
  'esg-reporting-recycling': {
    slug: 'esg-reporting-recycling',
    title: 'How Recycling Programs Support ESG Goals',
    tag: 'ESG',
    date: 'February 2026',
    description: 'Learn how to document and report your recycling impact for ESG disclosures and stakeholder reporting. Covers GRI, SASB, CDP, and SEC frameworks.',
    image: 'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=1200&h=600&fit=crop',
    readTime: '6 min read',
    content: [
      { type: 'p', text: 'Environmental, Social, and Governance (ESG) reporting is no longer optional for most mid-to-large businesses. Investors, customers, and regulators increasingly demand documented evidence of environmental stewardship — and your recycling program is one of the most tangible metrics you can report.' },
      { type: 'h2', text: 'Which Frameworks Apply to You?' },
      { type: 'p', text: 'The four major ESG reporting frameworks each have specific metrics related to waste and recycling. Understanding which frameworks your stakeholders reference helps you collect the right data from your recycling program.' },
      { type: 'ul', text: ['GRI 306 (Waste): Requires disclosure of total waste generated, waste diverted from disposal, and waste directed to disposal — broken down by recovery method', 'SASB: Industry-specific metrics for waste management, including recycling rates and hazardous waste handling', 'CDP: Climate-focused reporting that includes Scope 3 emissions from waste disposal and recycling', 'SEC Climate Rules: Emerging requirements for climate-related disclosures including material waste impacts'] },
      { type: 'h2', text: 'What Data to Collect' },
      { type: 'p', text: 'Your recycling vendor should provide monthly or quarterly reports that include: total weight processed by material type, diversion rate (percentage diverted from landfill), processing method for each material stream, certificates of recycling or destruction, and carbon offset calculations.' },
      { type: 'h2', text: 'Building Your Recycling-ESG Pipeline' },
      { type: 'p', text: 'The most effective approach is working with a single recycling vendor that handles all material streams and provides consolidated reporting. This eliminates the data fragmentation that occurs when you use multiple vendors for different waste types.' },
    ],
    related: ['ewaste-compliance-guide-2026', 'reduce-waste-disposal-costs'],
  },
  'reduce-waste-disposal-costs': {
    slug: 'reduce-waste-disposal-costs',
    title: '5 Ways to Reduce Waste Disposal Costs This Year',
    tag: 'Cost Savings',
    date: 'January 2026',
    description: 'Practical strategies to lower your recycling and waste management spend without sacrificing compliance.',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1200&h=600&fit=crop',
    readTime: '5 min read',
    content: [
      { type: 'p', text: 'Waste disposal costs are rising 5-7% annually for most businesses. Landfill tipping fees, hauling charges, and regulatory compliance costs add up fast. But most businesses are overpaying because they haven\'t optimized their waste stream. Here are five proven strategies to reduce your waste disposal costs this year.' },
      { type: 'h2', text: '1. Conduct a Waste Audit' },
      { type: 'p', text: 'You can\'t optimize what you haven\'t measured. A waste audit identifies exactly what\'s in your waste stream, how much of it is recyclable, and where contamination is occurring. Most businesses discover that 30-50% of their landfill waste is actually recyclable — meaning they\'re paying landfill rates for materials that could be diverted for free or at revenue.' },
      { type: 'h2', text: '2. Right-Size Your Containers' },
      { type: 'p', text: 'Oversized dumpsters and too-frequent pickups are the most common source of waste management overspend. After a waste audit, right-size your containers to match actual volumes and adjust pickup frequency based on fill rates.' },
      { type: 'h2', text: '3. Separate High-Value Recyclables' },
      { type: 'p', text: 'Metals, clean cardboard, and certain plastics have commodity value. By separating these from your general waste stream, you can often get free pickup or even revenue sharing from your recycler — while simultaneously reducing the volume (and cost) of your landfill waste.' },
      { type: 'h2', text: '4. Negotiate Vendor Contracts' },
      { type: 'p', text: 'Most waste hauling contracts auto-renew with annual price increases. Competitive bidding every 2-3 years typically yields 15-25% savings. Better yet, consolidate all waste and recycling under one vendor for volume leverage.' },
      { type: 'h2', text: '5. Implement Source Reduction' },
      { type: 'p', text: 'The cheapest waste is the waste you never generate. Work with procurement to reduce packaging, switch to reusable containers, and eliminate single-use items where possible. Source reduction has the highest ROI of any waste management strategy.' },
    ],
    related: ['ewaste-compliance-guide-2026', 'esg-reporting-recycling'],
  },
};

const ALL_SLUGS = Object.keys(BLOG_POSTS);

export async function generateStaticParams() {
  return ALL_SLUGS.map(slug => ({ slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const post = BLOG_POSTS[params.slug];
  if (!post) return { title: 'Post Not Found' };
  return {
    title: `${post.title} | Recycling Quotes`,
    description: post.description,
  };
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = BLOG_POSTS[params.slug];
  if (!post) notFound();

  const relatedPosts = post.related.map(slug => BLOG_POSTS[slug]).filter(Boolean);

  return (
    <>
      <JsonLd data={webPageSchema({ path: `/resources/blog/${post.slug}`, name: post.title, description: post.description })} />
      <Breadcrumbs items={[{ name: 'Resources', href: '/resources' }, { name: 'Blog', href: '/resources/blog' }, { name: post.title, href: `/resources/blog/${post.slug}` }]} />

      {/* Hero */}
      <section className="pt-8 pb-12 bg-white">
        <div className="container-rq max-w-3xl">
          <ScrollReveal>
            <div className="flex items-center gap-3 mb-5">
              <span className="inline-block px-3 py-[3px] bg-primary-light text-primary text-[11px] font-bold rounded-full">{post.tag}</span>
              <span className="text-gray-400 text-[13px]">{post.date}</span>
              <span className="text-gray-300">·</span>
              <span className="text-gray-400 text-[13px]">{post.readTime}</span>
            </div>
            <h1 className="font-extrabold text-gray-800 leading-[1.15] mb-5" style={{ fontSize: 'clamp(1.75rem, 4vw, 2.5rem)', letterSpacing: '-0.03em' }}>
              {post.title}
            </h1>
            <p className="text-gray-500 text-[17px] leading-relaxed">{post.description}</p>
          </ScrollReveal>
        </div>
      </section>

      {/* Featured image */}
      <div className="container-rq max-w-4xl mb-12">
        <div className="rounded-[20px] overflow-hidden">
          <Image src={post.image} alt={post.title} width={1200} height={600} className="w-full h-auto" />
        </div>
      </div>

      {/* Content */}
      <section className="pb-20 bg-white">
        <div className="container-rq max-w-3xl">
          <div className="prose-rq">
            {post.content.map((block, i) => {
              if (block.type === 'p') return <p key={i} className="text-gray-600 text-[15px] leading-[1.8] mb-5">{block.text as string}</p>;
              if (block.type === 'h2') return <h2 key={i} className="font-extrabold text-gray-800 text-xl mt-10 mb-4" style={{ letterSpacing: '-0.02em' }}>{block.text as string}</h2>;
              if (block.type === 'h3') return <h3 key={i} className="font-bold text-gray-800 text-lg mt-8 mb-3">{block.text as string}</h3>;
              if (block.type === 'ul') return (
                <ul key={i} className="space-y-2 mb-6 ml-1">
                  {(block.text as string[]).map((item, j) => (
                    <li key={j} className="flex items-start gap-2.5 text-gray-600 text-[15px] leading-[1.7]">
                      <span className="material-symbols-outlined text-primary text-[16px] mt-1 shrink-0">check_circle</span>
                      {item}
                    </li>
                  ))}
                </ul>
              );
              return null;
            })}
          </div>

          {/* Related posts */}
          {relatedPosts.length > 0 && (
            <div className="mt-16 pt-10 border-t border-gray-100">
              <h2 className="font-extrabold text-gray-800 text-lg mb-6" style={{ letterSpacing: '-0.02em' }}>Related Articles</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {relatedPosts.map(rp => (
                  <Link key={rp.slug} href={`/resources/blog/${rp.slug}`} className="flex gap-4 p-4 rounded-[16px] border border-gray-100 hover:border-gray-200 hover:shadow-sm transition-all group">
                    <Image src={rp.image} alt={rp.title} width={120} height={80} className="w-[120px] h-[80px] rounded-[10px] object-cover shrink-0" />
                    <div>
                      <span className="text-[10px] font-bold text-primary uppercase">{rp.tag}</span>
                      <h3 className="text-[14px] font-bold text-gray-800 leading-[1.35] group-hover:text-primary transition-colors">{rp.title}</h3>
                      <span className="text-[12px] text-gray-400">{rp.date}</span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <CTABlock title="Need Help With Your Recycling Program?" subtitle="Get a free quote in less than 1 hour. Same day pickup in 52+ cities nationwide." />
    </>
  );
}
