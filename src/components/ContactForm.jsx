import { useState } from 'react';
import { useLocation } from 'react-router-dom';

const industries = [
  'Restaurant / Hospitality',
  'Healthcare / Clinic',
  'School / Education',
  'Language services',
  'Solar / Renewable Energy',
  'Legal / Law Firm',
  'Cybersecurity',
  'Other',
];

const empty = { fullName: '', email: '', phone: '', company: '', industry: '', message: '' };

const field =
  'w-full rounded-xl bg-surface border border-line px-4 py-3 text-[15px] text-ink placeholder:text-faint outline-none transition-colors focus:border-ink';

function Field({ label, children }) {
  return (
    <label className="flex flex-col gap-2">
      <span className="text-xs font-medium text-muted">{label}</span>
      {children}
    </label>
  );
}

export default function ContactForm() {
  const location = useLocation();
  // The homepage "What eats your team's week?" box passes its text here.
  const [form, setForm] = useState({ ...empty, message: location.state?.message || '' });
  const [status, setStatus] = useState('idle'); // idle | sending | success

  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    const webhookUrl = import.meta.env.VITE_WEBHOOK_CONTACT;
    const payload = { ...form, submittedAt: new Date().toISOString() };
    try {
      if (webhookUrl) {
        await fetch(webhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
      }
    } finally {
      setStatus('success');
      setForm(empty);
    }
  };

  if (status === 'success') {
    return (
      <div className="card p-10 md:p-14">
        <p className="inline-flex items-center gap-2 text-sm text-good font-medium">
          <span className="status-dot" aria-hidden="true" /> Message received
        </p>
        <h2 className="display text-4xl mt-5">Thank you. We’ll be in touch within 24 hours.</h2>
        <button type="button" onClick={() => setStatus('idle')} className="btn-ghost mt-8">
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <Field label="Full name *">
          <input name="fullName" value={form.fullName} onChange={onChange} required autoComplete="name" placeholder="Ada Okafor" className={field} />
        </Field>
        <Field label="Email *">
          <input type="email" name="email" value={form.email} onChange={onChange} required autoComplete="email" placeholder="ada@company.com" className={field} />
        </Field>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <Field label="Phone">
          <input type="tel" name="phone" value={form.phone} onChange={onChange} autoComplete="tel" placeholder="+234 800 000 0000" className={field} />
        </Field>
        <Field label="Company">
          <input name="company" value={form.company} onChange={onChange} autoComplete="organization" placeholder="Your Company Ltd" className={field} />
        </Field>
      </div>
      <Field label="Industry">
        <select name="industry" value={form.industry} onChange={onChange} className={field}>
          <option value="">Select your industry</option>
          {industries.map((i) => (
            <option key={i} value={i}>
              {i}
            </option>
          ))}
        </select>
      </Field>
      <Field label="What would you like to automate? *">
        <textarea
          name="message"
          value={form.message}
          onChange={onChange}
          required
          rows={6}
          placeholder="Tell us about your business and the work that eats your team’s week…"
          className={`${field} resize-y min-h-[140px]`}
        />
      </Field>
      <button type="submit" disabled={status === 'sending'} className="btn-primary py-4 text-base disabled:opacity-60">
        {status === 'sending' ? 'Sending…' : 'Send message'}
      </button>
    </form>
  );
}
