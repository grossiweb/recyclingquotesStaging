import { ScrollReveal } from '@/components/ui';

// Personal "founder story" section — editable from the admin Content tab.
// Rendered on About, Our Story, and Why Choose Us. All copy/image come in
// as props (resolved from page_content with hardcoded fallbacks).
export default function FounderSection({
  heading,
  name,
  role,
  body,
  image,
  background = 'bg-gray-50',
}: {
  heading: string;
  name: string;
  role: string;
  body: string;
  image: string;
  background?: string;
}) {
  // Body is stored as plain text; blank lines separate paragraphs.
  const paragraphs = body.split(/\n\s*\n/).map(p => p.trim()).filter(Boolean);

  return (
    <section className={`py-24 ${background}`}>
      <div className="container-rq">
        <div className="grid grid-cols-1 lg:grid-cols-[420px_1fr] gap-12 lg:gap-16 items-center max-w-5xl mx-auto">
          <ScrollReveal>
            <div className="relative">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={image}
                alt={name}
                className="w-full aspect-[4/5] object-cover rounded-[24px] shadow-lg"
              />
              <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 bg-white border border-gray-100 rounded-2xl shadow-md px-6 py-3 text-center whitespace-nowrap">
                <div className="font-extrabold text-gray-800 text-[15px]" style={{ letterSpacing: '-0.015em' }}>{name}</div>
                <div className="text-[12px] text-primary font-semibold">{role}</div>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={80}>
            <div>
              <div className="section-tag mb-5"><span className="material-symbols-outlined text-[14px]">favorite</span> A Personal Note</div>
              <h2 className="section-title !text-left mb-6">{heading}</h2>
              <div className="space-y-4">
                {paragraphs.map((p, i) => (
                  <p key={i} className="text-gray-500 text-[15px] leading-relaxed">{p}</p>
                ))}
              </div>
              <div className="mt-7 flex items-center gap-3">
                <div className="text-2xl font-extrabold text-gray-800" style={{ fontFamily: 'cursive', letterSpacing: '0.01em' }}>{name}</div>
                <span className="text-[13px] text-gray-400">— {role}, Recycling Quotes</span>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
