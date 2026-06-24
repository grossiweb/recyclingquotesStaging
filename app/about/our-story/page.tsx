import type { Metadata } from 'next';
import Link from 'next/link';
import { CONTACT } from '@/lib/data';
import { JsonLd, webPageSchema } from '@/lib/schema';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import PageHero from '@/components/ui/PageHero';
import { CTABlock, ScrollReveal } from '@/components/ui';
import FounderSection from '@/components/ui/FounderSection';
import { getPageContent, pc } from '@/lib/queries';

export const metadata: Metadata = {
  title: 'Our Story — Recycling Quotes Since 2005',
  description: 'From a single electronics recycling service in Fort Worth, Texas in 2005 to a nationwide recycling giant serving 52+ cities. Learn about our 20-year journey in certified commercial recycling.',
  alternates: { canonical: 'https://recyclingquotes.com/about/our-story' },
};

const MILESTONES = [
  { year: '2005', title: 'Founded in Fort Worth, TX', description: 'Recycling Quotes launched as a single-market recycling service in Fort Worth, Texas, recycling scrap metal and electronics for local businesses.' },
  { year: '2008', title: 'Expanded to 10 Cities', description: 'Grew from Texas into the Southeast and Midwest, adding Atlanta, Chicago, Houston, and six other major metros. Launched cardboard and pallet recycling programs.' },
  { year: '2012', title: 'R2 Certified Network', description: 'Established partnerships exclusively with R2 and e-Stewards certified processors for electronics recycling, making data security a core service differentiator.' },
  { year: '2015', title: '30+ Cities, 5,000 Clients', description: 'Reached 30 US metros and 5,000 business clients. Launched hazardous waste disposal and document shredding services. Added NIST 800-88 data destruction.' },
  { year: '2018', title: 'International Expansion', description: 'Expanded into 40+ US cities with dedicated account management for enterprise clients. Launched waste audit consulting services.' },
  { year: '2020', title: 'ESG Reporting Launch', description: 'Introduced ESG-ready reporting for all managed accounts — GRI, SASB, and CDP formatted sustainability data built into every recycling program.' },
  { year: '2023', title: '80+ Cities, 10,000 Clients', description: 'Surpassed 10,000 business clients across 50+ US cities. Added waste audit consulting and multi-stream material management.' },
  { year: '2025', title: '52+ Cities, Full Service', description: 'Today: 52+ cities, 17 recycling services, 15+ material categories, and a nationwide network of certified processors. 500,000+ tons diverted from landfill since founding.' },
];

export default async function OurStoryPage() {
  const content = await getPageContent();
  return (
    <>
      <JsonLd data={webPageSchema({ path: '/about/our-story', name: 'Our Story', description: 'The Recycling Quotes story — from Fort Worth to a nationwide recycling giant.' })} />
      <Breadcrumbs items={[{ name: 'About', href: '/about' }, { name: 'Our Story', href: '/about/our-story' }]} />

      <PageHero tag="Since 2005" tagIcon="auto_stories" title="Our" titleAccent="Story" description="From a single electronics recycling service in Fort Worth, Texas in 2005 to a nationwide recycling giant serving 52+ cities nationwide. Here's how Recycling Quotes became the largest certified recycling services company in the industry." image="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1600&h=600&fit=crop" primaryCta={{ label: 'Get a Quote', href: '/get-a-quote', icon: 'arrow_forward' }} secondaryCta={{ label: 'Our Certifications', href: '/about/certifications', icon: 'workspace_premium' }} />

      {/* Mission */}
      <section className="py-24 bg-white">
        <div className="container-rq max-w-3xl">
          <ScrollReveal>
            <h2 className="section-title mb-8">Making Responsible Recycling Accessible</h2>
            <p className="definition-block text-gray-500 text-[15px] leading-relaxed mb-4">{pc(content, 'ourstory_mission_p1', 'We started Recycling Quotes because we saw a disconnect: businesses wanted to recycle responsibly, but navigating the fragmented world of recycling vendors, certifications, and regulations was overwhelming. A manufacturer in Dallas shouldn\'t need a sustainability degree to recycle their scrap metal properly.')}</p>
            <p className="text-gray-500 text-[15px] leading-relaxed mb-4">{pc(content, 'ourstory_mission_p2', 'Our mission has remained the same since 2005: eliminate the complexity of commercial recycling by connecting businesses with a vetted, certified network of processors who handle everything from pickup to compliance documentation. One call, one contract, complete accountability.')}</p>
            <p className="text-gray-500 text-[15px] leading-relaxed">{pc(content, 'ourstory_mission_p3', 'We measure success not in revenue, but in tons diverted from landfills, compliance certificates issued, and the sustainability goals we help our clients achieve.')}</p>
          </ScrollReveal>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 bg-dark-bg relative overflow-hidden">
        <div className="absolute top-[-100px] right-[-100px] w-[400px] h-[400px] rounded-full" style={{ background: 'radial-gradient(circle, rgba(27,122,61,.08) 0%, transparent 60%)' }} />
        <div className="container-rq relative z-10">
          <ScrollReveal><h2 className="section-title !text-white mb-12">20 Years of Growth</h2></ScrollReveal>
          <div className="space-y-4">
            {MILESTONES.map((m, i) => (
              <ScrollReveal key={m.year} delay={i * 40}>
                <div className="flex gap-6 bg-dark-card border border-dark-border rounded-[20px] p-6 hover:border-[rgba(74,222,128,.15)] transition-all duration-300">
                  <div className="text-2xl font-extrabold text-[#4ADE80] shrink-0 w-16" style={{ letterSpacing: '-0.03em' }}>{m.year}</div>
                  <div>
                    <h3 className="font-extrabold text-white mb-1" style={{ letterSpacing: '-0.015em' }}>{m.title}</h3>
                    <p className="text-[13px] text-gray-400 leading-relaxed">{m.description}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-white">
        <div className="container-rq">
          <ScrollReveal><h2 className="section-title mb-10">What We Stand For</h2></ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              { title: 'Certification Over Claims', description: 'We only work with R2, e-Stewards, ISO 14001, and NAID AAA certified processors. Every claim we make is backed by third-party audited certifications — not marketing promises.' },
              { title: 'Documentation Over Trust', description: 'Trust is important. Proof is better. Every pickup generates weight tickets, Certificates of Recycling, and compliance documentation. Your auditors see data, not anecdotes.' },
              { title: 'Accountability Over Convenience', description: 'We track materials from your dock to final processing. Downstream accountability means your waste doesn\'t end up in a landfill or shipped overseas. Our chain-of-custody is unbroken.' },
            ].map((v, i) => (
              <ScrollReveal key={v.title} delay={i * 80}>
                <div className="bg-gray-50 border border-gray-100 rounded-[20px] p-7 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 h-full">
                  <h3 className="font-extrabold text-gray-800 mb-3" style={{ letterSpacing: '-0.015em' }}>{v.title}</h3>
                  <p className="text-[13px] text-gray-400 leading-relaxed">{v.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {pc(content, 'founder_enabled', 'true') === 'true' && (
        <FounderSection
          background="bg-gray-50"
          heading={pc(content, 'founder_heading', 'Why I Started Recycling Quotes')}
          name={pc(content, 'founder_name', 'Daniel Pineda')}
          role={pc(content, 'founder_role', 'Founder')}
          image={pc(content, 'founder_image', 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=640&h=760&fit=crop')}
          body={pc(content, 'founder_body', 'Twenty years ago, I watched good businesses get turned away or overcharged simply because recycling was made far more complicated than it needed to be.\n\nSo in 2005 I started Recycling Quotes with a simple promise: make responsible recycling easy, transparent, and accessible to any business, no matter its size.\n\nThis is still personal to me. When you call us, you\'re not just another account.')}
        />
      )}

      <CTABlock title="Work With a Team That's Been Doing This Since 2005" subtitle="20 years of recycling expertise. 52+ cities. 500,000+ tons diverted. Let's talk about your operation." />
    </>
  );
}
