import { CalendarDays, CheckCircle2, Clock3, Monitor, XCircle } from 'lucide-react';
import { type FormEvent, useEffect, useState } from 'react';
import { DashboardLayout } from '@/components/dashboard/DashboardLayout';
import { fetchCounselors, fetchMyAppointments, insertAppointment, updateAppointmentStatus } from '@/lib/db';
import { supabase, DEMO_STUDENT_ID } from '@/lib/supabase';
import type { AppointmentStatus } from '@/data/dashboard';

const statusStyles: Record<AppointmentStatus, string> = {
  pending: 'bg-amber-50 text-amber-800',
  accepted: 'bg-career-sage/25 text-career-ink',
  completed: 'bg-career-slate/15 text-career-ink',
  declined: 'bg-red-50 text-red-800',
  cancelled: 'bg-career-paper text-career-slate',
};

type CounselorOption = { id: string; name: string; specialisation: string; status: string };

type Loaded = { state: 'loading' } | { state: 'error'; message: string } | { state: 'ready' };

type RequestForm = { counselorId: string; topic: string; preferredDate: string; preferredSlot: string; mode: string; note: string };

const initialRequest: RequestForm = { counselorId: '', topic: '', preferredDate: '', preferredSlot: '', mode: 'In person', note: '' };

type AppointmentView = {
  id: string;
  status: AppointmentStatus;
  topic: string;
  counselorName: string;
  preferredDate: string;
  preferredSlot: string;
  mode: string;
  note: string;
};

export function StudentCounseling() {
  const [counselors, setCounselors] = useState<CounselorOption[]>([]);
  const [appointments, setAppointments] = useState<AppointmentView[]>([]);
  const [form, setForm] = useState<RequestForm>(initialRequest);
  const [loaded, setLoaded] = useState<Loaded>({ state: 'loading' });
  const [sending, setSending] = useState(false);
  const [cancellingId, setCancellingId] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  useEffect(() => {
    let alive = true;
    Promise.all([fetchMyAppointments(DEMO_STUDENT_ID), fetchCounselors()])
      .then(([rows, counselorRows]) => {
        if (!alive) return;
        setAppointments(
          rows.map((row) => ({
            id: row.id,
            status: row.status as AppointmentStatus,
            topic: row.topic,
            counselorName: row.counselors?.name ?? 'Counselor',
            preferredDate: new Date(row.preferred_date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
            preferredSlot: row.preferred_slot,
            mode: row.mode,
            note: row.note,
          })),
        );
        setCounselors(counselorRows);
        setForm((current) => ({ ...current, counselorId: counselorRows[0]?.id ?? '' }));
        setLoaded({ state: 'ready' });
      })
      .catch((loadError: Error) => alive && setLoaded({ state: 'error', message: loadError.message }));
    return () => {
      alive = false;
    };
  }, []);

  const cancelAppointment = async (id: string) => {
    const previous = appointments;
    setCancellingId(id);
    try {
      await updateAppointmentStatus(id, 'cancelled');
      setAppointments((current) => current.map((item) => (item.id === id ? { ...item, status: 'cancelled' } : item)));
    } catch {
      setAppointments(previous);
      setError('Could not cancel this request. Please try again.');
      window.setTimeout(() => setError(''), 4000);
    } finally {
      setCancellingId('');
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!form.counselorId || !form.topic.trim() || !form.preferredDate || !form.preferredSlot) {
      setError('Please choose a counselor, topic, date and time slot.');
      setSent(false);
      return;
    }
    setError('');
    setSending(true);
    try {
      const nextNumber = await fetchNextNumber();
      await insertAppointment({
        student_id: DEMO_STUDENT_ID,
        counselor_id: form.counselorId,
        topic: form.topic.trim(),
        preferred_date: form.preferredDate,
        preferred_slot: form.preferredSlot,
        mode: form.mode,
        note: form.note.trim(),
        request_number: nextNumber,
      });
      const rows = await fetchMyAppointments(DEMO_STUDENT_ID);
      setAppointments(
        rows.map((row) => ({
          id: row.id,
          status: row.status as AppointmentStatus,
          topic: row.topic,
          counselorName: row.counselors?.name ?? 'Counselor',
          preferredDate: new Date(row.preferred_date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
          preferredSlot: row.preferred_slot,
          mode: row.mode,
          note: row.note,
        })),
      );
      setSent(true);
      setForm({ ...initialRequest, counselorId: form.counselorId });
    } catch {
      setError('Could not send your request. Please try again.');
      setSent(false);
    } finally {
      setSending(false);
    }
  };

  async function fetchNextNumber(): Promise<number> {
    const { data, error: rpcError } = await supabase.rpc('next_appointment_request_number');
    if (rpcError) throw rpcError;
    return Number(data);
  }

  const canCancel = (status: AppointmentStatus) => status === 'pending' || status === 'accepted';

  return (
    <DashboardLayout role="student">
      <section className="rounded-2xl border border-career-ink/10 bg-career-white p-7 shadow-card md:p-9">
        <p className="eyebrow">Counseling</p>
        <h1 className="mt-3 font-display text-3xl font-bold tracking-[-0.04em] text-career-ink">Counseling appointments</h1>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-career-slate md:text-base">Request a session with a counselor, track your requests and prepare ahead. Bring your saved careers and assessment results to make the session count.</p>
      </section>

      {loaded.state === 'loading' && <p className="mt-5 text-sm text-career-slate">Loading your appointments…</p>}

      {loaded.state === 'error' && (
        <p role="alert" className="mt-5 rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-800">We could not load your appointments: {loaded.message}</p>
      )}

      {loaded.state === 'ready' && (
        <div className="mt-5 grid gap-5 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
          <section className="rounded-2xl border border-career-ink/10 bg-career-white p-7">
            <h2 className="font-display text-xl font-bold text-career-ink">Your appointments</h2>
            <div className="mt-6 space-y-4">
              {appointments.map((appointment) => (
                <article key={appointment.id} className="rounded-xl border border-career-ink/10 bg-career-paper p-5">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="font-semibold text-career-ink">{appointment.topic}</p>
                      <p className="mt-1 text-xs text-career-slate">with {appointment.counselorName}</p>
                    </div>
                    <span className={`rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-[0.1em] ${statusStyles[appointment.status]}`}>{appointment.status}</span>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-career-slate">
                    <span className="inline-flex items-center gap-1.5"><CalendarDays size={13} /> {appointment.preferredDate}</span>
                    <span className="inline-flex items-center gap-1.5"><Clock3 size={13} /> {appointment.preferredSlot}</span>
                    <span className="inline-flex items-center gap-1.5"><Monitor size={13} /> {appointment.mode}</span>
                  </div>
                  {appointment.note && <p className="mt-3 border-t border-career-ink/10 pt-3 text-xs leading-6 text-career-slate">{appointment.note}</p>}
                  {canCancel(appointment.status) && (
                    <button type="button" onClick={() => cancelAppointment(appointment.id)} disabled={cancellingId === appointment.id} className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-red-800 underline underline-offset-4 disabled:opacity-50">
                      <XCircle size={13} /> {cancellingId === appointment.id ? 'Cancelling…' : 'Cancel request'}
                    </button>
                  )}
                </article>
              ))}
              {appointments.length === 0 && <p className="text-sm text-career-slate">No appointments yet — send your first request using the form.</p>}
            </div>
          </section>

          <section className="rounded-2xl border border-career-ink/10 bg-career-white p-7">
            <h2 className="font-display text-xl font-bold text-career-ink">Request an appointment</h2>
            <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
              <label className="block">
                <span className="field-label">Counselor</span>
                <select className="input-base" value={form.counselorId} onChange={(event) => setForm({ ...form, counselorId: event.target.value })}>
                  {counselors.map((counselor) => (
                    <option key={counselor.id} value={counselor.id} disabled={counselor.status === 'On leave'}>
                      {counselor.name} — {counselor.specialisation}{counselor.status === 'On leave' ? ' (on leave)' : ''}
                    </option>
                  ))}
                </select>
              </label>
              <label className="block">
                <span className="field-label">What would you like to discuss?</span>
                <input className="input-base" value={form.topic} onChange={(event) => setForm({ ...form, topic: event.target.value })} placeholder="e.g. Comparing two career paths" />
              </label>
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block">
                  <span className="field-label">Preferred date</span>
                  <input className="input-base" type="date" value={form.preferredDate} onChange={(event) => setForm({ ...form, preferredDate: event.target.value })} />
                </label>
                <label className="block">
                  <span className="field-label">Preferred slot</span>
                  <select className="input-base" value={form.preferredSlot} onChange={(event) => setForm({ ...form, preferredSlot: event.target.value })}>
                    <option value="">Select a slot</option>
                    <option>09:00 – 09:45</option>
                    <option>10:00 – 10:45</option>
                    <option>11:00 – 11:45</option>
                    <option>13:00 – 13:45</option>
                  </select>
                </label>
              </div>
              <label className="block">
                <span className="field-label">Session mode</span>
                <div className="grid grid-cols-2 gap-2">
                  {['In person', 'Online'].map((mode) => (
                    <button type="button" key={mode} onClick={() => setForm({ ...form, mode })} className={`rounded-xl border px-3 py-3 text-xs font-bold transition-colors ${form.mode === mode ? 'border-career-ink bg-career-ink text-career-paper' : 'border-career-ink/10 bg-career-paper text-career-slate hover:border-career-ink/25'}`}>{mode}</button>
                  ))}
                </div>
              </label>
              <label className="block">
                <span className="field-label">Note for the counselor (optional)</span>
                <textarea className="input-base min-h-24 resize-y" value={form.note} onChange={(event) => setForm({ ...form, note: event.target.value })} placeholder="Anything the counselor should prepare for" />
              </label>
              {error && <p className="rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-800" role="alert">{error}</p>}
              {sent && <p className="flex items-start gap-2 rounded-xl bg-career-sage/20 px-4 py-3 text-sm font-medium text-career-ink" role="status"><CheckCircle2 size={18} className="mt-0.5 shrink-0" /> Request sent — the counselor will accept or decline it soon.</p>}
              <button type="submit" disabled={sending} className="min-h-12 w-full rounded-xl bg-career-ink px-5 text-sm font-semibold text-career-paper transition-all hover:-translate-y-0.5 hover:bg-[#34464d] disabled:opacity-60 disabled:hover:translate-y-0">{sending ? 'Sending…' : 'Send request'}</button>
            </form>
          </section>
        </div>
      )}
    </DashboardLayout>
  );
}
