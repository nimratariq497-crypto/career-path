import { Pencil, Plus, Search, Trash2, X } from 'lucide-react';
import { type FormEvent, useMemo, useState } from 'react';
import { DashboardLayout } from '@/components/dashboard/DashboardLayout';
import { careerCategories, careers as seedCareers, type Career, type CareerCategory } from '@/data/careers';

type CareerForm = {
  title: string;
  category: CareerCategory;
  shortDescription: string;
  overview: string;
  education: string;
  skills: string;
  abilities: string;
  responsibilities: string;
  opportunities: string;
};

const emptyForm: CareerForm = {
  title: '',
  category: 'Technology',
  shortDescription: '',
  overview: '',
  education: '',
  skills: '',
  abilities: '',
  responsibilities: '',
  opportunities: '',
};

const toForm = (career: Career): CareerForm => ({
  title: career.title,
  category: career.category,
  shortDescription: career.shortDescription,
  overview: career.overview,
  education: career.education,
  skills: career.skills.join(', '),
  abilities: career.abilities.join(', '),
  responsibilities: career.responsibilities.join(', '),
  opportunities: career.opportunities.join(', '),
});

const slugify = (title: string) => title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const toList = (value: string) => value.split(',').map((item) => item.trim()).filter(Boolean);

export function AdminCareers() {
  const [careers, setCareers] = useState<Career[]>(seedCareers);
  const [query, setQuery] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState<CareerForm>(emptyForm);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  const filtered = useMemo(() => careers.filter((career) => `${career.title} ${career.category}`.toLowerCase().includes(query.trim().toLowerCase())), [careers, query]);

  const flash = (message: string) => {
    setNotice(message);
    window.setTimeout(() => setNotice(''), 4000);
  };

  const openAdd = () => {
    setForm(emptyForm);
    setEditingId(null);
    setError('');
    setShowForm(true);
  };

  const openEdit = (career: Career) => {
    setForm(toForm(career));
    setEditingId(career.id);
    setError('');
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingId(null);
    setError('');
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!form.title.trim() || !form.shortDescription.trim() || !form.overview.trim() || !form.education.trim()) {
      setError('Title, category, summary, overview and education are required.');
      return;
    }
    if (toList(form.skills).length === 0) {
      setError('Add at least one skill (comma-separated).');
      return;
    }
    setError('');

    if (editingId) {
      setCareers((current) => current.map((career) => (
        career.id === editingId
          ? { ...career, ...form, skills: toList(form.skills), abilities: toList(form.abilities), responsibilities: toList(form.responsibilities), opportunities: toList(form.opportunities) }
          : career
      )));
      flash('Career record updated.');
    } else {
      setCareers((current) => [
        ...current,
        {
          id: slugify(form.title) || `career-${Date.now()}`,
          ...form,
          skills: toList(form.skills),
          abilities: toList(form.abilities),
          responsibilities: toList(form.responsibilities),
          opportunities: toList(form.opportunities),
          relatedIds: [],
        },
      ]);
      flash('Career record added.');
    }
    closeForm();
  };

  const deleteCareer = (id: string) => {
    setCareers((current) => current.filter((career) => career.id !== id));
    flash('Career record deleted.');
  };

  return (
    <DashboardLayout role="admin">
      <section className="rounded-2xl border border-career-ink/10 bg-career-white p-7 shadow-card md:p-9">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="eyebrow">Manage career information</p>
            <h1 className="mt-3 font-display text-3xl font-bold tracking-[-0.04em] text-career-ink">Career records</h1>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-career-slate md:text-base">Add, edit and delete the careers shown in the public career library. Changes here update what students browse.</p>
          </div>
          <button type="button" onClick={openAdd} className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-career-ink px-5 text-sm font-semibold text-career-paper transition-all hover:-translate-y-0.5 hover:bg-[#34464d]">
            <Plus size={17} /> Add career
          </button>
        </div>
      </section>

      {notice && <p role="status" className="mt-5 rounded-xl bg-career-sage/20 px-4 py-3 text-sm font-medium text-career-ink">{notice}</p>}

      {showForm && (
        <section className="mt-5 rounded-2xl border border-career-ink/10 bg-career-white p-7">
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-display text-xl font-bold text-career-ink">{editingId ? 'Edit career record' : 'New career record'}</h2>
            <button type="button" onClick={closeForm} className="rounded-lg p-2 text-career-slate transition-colors hover:bg-career-paper hover:text-career-ink" aria-label="Close form"><X size={18} /></button>
          </div>
          <form onSubmit={handleSubmit} className="mt-6 grid gap-5 sm:grid-cols-2" noValidate>
            <label className="block"><span className="field-label">Career title</span><input className="input-base" value={form.title} onChange={(event) => setForm({ ...form, title: event.target.value })} placeholder="e.g. Software Developer" /></label>
            <label className="block"><span className="field-label">Category</span><select className="input-base" value={form.category} onChange={(event) => setForm({ ...form, category: event.target.value as CareerCategory })}>{careerCategories.filter((item) => item !== 'All').map((item) => <option key={item}>{item}</option>)}</select></label>
            <label className="block sm:col-span-2"><span className="field-label">Short summary (shown on cards)</span><input className="input-base" value={form.shortDescription} onChange={(event) => setForm({ ...form, shortDescription: event.target.value })} placeholder="One sentence describing the career" /></label>
            <label className="block sm:col-span-2"><span className="field-label">Full overview</span><textarea className="input-base min-h-24 resize-y" value={form.overview} onChange={(event) => setForm({ ...form, overview: event.target.value })} placeholder="A fuller paragraph for the details page" /></label>
            <label className="block sm:col-span-2"><span className="field-label">Required education</span><input className="input-base" value={form.education} onChange={(event) => setForm({ ...form, education: event.target.value })} placeholder="Degrees, diplomas or training paths" /></label>
            <label className="block"><span className="field-label">Skills (comma-separated)</span><input className="input-base" value={form.skills} onChange={(event) => setForm({ ...form, skills: event.target.value })} placeholder="Problem solving, Programming" /></label>
            <label className="block"><span className="field-label">Abilities (comma-separated)</span><input className="input-base" value={form.abilities} onChange={(event) => setForm({ ...form, abilities: event.target.value })} placeholder="Teamwork, Precision" /></label>
            <label className="block"><span className="field-label">Responsibilities (comma-separated)</span><input className="input-base" value={form.responsibilities} onChange={(event) => setForm({ ...form, responsibilities: event.target.value })} placeholder="Write software, Test solutions" /></label>
            <label className="block"><span className="field-label">Opportunities (comma-separated)</span><input className="input-base" value={form.opportunities} onChange={(event) => setForm({ ...form, opportunities: event.target.value })} placeholder="Web applications, Product teams" /></label>
            {error && <p className="rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-800 sm:col-span-2" role="alert">{error}</p>}
            <div className="sm:col-span-2">
              <button type="submit" className="min-h-12 rounded-xl bg-career-ink px-6 text-sm font-semibold text-career-paper transition-all hover:-translate-y-0.5 hover:bg-[#34464d]">{editingId ? 'Save changes' : 'Add career'}</button>
            </div>
          </form>
        </section>
      )}

      <section className="mt-5">
        <label className="relative block max-w-xl">
          <span className="sr-only">Search careers</span>
          <Search size={19} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-career-slate" />
          <input value={query} onChange={(event) => setQuery(event.target.value)} className="input-base pl-12" type="search" placeholder="Search by title or category" />
        </label>

        <div className="mt-8 overflow-x-auto rounded-2xl border border-career-ink/10 bg-career-white">
          <table className="w-full min-w-[680px] text-left text-sm">
            <thead>
              <tr className="border-b border-career-ink/10 text-xs font-bold uppercase tracking-[0.1em] text-career-slate">
                <th className="px-6 py-4">Career</th>
                <th className="px-6 py-4">Category</th>
                <th className="px-6 py-4">Skills listed</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((career) => (
                <tr key={career.id} className="border-b border-career-ink/5 last:border-0">
                  <td className="px-6 py-4 font-semibold text-career-ink">{career.title}</td>
                  <td className="px-6 py-4"><span className="rounded-full bg-career-paper px-3 py-1 text-[11px] font-bold uppercase tracking-[0.1em] text-career-slate">{career.category}</span></td>
                  <td className="px-6 py-4 text-career-slate">{career.skills.length}</td>
                  <td className="px-6 py-4">
                    <div className="flex justify-end gap-2">
                      <button type="button" onClick={() => openEdit(career)} className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-career-ink/15 bg-career-white px-3 text-xs font-bold text-career-ink transition-colors hover:border-career-ink/30" aria-label={`Edit ${career.title}`}>
                        <Pencil size={13} /> Edit
                      </button>
                      <button type="button" onClick={() => deleteCareer(career.id)} className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-red-200 bg-career-white px-3 text-xs font-bold text-red-800 transition-colors hover:bg-red-50" aria-label={`Delete ${career.title}`}>
                        <Trash2 size={13} /> Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && <p className="px-6 py-10 text-center text-sm text-career-slate">No careers match that search.</p>}
        </div>
      </section>
    </DashboardLayout>
  );
}
