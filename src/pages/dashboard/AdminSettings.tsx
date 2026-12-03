import { CheckCircle2, Info } from 'lucide-react';
import { type FormEvent, useState } from 'react';
import { DashboardLayout } from '@/components/dashboard/DashboardLayout';

export function AdminSettings() {
  const [siteName, setSiteName] = useState('Career Path');
  const [contactEmail, setContactEmail] = useState('contact@careerpath.example');
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!siteName.trim() || !contactEmail.trim()) {
      setError('Both fields are required.');
      setSaved(false);
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(contactEmail)) {
      setError('Please enter a valid contact email.');
      setSaved(false);
      return;
    }
    setError('');
    setSaved(true);
    window.setTimeout(() => setSaved(false), 4000);
  };

  return (
    <DashboardLayout role="admin">
      <section className="rounded-2xl border border-career-ink/10 bg-career-white p-7 shadow-card md:p-9">
        <p className="eyebrow">Settings</p>
        <h1 className="mt-3 font-display text-3xl font-bold tracking-[-0.04em] text-career-ink">Platform settings</h1>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-career-slate md:text-base">Basic platform details shown across the public website. These demo settings are kept in the dashboard for now and will connect to real storage in a later phase.</p>
      </section>

      <div className="mt-5 grid gap-5 lg:grid-cols-[1fr_0.8fr] lg:items-start">
        <section className="rounded-2xl border border-career-ink/10 bg-career-white p-7">
          <h2 className="font-display text-xl font-bold text-career-ink">General</h2>
          <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
            <label className="block">
              <span className="field-label">Site name</span>
              <input className="input-base" value={siteName} onChange={(event) => setSiteName(event.target.value)} />
            </label>
            <label className="block">
              <span className="field-label">Contact email</span>
              <input className="input-base" type="email" value={contactEmail} onChange={(event) => setContactEmail(event.target.value)} />
            </label>
            {error && <p className="rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-800" role="alert">{error}</p>}
            {saved && <p className="flex items-start gap-2 rounded-xl bg-career-sage/20 px-4 py-3 text-sm font-medium text-career-ink" role="status"><CheckCircle2 size={18} className="mt-0.5 shrink-0" /> Settings saved.</p>}
            <button type="submit" className="min-h-12 rounded-xl bg-career-ink px-6 text-sm font-semibold text-career-paper transition-all hover:-translate-y-0.5 hover:bg-[#34464d]">Save settings</button>
          </form>
        </section>

        <section className="rounded-2xl bg-career-ink p-7 text-career-paper">
          <h2 className="flex items-center gap-2 font-display text-lg font-bold"><Info size={18} className="text-career-sage" /> About this demo</h2>
          <p className="mt-4 text-sm leading-7 text-career-paper/70">All dashboard data in this phase is demo data held in memory: students, counselors, appointments, career records and content items reset when the page reloads. The layout, rules and screens are production-ready for connecting to a real database in the next phase.</p>
          <p className="mt-4 text-sm leading-7 text-career-paper/70">Recommendations on the student side come only from predefined matching rules — no AI or automated profiling is involved.</p>
        </section>
      </div>
    </DashboardLayout>
  );
}
