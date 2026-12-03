import { Mail, Plus, Search, Trash2 } from 'lucide-react';
import { type FormEvent, useMemo, useState } from 'react';
import { DashboardLayout } from '@/components/dashboard/DashboardLayout';
import { demoCounselors, type CounselorRecord } from '@/data/dashboard';

export function AdminCounselors() {
  const [counselors, setCounselors] = useState<CounselorRecord[]>(demoCounselors);
  const [query, setQuery] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [notice, setNotice] = useState('');
  const [form, setForm] = useState({ name: '', email: '', specialisation: '', office: '', availability: '' });
  const [error, setError] = useState('');

  const filtered = useMemo(() => counselors.filter((counselor) => {
    const searchable = `${counselor.name} ${counselor.email} ${counselor.specialisation}`.toLowerCase();
    return searchable.includes(query.trim().toLowerCase());
  }), [counselors, query]);

  const flash = (message: string) => {
    setNotice(message);
    window.setTimeout(() => setNotice(''), 4000);
  };

  const removeCounselor = (id: string) => {
    setCounselors((current) => current.filter((counselor) => counselor.id !== id));
    flash('Counselor record removed.');
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.specialisation.trim()) {
      setError('Name, email and specialisation are required.');
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setCounselors((current) => [...current, { ...form, id: `c${Date.now()}`, status: 'Available' }]);
    setForm({ name: '', email: '', specialisation: '', office: '', availability: '' });
    setShowForm(false);
    flash('Counselor added.');
  };

  return (
    <DashboardLayout role="admin">
      <section className="rounded-2xl border border-career-ink/10 bg-career-white p-7 shadow-card md:p-9">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="eyebrow">Manage counselors</p>
            <h1 className="mt-3 font-display text-3xl font-bold tracking-[-0.04em] text-career-ink">Counselor accounts</h1>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-career-slate md:text-base">Add new counselors, check availability and remove records that are no longer active.</p>
          </div>
          <button type="button" onClick={() => setShowForm((open) => !open)} className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-career-ink px-5 text-sm font-semibold text-career-paper transition-all hover:-translate-y-0.5 hover:bg-[#34464d]">
            <Plus size={17} /> {showForm ? 'Close form' : 'Add counselor'}
          </button>
        </div>
      </section>

      {notice && <p role="status" className="mt-5 rounded-xl bg-career-sage/20 px-4 py-3 text-sm font-medium text-career-ink">{notice}</p>}

      {showForm && (
        <section className="mt-5 rounded-2xl border border-career-ink/10 bg-career-white p-7">
          <h2 className="font-display text-xl font-bold text-career-ink">New counselor</h2>
          <form onSubmit={handleSubmit} className="mt-6 grid gap-5 sm:grid-cols-2" noValidate>
            <label className="block"><span className="field-label">Full name</span><input className="input-base" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} placeholder="e.g. Dr. Sara Idris" /></label>
            <label className="block"><span className="field-label">Email address</span><input className="input-base" type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} placeholder="sara.idris@careerpath.example" /></label>
            <label className="block"><span className="field-label">Specialisation</span><input className="input-base" value={form.specialisation} onChange={(event) => setForm({ ...form, specialisation: event.target.value })} placeholder="e.g. Healthcare & Education paths" /></label>
            <label className="block"><span className="field-label">Office</span><input className="input-base" value={form.office} onChange={(event) => setForm({ ...form, office: event.target.value })} placeholder="Guidance centre, Room 212" /></label>
            <label className="block sm:col-span-2"><span className="field-label">Availability</span><input className="input-base" value={form.availability} onChange={(event) => setForm({ ...form, availability: event.target.value })} placeholder="e.g. Sun – Thu, 9:00 – 14:00" /></label>
            {error && <p className="rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-800 sm:col-span-2" role="alert">{error}</p>}
            <div className="sm:col-span-2">
              <button type="submit" className="min-h-12 rounded-xl bg-career-ink px-6 text-sm font-semibold text-career-paper transition-all hover:-translate-y-0.5 hover:bg-[#34464d]">Save counselor</button>
            </div>
          </form>
        </section>
      )}

      <section className="mt-5">
        <label className="relative block max-w-xl">
          <span className="sr-only">Search counselors</span>
          <Search size={19} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-career-slate" />
          <input value={query} onChange={(event) => setQuery(event.target.value)} className="input-base pl-12" type="search" placeholder="Search by name, email or specialisation" />
        </label>

        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((counselor) => (
            <article key={counselor.id} className="card-lift flex h-full flex-col rounded-2xl border border-career-ink/10 bg-career-white p-6">
              <div className="flex items-start justify-between gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-career-ink font-display text-base font-bold text-career-paper">{counselor.name.replace('Dr. ', '').replace('Mr. ', '').replace('Ms. ', '').charAt(0)}</span>
                <span className={`rounded-full px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.1em] ${counselor.status === 'Available' ? 'bg-career-sage/25 text-career-ink' : 'bg-career-paper text-career-slate'}`}>{counselor.status}</span>
              </div>
              <h2 className="mt-4 font-display text-lg font-bold text-career-ink">{counselor.name}</h2>
              <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-career-slate"><Mail size={12} /> {counselor.email}</p>
              <div className="mt-4 space-y-2 border-t border-career-ink/10 pt-4 text-sm">
                <p><span className="font-semibold text-career-ink">Focus:</span> <span className="text-career-slate">{counselor.specialisation}</span></p>
                <p><span className="font-semibold text-career-ink">Office:</span> <span className="text-career-slate">{counselor.office}</span></p>
                <p><span className="font-semibold text-career-ink">Hours:</span> <span className="text-career-slate">{counselor.availability}</span></p>
              </div>
              <div className="mt-auto pt-5">
                <button type="button" onClick={() => removeCounselor(counselor.id)} className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-red-200 bg-career-white px-3 text-xs font-bold text-red-800 transition-colors hover:bg-red-50" aria-label={`Remove ${counselor.name}`}>
                  <Trash2 size={13} /> Remove
                </button>
              </div>
            </article>
          ))}
        </div>
        {filtered.length === 0 && <p className="mt-8 rounded-2xl border border-dashed border-career-ink/20 bg-career-white px-6 py-12 text-center text-sm text-career-slate">No counselors match that search.</p>}
      </section>
    </DashboardLayout>
  );
}
