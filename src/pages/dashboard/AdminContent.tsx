import { FileText, Pencil, Plus, Trash2 } from 'lucide-react';
import { type FormEvent, useState } from 'react';
import { DashboardLayout } from '@/components/dashboard/DashboardLayout';
import { demoContent, type ContentItem, type ContentType } from '@/data/dashboard';

export function AdminContent() {
  const [items, setItems] = useState<ContentItem[]>(demoContent);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState<{ title: string; type: ContentType }>({ title: '', type: 'Page text' });
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  const flash = (message: string) => {
    setNotice(message);
    window.setTimeout(() => setNotice(''), 4000);
  };

  const openAdd = () => {
    setForm({ title: '', type: 'Page text' });
    setEditingId(null);
    setError('');
    setShowForm(true);
  };

  const openEdit = (item: ContentItem) => {
    setForm({ title: item.title, type: item.type });
    setEditingId(item.id);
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
    if (!form.title.trim()) {
      setError('Give this content item a title.');
      return;
    }
    setError('');
    if (editingId) {
      setItems((current) => current.map((item) => (item.id === editingId ? { ...item, title: form.title, type: form.type, lastEdited: 'Dec 03, 2026' } : item)));
      flash('Content item updated.');
    } else {
      setItems((current) => [...current, { id: `ct${Date.now()}`, title: form.title, type: form.type, lastEdited: 'Dec 03, 2026', status: 'Draft' }]);
      flash('Content item created as a draft.');
    }
    closeForm();
  };

  const toggleStatus = (id: string) => {
    setItems((current) => current.map((item) => (item.id === id ? { ...item, status: item.status === 'Published' ? 'Draft' : 'Published' } : item)));
    flash('Status changed.');
  };

  const deleteItem = (id: string) => {
    setItems((current) => current.filter((item) => item.id !== id));
    flash('Content item deleted.');
  };

  return (
    <DashboardLayout role="admin">
      <section className="rounded-2xl border border-career-ink/10 bg-career-white p-7 shadow-card md:p-9">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="eyebrow">Manage website content</p>
            <h1 className="mt-3 font-display text-3xl font-bold tracking-[-0.04em] text-career-ink">Content items</h1>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-career-slate md:text-base">Page text blocks, announcements and blog entries. Publish or unpublish anything, or edit a title before it goes live.</p>
          </div>
          <button type="button" onClick={openAdd} className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-career-ink px-5 text-sm font-semibold text-career-paper transition-all hover:-translate-y-0.5 hover:bg-[#34464d]">
            <Plus size={17} /> Add content
          </button>
        </div>
      </section>

      {notice && <p role="status" className="mt-5 rounded-xl bg-career-sage/20 px-4 py-3 text-sm font-medium text-career-ink">{notice}</p>}

      {showForm && (
        <section className="mt-5 rounded-2xl border border-career-ink/10 bg-career-white p-7">
          <h2 className="font-display text-xl font-bold text-career-ink">{editingId ? 'Edit content item' : 'New content item'}</h2>
          <form onSubmit={handleSubmit} className="mt-6 grid gap-5 sm:grid-cols-2" noValidate>
            <label className="block sm:col-span-2"><span className="field-label">Title</span><input className="input-base" value={form.title} onChange={(event) => setForm({ ...form, title: event.target.value })} placeholder="e.g. Contact — office hours block" /></label>
            <label className="block"><span className="field-label">Type</span><select className="input-base" value={form.type} onChange={(event) => setForm({ ...form, type: event.target.value as ContentType })}><option>Page text</option><option>Announcement</option><option>Blog post</option></select></label>
            {error && <p className="rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-800 sm:col-span-2" role="alert">{error}</p>}
            <div className="sm:col-span-2">
              <button type="submit" className="min-h-12 rounded-xl bg-career-ink px-6 text-sm font-semibold text-career-paper transition-all hover:-translate-y-0.5 hover:bg-[#34464d]">{editingId ? 'Save changes' : 'Create draft'}</button>
            </div>
          </form>
        </section>
      )}

      <section className="mt-5 space-y-4">
        {items.map((item) => (
          <article key={item.id} className="flex flex-col gap-4 rounded-2xl border border-career-ink/10 bg-career-white p-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex min-w-0 items-start gap-4">
              <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${item.status === 'Published' ? 'bg-career-sage/25 text-career-ink' : 'bg-career-paper text-career-slate'}`}><FileText size={18} /></span>
              <div className="min-w-0">
                <p className="truncate font-semibold text-career-ink">{item.title}</p>
                <p className="mt-0.5 text-xs text-career-slate">{item.type} · edited {item.lastEdited}</p>
              </div>
            </div>
            <div className="flex shrink-0 flex-wrap items-center gap-2">
              <button type="button" onClick={() => toggleStatus(item.id)} className={`min-h-9 rounded-lg px-3 text-xs font-bold uppercase tracking-[0.1em] transition-colors ${item.status === 'Published' ? 'bg-career-sage/25 text-career-ink hover:bg-career-sage/40' : 'bg-career-paper text-career-slate hover:bg-career-slate/10'}`}>{item.status}</button>
              <button type="button" onClick={() => openEdit(item)} className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-career-ink/15 bg-career-white px-3 text-xs font-bold text-career-ink transition-colors hover:border-career-ink/30" aria-label={`Edit ${item.title}`}>
                <Pencil size={13} /> Edit
              </button>
              <button type="button" onClick={() => deleteItem(item.id)} className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-red-200 bg-career-white px-3 text-xs font-bold text-red-800 transition-colors hover:bg-red-50" aria-label={`Delete ${item.title}`}>
                <Trash2 size={13} /> Delete
              </button>
            </div>
          </article>
        ))}
        {items.length === 0 && <p className="rounded-2xl border border-dashed border-career-ink/20 bg-career-white px-6 py-12 text-center text-sm text-career-slate">No content items yet.</p>}
      </section>
    </DashboardLayout>
  );
}
