'use client';

import { useState, type FormEvent } from 'react';

type FormType = 'quote' | 'contact';

type LeadFormProps = {
  formType: FormType;
  sourcePage: string;
};

const inputClass = 'w-full px-4 py-3 border border-gray-200 rounded-[12px] text-[14px] focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 transition-colors';
const selectClass = `${inputClass} bg-white text-gray-700`;
const labelClass = 'block text-[12px] font-bold text-gray-500 uppercase tracking-wider mb-1.5';

export default function LeadForm({ formType, sourcePage }: LeadFormProps) {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('submitting');
    setErrorMsg('');

    const form = e.currentTarget;
    const data = new FormData(form);

    const payload = {
      first_name: data.get('first_name'),
      last_name: data.get('last_name'),
      email: data.get('email'),
      phone: data.get('phone'),
      company: data.get('company') || '',
      material_type: data.get('material_type') || '',
      service_needed: data.get('service_needed') || '',
      location: data.get('location') || '',
      message: data.get('message') || '',
      form_type: formType,
      source_page: sourcePage,
    };

    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const result = await res.json();

      if (!res.ok) {
        setStatus('error');
        setErrorMsg(result.error || 'Something went wrong. Please try again.');
        return;
      }

      setStatus('success');
      form.reset();
    } catch {
      setStatus('error');
      setErrorMsg('Connection error. Please call us at 817-946-5655.');
    }
  }

  if (status === 'success') {
    return (
      <div className="text-center py-12">
        <div className="w-16 h-16 bg-primary-light rounded-full flex items-center justify-center mx-auto mb-4">
          <span className="material-symbols-outlined text-[32px] text-primary">check_circle</span>
        </div>
        <h3 className="font-extrabold text-gray-800 text-xl mb-2" style={{ letterSpacing: '-0.02em' }}>
          {formType === 'quote' ? 'Quote Request Received!' : 'Message Sent!'}
        </h3>
        <p className="text-gray-500 text-[15px] mb-6">
          We&apos;ll get back to you in less than 1 hour during business hours.
        </p>
        <button
          onClick={() => setStatus('idle')}
          className="text-primary font-bold text-[14px] hover:underline"
        >
          Submit another request
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label htmlFor="first_name" className={labelClass}>First Name *</label>
          <input id="first_name" name="first_name" type="text" required className={inputClass} placeholder="John" />
        </div>
        <div>
          <label htmlFor="last_name" className={labelClass}>Last Name *</label>
          <input id="last_name" name="last_name" type="text" required className={inputClass} placeholder="Smith" />
        </div>
      </div>

      <div>
        <label htmlFor="company" className={labelClass}>Company Name</label>
        <input id="company" name="company" type="text" className={inputClass} placeholder="Acme Corp" />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label htmlFor="email" className={labelClass}>Email *</label>
          <input id="email" name="email" type="email" required className={inputClass} placeholder="john@acme.com" />
        </div>
        <div>
          <label htmlFor="phone" className={labelClass}>Phone *</label>
          <input id="phone" name="phone" type="tel" required className={inputClass} placeholder="(555) 123-4567" />
        </div>
      </div>

      {formType === 'quote' && (
        <>
          <div>
            <label htmlFor="material_type" className={labelClass}>Material Type *</label>
            <select id="material_type" name="material_type" required className={selectClass}>
              <option value="">Select a material...</option>
              <option>Electronics / E-Waste</option>
              <option>Scrap Metal</option>
              <option>Paper &amp; Cardboard</option>
              <option>Plastics</option>
              <option>Pallets</option>
              <option>Hazardous Materials</option>
              <option>Batteries</option>
              <option>Light Bulbs</option>
              <option>Textiles / Clothing</option>
              <option>Uniforms / Branded Workwear</option>
              <option>Junk / Mixed Waste</option>
              <option>Dumpster Rental</option>
              <option>Other / Multiple Materials</option>
            </select>
          </div>
          <div>
            <label htmlFor="service_needed" className={labelClass}>Service Needed</label>
            <select id="service_needed" name="service_needed" className={selectClass}>
              <option value="">Select a service...</option>
              <option>One-Time Pickup</option>
              <option>Recurring Pickup Program</option>
              <option>Dumpster Rental</option>
              <option>IT Asset Disposition (ITAD)</option>
              <option>Data Destruction</option>
              <option>Product Destruction</option>
              <option>Uniform Destruction</option>
              <option>Shredding Services</option>
              <option>Waste Audit &amp; Consulting</option>
              <option>Business Recycling Program</option>
              <option>Collection Event</option>
              <option>Not Sure — Need Guidance</option>
            </select>
          </div>
          <div>
            <label htmlFor="location" className={labelClass}>Location (City or Zip)</label>
            <input id="location" name="location" type="text" className={inputClass} placeholder="Chicago, IL or 60601" />
          </div>
        </>
      )}

      <div>
        <label htmlFor="message" className={labelClass}>Message{formType === 'contact' ? ' *' : ''}</label>
        <textarea
          id="message"
          name="message"
          rows={formType === 'contact' ? 5 : 3}
          required={formType === 'contact'}
          className={`${inputClass} resize-none`}
          placeholder={formType === 'quote'
            ? 'Tell us about your recycling needs, estimated quantity, or any questions...'
            : 'How can we help you?'
          }
        />
      </div>

      {status === 'error' && (
        <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-[12px] text-red-700 text-[13px]">
          <span className="material-symbols-outlined text-[18px]">error</span>
          {errorMsg}
        </div>
      )}

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="btn-primary w-full justify-center text-[15px] py-4 disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {status === 'submitting' ? (
          <>
            <span className="inline-block w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            Sending...
          </>
        ) : (
          <>
            {formType === 'quote' ? 'Submit Quote Request' : 'Send Message'}
            <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
          </>
        )}
      </button>
      <p className="text-[11px] text-gray-400 text-center">
        No obligation. We respond in less than 1 hour. Your information is secure.
      </p>
    </form>
  );
}
