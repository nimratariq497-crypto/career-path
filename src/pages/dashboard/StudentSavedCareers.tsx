import { Heart, Trash2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { DashboardLayout } from '@/components/dashboard/DashboardLayout';
import { careers } from '@/data/careers';
import { fetchSavedCareers, removeSavedCareer } from '@/lib/db';
import { DEMO_STUDENT_ID } from '@/lib/supabase';
import type { SavedCareer } from '@/data/dashboard';

type Loaded = { state: 'loading' } | { state: 'error'; message: string } | { state: 'ready'; items: SavedCareer[] };

export function StudentSavedCareers() {
  const [loaded, setLoaded] = useState<Loaded>({ state: 'loading' });
  const [removedId, setRemovedId] = useState('');
  const [removingId, setRemovingId] = useState('');

  useEffect(() => {
    let alive = true;
    fetchSavedCareers(DEMO_STUDENT_ID)
      .then((rows) => {
        if (!alive) return;
        setLoaded({
          state: 'ready',
          items: rows.map((row) => ({
            careerId: row.career_id,
            note: row.note,
            savedAt: new Date(row.saved_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
          })),
        });
      })
      .catch((error: Error) => alive && setLoaded({ state: 'error', message: error.message }));
    return () => {
      alive = false;
    };
  }, []);

  const removeCareer = async (careerId: string) => {
    const items = loaded.state === 'ready' ? loaded.items : [];
    setRemovingId(careerId);
    try {
      await removeSavedCareer(DEMO_STUDENT_ID, careerId);
      setLoaded({ state: 'ready', items: items.filter((item) => item.careerId !== careerId) });
      setRemovedId(careerId);
      window.setTimeout(() => setRemovedId(''), 4000);
    } catch (error) {
      alert('Could not remove this career. Please try again.');
    } finally {
      setRemovingId('');
    }
  };

  const saved = loaded.state === 'ready' ? loaded.items : [];

  return (
    <DashboardLayout role="student">
      <section className="rounded-2xl border border-career-ink/10 bg-career-white p-7 shadow-card md:p-9">
        <p className="eyebrow">Saved careers</p>
        <h1 className="mt-3 font-display text-3xl font-bold tracking-[-0.04em] text-career-ink">Your shortlist</h1>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-career-slate md:text-base">Careers you have bookmarked while exploring. Keep two or three options on this list so you can compare education requirements side by side.</p>
      </section>

      {removedId && (
        <p role="status" className="mt-5 rounded-xl bg-career-sage/20 px-4 py-3 text-sm font-medium text-career-ink">Career removed from your saved list.</p>
      )}

      {loaded.state === 'loading' && (
        <p className="mt-5 text-sm text-career-slate">Loading your saved careers…</p>
      )}

      {loaded.state === 'error' && (
        <p role="alert" className="mt-5 rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-800">We could not load your saved careers: {loaded.message}</p>
      )}

      {loaded.state === 'ready' && saved.length === 0 ? (
        <section className="mt-5 rounded-2xl border border-dashed border-career-ink/20 bg-career-white px-6 py-16 text-center">
          <Heart size={28} className="mx-auto text-career-slate" />
          <h2 className="mt-5 font-display text-xl font-bold text-career-ink">Nothing saved yet</h2>
          <p className="mt-2 text-sm text-career-slate">Browse the career library and save the paths you want to compare.</p>
          <Link to="/dashboard/student/explore" className="mt-5 inline-block text-sm font-bold text-career-ink underline underline-offset-4">Explore careers</Link>
        </section>
      ) : (
        loaded.state === 'ready' && (
          <div className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {saved.map((item) => {
              const career = careers.find((entry) => entry.id === item.careerId);
              if (!career) return null;
              return (
                <article key={item.careerId} className="card-lift flex h-full flex-col rounded-2xl border border-career-ink/10 bg-career-white p-6">
                  <div className="flex items-start justify-between gap-3">
                    <span className="rounded-full bg-career-paper px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-career-slate">{career.category}</span>
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-career-sage/25 text-career-ink"><Heart size={16} /></span>
                  </div>
                  <h2 className="mt-4 font-display text-lg font-bold text-career-ink">{career.title}</h2>
                  <p className="mt-2 text-sm leading-6 text-career-slate">{item.note}</p>
                  <div className="mt-4 space-y-2 border-t border-career-ink/10 pt-4 text-sm">
                    <p><span className="font-semibold text-career-ink">Education:</span> <span className="text-career-slate">{career.education}</span></p>
                    <p className="text-xs text-career-slate/75">Saved {item.savedAt}</p>
                  </div>
                  <div className="mt-auto flex items-center justify-between gap-3 pt-5">
                    <Link to={`/careers/${career.id}`} className="text-sm font-bold text-career-ink underline underline-offset-4">View details</Link>
                    <button type="button" onClick={() => removeCareer(career.id)} disabled={removingId === career.id} className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-xs font-semibold text-career-slate transition-colors hover:bg-red-50 hover:text-red-800 disabled:opacity-50" aria-label={`Remove ${career.title} from saved careers`}>
                      <Trash2 size={14} /> {removingId === career.id ? 'Removing…' : 'Remove'}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )
      )}
    </DashboardLayout>
  );
}
