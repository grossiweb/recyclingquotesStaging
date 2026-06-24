'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { CONTACT } from '@/lib/data';
import { SectionHeader, CTABlock, FAQAccordion, ScrollReveal } from '@/components/ui';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import PageHero from '@/components/ui/PageHero';

const CHALLENGES = [
  { slug: 'textile-waste', icon: 'checkroom', color: 'purple', title: 'Textile Waste & Clothing Disposal', desc: 'The fashion and retail industry generates massive textile waste. Uniforms, returns, defective goods, and overstock often end up in landfills when they could be recycled, repurposed, or responsibly destroyed.', image: '/images/textile-waste-sorting.png', imageLabel: '92M tons of textile waste per year globally', viz: 'textile' },
  { slug: 'ewaste-compliance', icon: 'gavel', color: 'red', title: 'E-Waste Compliance & Data Security', desc: 'E-waste regulations are complex and penalties are steep — up to $50,000 per violation. Without certified disposal, you risk data breaches, EPA violations, and massive liability.', image: '/images/ewaste-aerial.png', imageLabel: '62M tonnes generated annually', viz: 'ewaste' },
  { slug: 'waste-diversion', icon: 'alt_route', color: 'green', title: 'Waste Diversion Goals', desc: 'Most businesses divert less than 35% of their waste — far below the 90%+ rates achievable with the right program. We close that gap in under 6 months.', viz: 'diversion' },
  { slug: 'esg-reporting', icon: 'eco', color: 'green', title: 'ESG Reporting & Sustainability', desc: "Need documented recycling data for ESG disclosures, sustainability reports, or stakeholder presentations? Without proper tracking, you can't prove your environmental impact.", viz: 'esg' },
  { slug: 'hazardous-waste', icon: 'warning', color: 'amber', title: 'Hazardous Waste Management', desc: 'Managing batteries, chemicals, light bulbs, or medical waste without a licensed partner exposes you to regulatory fines, environmental liability, and health risks.', image: '/images/hazardous-waste-drums.png', imageLabel: 'EPA RCRA regulated', viz: 'hazardous' },
  { slug: 'cost-reduction', icon: 'savings', color: 'green', title: 'Recycling Cost Reduction', desc: 'Many businesses overpay because they mix recyclables with landfill waste, use the wrong container sizes, or lack competitive vendor pricing.', viz: 'cost' },
  { slug: 'program-setup', icon: 'settings', color: 'blue', title: 'Recycling Program Setup', desc: "Setting up bins isn't enough — you need waste audits, vendor management, employee training, and compliance documentation. We handle it all.", viz: 'setup' },
  { slug: 'supply-chain-sustainability', icon: 'hub', color: 'green', title: 'Supply Chain Sustainability', desc: 'Your customers and procurement teams are asking about your environmental practices. Without a documented recycling program, you risk losing contracts and failing audits.', image: '/images/supply-chain-warehouse.png', imageLabel: 'Sustainability in procurement', viz: 'supply' },
  { slug: 'cd-waste-compliance', icon: 'domain', color: 'amber', title: 'C&D Waste Compliance', desc: 'Construction and demolition waste regulations vary by state and municipality. Non-compliance can halt projects, trigger fines, and damage your reputation.', image: '/images/construction-demolition-waste.png', imageLabel: '600M tons generated annually (EPA)', viz: 'cnd' },
];

const iconBg: Record<string, string> = { green: 'bg-[#E8F5E9] text-[#2E7D32]', amber: 'bg-[#FFF8E1] text-[#E65100]', blue: 'bg-[#E3F2FD] text-[#1565C0]', red: 'bg-[#FFEBEE] text-[#C62828]', purple: 'bg-[#F3E5F5] text-[#6A1B9A]', teal: 'bg-[#E0F2F1] text-[#00695C]' };

function Bar({ label, value, color, animate }: { label: string; value: number; color: string; animate: boolean }) {
  const c: Record<string, string> = { green: '#43A047', amber: '#F57F17', blue: '#1E88E5', red: '#EF5350', purple: '#8E24AA' };
  const tc: Record<string, string> = { green: '#2E7D32', amber: '#E65100', blue: '#1565C0', red: '#E53935', purple: '#6A1B9A' };
  return (<div className="mb-2.5"><div className="flex justify-between text-[12px] mb-1"><span className="text-gray-500 font-medium">{label}</span><span className="font-bold" style={{ color: tc[color] || '#2E7D32' }}>{value}%</span></div><div className="w-full h-[10px] bg-gray-200 rounded-full overflow-hidden"><div className="h-full rounded-full transition-all duration-1000 ease-out" style={{ width: animate ? `${value}%` : '0%', background: c[color] || '#43A047' }} /></div></div>);
}

function ChallengeCard({ ch, index }: { ch: typeof CHALLENGES[0]; index: number }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const [vis, setVis] = useState(false);
  const [fineDay, setFineDay] = useState(1);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVis(true); io.unobserve(el); } }, { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const hasImg = !!ch.image;

  return (
    <Link ref={ref} href={`/challenges/${ch.slug}`} className={`block border border-gray-200 rounded-[16px] overflow-hidden transition-all duration-400 hover:border-[#66BB6A] hover:-translate-y-[3px] hover:shadow-[0_16px_48px_rgba(46,125,50,.08)] ${vis ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-7'}`} style={{ transitionDelay: `${index * 80}ms`, background: 'rgba(255,255,255,.92)', backdropFilter: 'blur(10px)' }}>
      <div className="grid grid-cols-1 md:grid-cols-2">
        <div className="p-8 md:p-9 flex flex-col justify-center">
          <div className={`w-12 h-12 rounded-[10px] flex items-center justify-center mb-4 ${iconBg[ch.color]}`}><span className="material-symbols-outlined text-[24px]">{ch.icon}</span></div>
          <h3 className="text-[22px] font-bold leading-[1.25] mb-2.5" style={{ letterSpacing: '-0.01em' }}>{ch.title}</h3>
          <p className="text-[14px] text-gray-500 leading-[1.65] mb-5">{ch.desc}</p>
          <span className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#2E7D32]">See how we solve this <span className="material-symbols-outlined text-[16px]">arrow_forward</span></span>
        </div>
        <div className={`border-t md:border-t-0 md:border-l border-gray-200 flex flex-col ${!hasImg ? 'bg-gray-50 justify-center items-center p-8' : ''}`}>
          {hasImg && (<div className="relative h-[200px] overflow-hidden flex-shrink-0"><Image src={ch.image!} alt={ch.title} width={600} height={200} className="w-full h-full object-cover" /><div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, transparent 40%, rgba(0,0,0,.45) 100%)' }} /><span className="absolute bottom-3 left-3.5 z-[2] text-[11px] font-semibold text-white bg-black/40 backdrop-blur-sm px-2.5 py-1 rounded">{ch.imageLabel}</span></div>)}
          <div className={`flex flex-col justify-center items-center flex-1 ${hasImg ? 'bg-gray-50 p-7' : 'p-0'}`}>

            {ch.viz === 'textile' && (<><div className="text-[48px] font-bold leading-none text-[#6A1B9A]" style={{ letterSpacing: '-0.03em' }}>{vis ? '92' : '0'}M</div><div className="text-[18px] font-semibold text-gray-400">tons / year globally</div><div className="text-[13px] text-gray-400 mt-1 text-center">Expected to reach 134M tons by 2030</div><div className="w-full max-w-[300px] mt-3.5"><Bar label="Landfilled" value={73} color="red" animate={vis} /><Bar label="Downcycled" value={15} color="amber" animate={vis} /><Bar label="Recycled properly" value={12} color="green" animate={vis} /></div><div className="inline-flex items-center gap-1.5 px-3.5 py-[7px] rounded-full text-[12px] font-semibold mt-2.5 bg-[#F3E5F5] text-[#6A1B9A] border border-[#CE93D8]"><span className="material-symbols-outlined text-[14px]">verified</span> Certified destruction & recycling</div></>)}

            {ch.viz === 'ewaste' && (<><div className="grid grid-cols-10 gap-[3px] max-w-[220px] mx-auto mb-2.5">{[...Array(100)].map((_, i) => (<div key={i} className={`aspect-square rounded-[3px] transition-all duration-300 ${vis ? 'scale-100' : 'scale-0'} ${i < 70 ? 'bg-[#EF5350]' : i < 83 ? 'bg-[#EF9A9A]' : 'bg-[#66BB6A]'}`} style={{ transitionDelay: `${i * 12}ms` }} />))}</div><div className="text-[11px] text-gray-400 text-center leading-[1.5]">Each block = 620K tonnes · <strong className="text-[#2E7D32]">Green = recycled (17%)</strong></div><div className="inline-flex items-center gap-1.5 px-3.5 py-[7px] rounded-full text-[12px] font-semibold mt-2.5 bg-[#FFEBEE] text-[#C62828] border border-[#FFCDD2]"><span className="w-2 h-2 rounded-full bg-[#E53935] animate-pulse" /> Fines up to $50,000 per violation</div></>)}

            {ch.viz === 'diversion' && (<><div className="w-full max-w-[300px]"><div className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider text-center mb-3">Average client transformation</div><div className="flex items-center gap-3 mb-1.5"><span className="text-[12px] font-medium text-gray-500 w-[50px]">Before</span><div className="flex-1 h-[30px] bg-gray-200 rounded-lg overflow-hidden"><div className="h-full rounded-lg flex items-center px-3 text-[13px] font-bold text-white transition-all duration-1000 ease-out" style={{ width: vis ? '35%' : '0%', background: '#EF5350' }}>35%</div></div></div><div className="text-center text-[#43A047] my-1"><span className="material-symbols-outlined text-[20px]">arrow_downward</span></div><div className="flex items-center gap-3"><span className="text-[12px] font-medium text-gray-500 w-[50px]">After</span><div className="flex-1 h-[30px] bg-gray-200 rounded-lg overflow-hidden"><div className="h-full rounded-lg flex items-center px-3 text-[13px] font-bold text-white transition-all duration-[1200ms] ease-out" style={{ width: vis ? '92%' : '0%', background: '#43A047' }}>92%</div></div></div></div><div className="inline-flex items-center gap-1.5 px-3.5 py-[7px] rounded-full text-[12px] font-semibold mt-3.5 bg-[#E8F5E9] text-[#2E7D32] border border-[#C8E6C9]"><span className="w-2 h-2 rounded-full bg-[#43A047] animate-pulse" /> +57% improvement in 6 months</div></>)}

            {ch.viz === 'esg' && (<><div className="flex items-center gap-4 mb-3"><div className="relative w-[100px] h-[100px] shrink-0"><svg viewBox="0 0 100 100" className="w-full h-full" style={{ transform: 'rotate(-90deg)' }}><circle cx="50" cy="50" r="40" fill="none" stroke="#EEE" strokeWidth="8" /><circle cx="50" cy="50" r="40" fill="none" stroke="#43A047" strokeWidth="8" strokeLinecap="round" strokeDasharray="251.3" strokeDashoffset={vis ? 251.3 - (251.3 * 90 / 100) : 251.3} style={{ transition: 'stroke-dashoffset 1.5s ease' }} /></svg><div className="absolute inset-0 flex items-center justify-center text-[22px] font-bold text-[#2E7D32]">{vis ? '90' : '0'}%</div></div><div className="text-[12px] text-gray-500 leading-[1.6]"><strong className="text-gray-800">90% of S&P 500</strong> companies now publish sustainability reports.</div></div><div className="w-full max-w-[300px] mt-1.5"><Bar label="GRI adoption" value={78} color="green" animate={vis} /><Bar label="SASB adoption" value={62} color="green" animate={vis} /><Bar label="CDP reporting" value={55} color="green" animate={vis} /></div></>)}

            {ch.viz === 'hazardous' && (<><div className="text-[44px] font-bold leading-none text-[#E65100]" style={{ letterSpacing: '-0.03em' }}>${vis ? '37,500' : '0'}</div><div className="text-[13px] text-gray-400 mt-1 text-center">per day, per violation — EPA RCRA</div><div className="text-center mt-3"><div className="text-[12px] text-gray-400 mb-1">Drag to see how fines escalate</div><div className="text-[34px] font-bold tabular-nums" style={{ color: fineDay * 37500 > 1000000 ? '#C62828' : '#E65100' }}>${(fineDay * 37500).toLocaleString()}</div><div className="text-[11px] text-gray-300 mt-0.5">{fineDay} {fineDay === 1 ? 'day' : 'days'} of non-compliance</div><div className="w-full max-w-[240px] mx-auto mt-2.5"><input type="range" min="1" max="90" value={fineDay} onChange={(e) => { e.stopPropagation(); setFineDay(parseInt(e.target.value)); }} onClick={(e) => e.preventDefault()} className="w-full accent-[#E53935] h-[6px] cursor-pointer" /><div className="flex justify-between text-[10px] text-gray-300 mt-0.5"><span>1 day</span><span>90 days</span></div></div></div><div className="inline-flex items-center gap-1.5 px-3.5 py-[7px] rounded-full text-[12px] font-semibold mt-2.5 bg-[#FFF8E1] text-[#E65100] border border-[#FFECB3]"><span className="w-2 h-2 rounded-full bg-[#F57F17] animate-pulse" /> We maintain 100% EPA compliance</div></>)}

            {ch.viz === 'cost' && (<><div className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider text-center mb-3">Typical year-one savings</div><div className="w-full max-w-[300px]">{[{ item: 'Right-sized containers', val: '−12%' }, { item: 'Stream separation', val: '−10%' }, { item: 'Vendor renegotiation', val: '−8%' }, { item: 'Material buyback credits', val: '−5%' }].map((r, i) => (<div key={r.item} className={`flex items-center justify-between px-3.5 py-2.5 bg-white border border-gray-200 rounded-md mb-1.5 transition-all duration-400 ${vis ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-3'}`} style={{ transitionDelay: `${i * 100}ms` }}><span className="text-[13px] text-gray-600">{r.item}</span><span className="text-[14px] font-bold text-[#2E7D32]">{r.val}</span></div>))}<div className={`flex items-center justify-between px-3.5 py-3 bg-[#E8F5E9] border-[1.5px] border-[#C8E6C9] rounded-md mt-1.5 transition-all duration-500 ${vis ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`} style={{ transitionDelay: '500ms' }}><span className="text-[13px] font-bold text-[#1B5E20]">Total year-one savings</span><span className="text-[17px] font-bold text-[#2E7D32]">20–35%</span></div></div></>)}

            {ch.viz === 'setup' && (<><div className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider text-center mb-3">Setup to first pickup</div><div className="w-full max-w-[280px]">{[{ day: 'Day 1–2', text: 'Waste audit & assessment' }, { day: 'Day 3–5', text: 'Custom program design' }, { day: 'Day 6–8', text: 'Equipment & vendor setup' }, { day: 'Day 10', text: 'First pickup scheduled' }].map((s, i) => (<div key={i} className="flex gap-3.5"><div className="flex flex-col items-center w-5 shrink-0"><div className={`w-3.5 h-3.5 rounded-full border-[3px] shrink-0 transition-all duration-400 ${vis ? 'bg-[#43A047] border-[#C8E6C9] scale-[1.15]' : 'bg-gray-300 border-gray-200'}`} style={{ transitionDelay: `${i * 400}ms` }} />{i < 3 && <div className="w-0.5 flex-1 bg-gray-200 min-h-[26px] overflow-hidden"><div className="w-full bg-[#66BB6A] transition-all duration-600" style={{ height: vis ? '100%' : '0%', transitionDelay: `${i * 400}ms` }} /></div>}</div><div className="pb-4"><div className={`text-[11px] font-bold uppercase tracking-wider transition-colors duration-300 ${vis ? 'text-[#2E7D32]' : 'text-gray-300'}`} style={{ transitionDelay: `${i * 400}ms` }}>{s.day}</div><div className={`text-[13px] transition-colors duration-300 ${vis ? 'text-gray-800 font-semibold' : 'text-gray-500'}`} style={{ transitionDelay: `${i * 400}ms` }}>{s.text}</div></div></div>))}</div><div className="inline-flex items-center gap-1.5 px-3.5 py-[7px] rounded-full text-[12px] font-semibold mt-1.5 bg-[#E3F2FD] text-[#1565C0] border border-[#BBDEFB]"><span className="material-symbols-outlined text-[14px]">schedule</span> Average 10 business days</div></>)}

            {ch.viz === 'supply' && (<><div className="flex items-center gap-4 mb-3"><div className="relative w-[100px] h-[100px] shrink-0"><svg viewBox="0 0 100 100" className="w-full h-full" style={{ transform: 'rotate(-90deg)' }}><circle cx="50" cy="50" r="40" fill="none" stroke="#EEE" strokeWidth="8" /><circle cx="50" cy="50" r="40" fill="none" stroke="#1E88E5" strokeWidth="8" strokeLinecap="round" strokeDasharray="251.3" strokeDashoffset={vis ? 251.3 - (251.3 * 73 / 100) : 251.3} style={{ transition: 'stroke-dashoffset 1.5s ease' }} /></svg><div className="absolute inset-0 flex items-center justify-center text-[22px] font-bold text-[#1565C0]">{vis ? '73' : '0'}%</div></div><div className="text-[12px] text-gray-500 leading-[1.6]"><strong className="text-gray-800">73% of procurement officers</strong> consider sustainability in vendor selection.</div></div><div className="w-full max-w-[300px] mt-1"><Bar label="Require ESG docs" value={68} color="blue" animate={vis} /><Bar label="Dropped vendors over sustainability" value={41} color="blue" animate={vis} /></div></>)}

            {ch.viz === 'cnd' && (<><div className="w-full max-w-[300px]"><Bar label="Concrete & asphalt" value={70} color="amber" animate={vis} /><Bar label="Wood" value={15} color="amber" animate={vis} /><Bar label="Drywall & metals" value={10} color="amber" animate={vis} /><Bar label="Other" value={5} color="amber" animate={vis} /></div><div className="inline-flex items-center gap-1.5 px-3.5 py-[7px] rounded-full text-[12px] font-semibold mt-2.5 bg-[#FFF8E1] text-[#E65100] border border-[#FFECB3]"><span className="material-symbols-outlined text-[14px]">verified</span> LEED documentation included</div></>)}

          </div>
        </div>
      </div>
    </Link>
  );
}

const FAQS = [
  { q: 'What recycling challenges does Recycling Quotes help solve?', a: 'We address 9 core challenges: textile waste, e-waste compliance, waste diversion, ESG reporting, hazardous waste, cost reduction, program setup, supply chain sustainability, and C&D waste compliance.' },
  { q: 'How do you help with e-waste compliance?', a: 'R2 and e-Stewards certified recycling, NIST 800-88 data destruction with Certificates of Destruction, and full chain-of-custody documentation.' },
  { q: 'Can you set up a recycling program from scratch?', a: 'Yes. Waste audit, program design, vendor coordination, containers, and monitoring. Operational within 10 business days.' },
  { q: 'Do you provide ESG documentation?', a: 'Detailed metrics including pounds diverted by material, carbon offsets, water savings, and compliance certificates for GRI, SASB, CDP frameworks.' },
  { q: 'How do you handle textile waste and uniforms?', a: 'Certified uniform destruction with chain of custody, textile recycling for scraps and overstock, fiber recovery, and Certificates of Destruction or Recycling.' },
];

export default function ChallengesPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: 'Challenges', href: '/challenges' }]} />
      <PageHero tag="Problem → Solution" tagIcon="psychology" title="Recycling Challenges" titleAccent="We Solve" description="Whatever your waste management problem, we have a certified solution. Select a challenge to see exactly how we solve it." image="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1600&h=600&fit=crop" showPhone />
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, #E0E0E0 0.7px, transparent 0.7px)', backgroundSize: '32px 32px', opacity: 0.2 }} />
        <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse 80% 50% at 50% 0%, #E8F5E9 0%, transparent 60%)' }} />
        <div className="container-rq relative z-10">
          <ScrollReveal><SectionHeader tag="9 Core Challenges" tagIcon="lightbulb" title="Identify Your Challenge" subtitle="Select the challenge closest to your situation. We'll show you exactly how we solve it." /></ScrollReveal>
          <div className="space-y-6">{CHALLENGES.map((ch, i) => (<ChallengeCard key={ch.slug} ch={ch} index={i} />))}</div>
        </div>
      </section>
      <section className="py-24 bg-gray-50">
        <div className="container-rq">
          <ScrollReveal><SectionHeader tag="FAQ" tagIcon="help" title="Questions About Recycling Challenges" /></ScrollReveal>
          <ScrollReveal><FAQAccordion items={FAQS} /></ScrollReveal>
        </div>
      </section>
      <CTABlock title="Ready to Solve Your Recycling Challenge?" subtitle="Tell us what you're dealing with. We'll map it to the right services and give you a free quote in less than 1 hour." />
    </>
  );
}
