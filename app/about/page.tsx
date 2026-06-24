import type { Metadata } from 'next';
import Link from 'next/link';
import { JsonLd, webPageSchema } from '@/lib/schema';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import PageHero from '@/components/ui/PageHero';
import { SectionHeader, CTABlock, ScrollReveal } from '@/components/ui';
import FounderSection from '@/components/ui/FounderSection';
import { getPageContent, pc } from '@/lib/queries';

export const metadata: Metadata = {
  title: 'About Recycling Quotes — Since 2005',
  description: 'Learn about Recycling Quotes — a nationwide recycling services network founded in 2005. R2, e-Stewards, and ISO certified. 52+ cities, 10,000+ businesses served.',
  alternates: { canonical: 'https://recyclingquotes.com/about' },
};

const ABOUT_PAGES = [
  { slug: 'our-story', icon: 'auto_stories', title: 'Our Story', desc: 'How we grew from a single electronics recycling service in Fort Worth, Texas in 2005 to a nationwide recycling giant serving 52+ cities.' },
  { slug: 'why-choose-us', icon: 'verified', title: 'Why Choose Us', desc: 'What sets Recycling Quotes apart: the largest certified network, nationwide coverage, and complete compliance documentation.' },
  { slug: 'esg', icon: 'eco', title: 'ESG & Sustainability', desc: 'Our environmental, social, and governance commitments — and how we help your business meet its sustainability goals.' },
  { slug: 'our-impact', icon: 'trending_up', title: 'Our Impact', desc: '500,000+ tons diverted, 1.2M gallons of water preserved, and a 92% material recovery rate — see the numbers.' },
  { slug: 'certifications', icon: 'workspace_premium', title: 'Certifications', desc: 'R2, e-Stewards, ISO 14001, ISO 9001, EPA, NAID — every certification our network holds and what they mean for you.' },
];

export default async function AboutPage() {
  const content = await getPageContent();
  return (
    <>
      <JsonLd data={webPageSchema({ path: '/about', name: 'About Recycling Quotes', description: 'Nationwide recycling services network founded in 2005.' })} />
      <Breadcrumbs items={[{ name: 'About', href: '/about' }]} />

      <PageHero
        tag="Since 2005"
        tagIcon="info"
        title="About"
        titleAccent="Recycling Quotes"
        description="Making Responsible Recycling Accessible to Every Business. We believe every business — regardless of size, industry, or location — should have access to certified, transparent, and affordable recycling services. Our mission is to eliminate the complexity of commercial recycling by handling everything from pickup to recycling to compliance documentation."
        image="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1600&h=600&fit=crop"
        primaryCta={{ label: 'Our Story', href: '/about/our-story', icon: 'arrow_forward' }}
        secondaryCta={{ label: 'Our Certifications', href: '/about/certifications', icon: 'workspace_premium' }}
      />

      {/* Stats */}
      <section className="py-0 bg-white">
        <div className="container-rq -mt-1">
          <ScrollReveal>
            <div className="grid grid-cols-2 lg:grid-cols-4 bg-dark-bg rounded-[20px] overflow-hidden">
              {[
                { num: '2005', label: 'Founded' },
                { num: '52+', label: 'Cities Served' },
                { num: '10K+', label: 'Businesses Served' },
                { num: '500K+', label: 'Tons Diverted' },
              ].map((stat, i) => (
                <div key={stat.label} className="py-7 px-6 text-center relative">
                  {i < 3 && <div className="hidden lg:block absolute top-[20%] right-0 bottom-[20%] w-px bg-dark-border" />}
                  <div className="font-extrabold text-white leading-none text-2xl" style={{ letterSpacing: '-0.03em' }}>
                    <span className="text-[#4ADE80]">{stat.num}</span>
                  </div>
                  <div className="text-[11px] text-gray-400 font-medium mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Sub-pages grid */}
      <section className="py-24 bg-white">
        <div className="container-rq">
          <ScrollReveal><SectionHeader tag="Learn More" tagIcon="menu_book" title="Explore Our Company" subtitle="Everything you need to know about who we are, what we stand for, and why businesses trust us." /></ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {ABOUT_PAGES.map((page, i) => (
              <ScrollReveal key={page.slug} delay={i * 60}>
                <Link href={`/about/${page.slug}`} className="block bg-gray-50 border border-gray-100 rounded-[20px] p-7 group hover:bg-white hover:border-primary-light hover:shadow-lg hover:-translate-y-1 transition-all duration-300 relative overflow-hidden h-full">
                  <div className="absolute top-0 left-0 right-0 h-[3px] bg-primary scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-400" />
                  <div className="w-12 h-12 rounded-[12px] bg-primary-light flex items-center justify-center mb-4">
                    <span className="material-symbols-outlined text-[24px] text-primary">{page.icon}</span>
                  </div>
                  <h2 className="font-extrabold text-gray-800 text-lg mb-2" style={{ letterSpacing: '-0.015em' }}>{page.title}</h2>
                  <p className="text-[13px] text-gray-400 leading-relaxed mb-3">{page.desc}</p>
                  <span className="inline-flex items-center gap-1 text-[13px] font-bold text-primary group-hover:gap-2 transition-all">Read more <span className="material-symbols-outlined text-[16px]">arrow_forward</span></span>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-24 bg-gray-50">
        <div className="container-rq max-w-3xl mx-auto text-center">
          <ScrollReveal>
            <div className="section-tag mb-6"><span className="material-symbols-outlined text-[14px]">flag</span> Our Mission</div>
            <h2 className="section-title mb-6">Making Responsible Recycling Accessible to Every Business</h2>
            <p className="text-gray-500 text-[16px] leading-relaxed mb-4">{pc(content, 'about_mission_p1', 'We believe every business — regardless of size, industry, or location — should have access to certified, transparent, and affordable recycling services. Our mission is to eliminate the complexity of commercial recycling by connecting businesses with a nationwide network of vetted, certified processors who handle everything from pickup to compliance documentation.')}</p>
            <p className="text-gray-500 text-[16px] leading-relaxed">{pc(content, 'about_mission_p2', 'We measure our success not in revenue, but in tons diverted from landfills, compliance certificates issued, and the sustainability goals we help our clients achieve. Since 2005, that has meant over 500,000 tons diverted, a 92% material recovery rate, and a zero-landfill commitment across our certified network.')}</p>
          </ScrollReveal>
        </div>
      </section>

      {pc(content, 'founder_enabled', 'true') === 'true' && (
        <FounderSection
          background="bg-white"
          heading={pc(content, 'founder_heading', 'Why I Started Recycling Quotes')}
          name={pc(content, 'founder_name', 'Daniel Pineda')}
          role={pc(content, 'founder_role', 'Founder')}
          image={pc(content, 'founder_image', 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=640&h=760&fit=crop')}
          body={pc(content, 'founder_body', 'Twenty years ago, I watched good businesses get turned away or overcharged simply because recycling was made far more complicated than it needed to be.\n\nSo in 2005 I started Recycling Quotes with a simple promise: make responsible recycling easy, transparent, and accessible to any business, no matter its size.\n\nThis is still personal to me. When you call us, you\'re not just another account.')}
        />
      )}

      <CTABlock title="Want to Work With Us?" subtitle="Get a free recycling quote and see how we can help your business achieve its sustainability goals." />
    </>
  );
}
