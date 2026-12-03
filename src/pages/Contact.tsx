import { CheckCircle2, Mail, MapPin, Send } from 'lucide-react';
import { type FormEvent, useState } from 'react';
import { Link } from 'react-router-dom';
import { PageIntro } from '@/components/PageIntro';

type ContactForm = { name: string; email: string; subject: string; message: string };

const initialForm: ContactForm = { name: '', email: '', subject: '', message: '' };

export function Contact() {
  const [form, setForm] = useState<ContactForm>(initialForm);
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.subject.trim() || !form.message.trim()) {
      setError('Please complete all fields before sending your message.');
      setSent(false);
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      setError('Please enter a valid email address.');
      setSent(false);
      return;
    }
    setError('');
    setSent(true);
    setForm(initialForm);
  };

  return (
    <main>
      <PageIntro eyebrow="We are here to help" title="Have a question about your next step?" description="Send a message and we will get back to you as soon as possible." />
      <section className="section-space bg-career-paper"><div className="container-shell grid gap-8 lg:grid-cols-[1fr_0.42fr] lg:items-start"><div className="rounded-2xl border border-career-ink/10 bg-career-white p-7 shadow-card md:p-9"><div className="flex items-start justify-between gap-6"><div><p className="eyebrow">Send a message</p><h2 className="mt-3 font-display text-2xl font-bold tracking-[-0.035em] text-career-ink">We would like to hear from you.</h2></div><span className="hidden h-11 w-11 items-center justify-center rounded-xl bg-career-sage/20 text-career-ink sm:flex"><Send size={20} /></span></div><form onSubmit={handleSubmit} className="mt-8 space-y-5" noValidate><div className="grid gap-5 sm:grid-cols-2"><label className="block"><span className="field-label">Full name</span><input className="input-base" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} placeholder="Your full name" /></label><label className="block"><span className="field-label">Email address</span><input className="input-base" type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} placeholder="you@example.com" /></label></div><label className="block"><span className="field-label">Subject</span><input className="input-base" value={form.subject} onChange={(event) => setForm({ ...form, subject: event.target.value })} placeholder="How can we help?" /></label><label className="block"><span className="field-label">Message</span><textarea className="input-base min-h-36 resize-y" value={form.message} onChange={(event) => setForm({ ...form, message: event.target.value })} placeholder="Write your message here" /></label>{error && <p className="rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-800" role="alert">{error}</p>}{sent && <p className="flex items-start gap-2 rounded-xl bg-career-sage/20 px-4 py-3 text-sm font-medium text-career-ink" role="status"><CheckCircle2 size={18} className="mt-0.5 shrink-0" /> Thanks — your message has been received. We will get back to you soon.</p>}<button type="submit" className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-career-ink px-5 text-sm font-semibold text-career-paper transition-all hover:-translate-y-0.5 hover:bg-[#34464d] sm:w-auto">Send message <Send size={17} /></button></form></div><aside className="space-y-5"><div className="rounded-2xl bg-career-ink p-7 text-career-paper"><p className="eyebrow text-career-sage">Contact details</p><div className="mt-7 space-y-6"><div className="flex gap-4"><Mail size={20} className="mt-0.5 shrink-0 text-career-sage" /><div><p className="text-sm font-bold">Email</p><p className="mt-1 text-sm leading-6 text-career-paper/60">contact@careerpath.example<br /></p></div></div><div className="flex gap-4"><MapPin size={20} className="mt-0.5 shrink-0 text-career-sage" /><div><p className="text-sm font-bold">Location</p><p className="mt-1 text-sm leading-6 text-career-paper/60">University guidance centre<br /><span className="text-xs">Location placeholder</span></p></div></div></div></div><div className="rounded-2xl border border-career-ink/10 bg-career-white p-7"><p className="eyebrow">Before you write</p><h2 className="mt-4 font-display text-xl font-bold text-career-ink">Looking for career information?</h2><p className="mt-3 text-sm leading-6 text-career-slate">You may find a helpful starting point in the career library and guidance notes.</p><div className="mt-5 flex flex-wrap gap-3"><Link to="/careers" className="text-sm font-bold text-career-ink underline underline-offset-4">Browse careers</Link><Link to="/blog" className="text-sm font-bold text-career-ink underline underline-offset-4">Read the blog</Link></div></div></aside></div></section>
    </main>
  );
}
