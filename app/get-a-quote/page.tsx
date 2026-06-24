import type { Metadata } from 'next';
import Link from 'next/link';
import { CONTACT } from '@/lib/data';
import { JsonLd, webPageSchema } from '@/lib/schema';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import { ScrollReveal } from '@/components/ui';
import LeadForm from '@/components/ui/LeadForm';

export const metadata: Metadata = {
  title: 'Get a Free Recycling Quote',
  description: 'Request a free recycling quote for electronics, metals, paper, plastics, pallets, or hazardous materials. Response in less than 1 hour. Call 817-946-5655.',
  alternates: { canonical: 'https://recyclingquotes.com/get-a-quote' },
};

export default function GetAQuotePage() {
  return (
    <>
      <JsonLd data={webPageSchema({ path: '/get-a-quote', name: 'Get a Free Recycling Quote', description: 'Request a free recycling quote. Response in less than 1 hour.' })} />
      <Breadcrumbs items={[{ name: 'Get a Quote', href: '/get-a-quote' }]} />

      <section className="py-16 lg:py-20 bg-[#FAFCFB]">
        <div className="container-rq">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-12 lg:gap-16 items-start">
            {/* Left: Info */}
            <div>
              <ScrollReveal>
                <div className="section-tag mb-6"><span className="material-symbols-outlined text-[14px]">request_quote</span> Free Quote</div>
                <h1 className="font-extrabold text-gray-800 leading-[1.08] mb-4" style={{ fontSize: 'clamp(2rem, 4vw, 2.75rem)', letterSpacing: '-0.035em' }}>
                  Get a Free <span className="text-primary">Recycling Quote</span>
                </h1>
                <p className="definition-block text-gray-500 text-[16px] leading-relaxed mb-8">
                  Tell us what you need to recycle and we&apos;ll provide a free, no-obligation quote in less than one hour. Our team will handle the entire destruction and recycling process for your specific materials, volume, and location.
                </p>
              </ScrollReveal>

              {/* Contact info — NAP for local SEO */}
              <ScrollReveal delay={80}>
                <div className="space-y-4 mb-8">
                  <a href={CONTACT.phoneHref} className="flex items-center gap-3 p-4 bg-white border border-gray-200 rounded-[16px] hover:border-primary-light hover:shadow-md transition-all">
                    <div className="w-11 h-11 rounded-[10px] bg-primary-light flex items-center justify-center"><span className="material-symbols-outlined text-[22px] text-primary">phone</span></div>
                    <div>
                      <div className="text-[12px] text-gray-400 font-medium">Call us directly</div>
                      <div className="font-extrabold text-gray-800">{CONTACT.phone}</div>
                    </div>
                  </a>
                  <a href={`mailto:${CONTACT.email}`} className="flex items-center gap-3 p-4 bg-white border border-gray-200 rounded-[16px] hover:border-primary-light hover:shadow-md transition-all">
                    <div className="w-11 h-11 rounded-[10px] bg-primary-light flex items-center justify-center"><span className="material-symbols-outlined text-[22px] text-primary">email</span></div>
                    <div>
                      <div className="text-[12px] text-gray-400 font-medium">Email us</div>
                      <div className="font-extrabold text-gray-800">{CONTACT.email}</div>
                    </div>
                  </a>
                  <div className="flex items-center gap-3 p-4 bg-white border border-gray-200 rounded-[16px]">
                    <div className="w-11 h-11 rounded-[10px] bg-primary-light flex items-center justify-center"><span className="material-symbols-outlined text-[22px] text-primary">location_on</span></div>
                    <div>
                      <div className="text-[12px] text-gray-400 font-medium">Headquarters</div>
                      <div className="font-extrabold text-gray-800">{CONTACT.address}</div>
                    </div>
                  </div>
                </div>
              </ScrollReveal>

              {/* Trust block */}
              <ScrollReveal delay={160}>
                <div className="bg-dark-bg rounded-[20px] p-6">
                  <h3 className="font-extrabold text-white mb-4 text-[15px]">Why Request a Quote From Us?</h3>
                  <div className="space-y-3">
                    {[
                      { icon: 'schedule', text: 'Quotes in less than 1 hour' },
                      { icon: 'workspace_premium', text: 'R2, e-Stewards, and ISO certified network' },
                      { icon: 'local_shipping', text: 'Same day pickup in 52+ cities nationwide' },
                      { icon: 'description', text: 'Full compliance documentation included' },
                      { icon: 'attach_money', text: 'No hidden fees — transparent pricing' },
                    ].map(item => (
                      <div key={item.text} className="flex items-center gap-3">
                        <span className="material-symbols-outlined text-[18px] text-[#4ADE80]">{item.icon}</span>
                        <span className="text-[13px] text-dark-text">{item.text}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            </div>

            {/* Right: Form */}
            <ScrollReveal delay={100}>
              <div className="bg-white border border-gray-200 rounded-[24px] p-8 lg:p-10 shadow-lg">
                <h2 className="font-extrabold text-gray-800 text-xl mb-6" style={{ letterSpacing: '-0.02em' }}>Request Your Free Quote</h2>
                <LeadForm formType="quote" sourcePage="/get-a-quote" />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </>
  );
}
