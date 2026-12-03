import { CalendarDays, CheckCircle2, Clock3, Monitor, XCircle } from 'lucide-react';
import { type FormEvent, useState } from 'react';
import { DashboardLayout } from '@/components/dashboard/DashboardLayout';
import { demoAppointments, demoCounselors, type AppointmentStatus } from '@/data/dashboard';

const statusStyles: Record<AppointmentStatus, string> = {
  pending: 'bg-amber-50 text-amber-800',
  accepted: 'bg-career-sage/25 text-career-ink',
  completed: 'bg-career-slate/15 text-career-ink',
  declined: 'bg-red-50 text-red-800',
  cancelled: 'bg-career-paper text-career-slate',
};

type RequestForm = { counselorId: string; topic: string; preferredDate: string; preferredSlot: string; mode: string; note: string };

const initialRequest: RequestForm = { counselorId: demoCounselors[0]?.id ?? '', topic: '', preferredDate: '', preferredSlot: '', mode: 'In person', note: '' };

export function StudentCounseling() {
  const [appointments, setAppointments] = useState(demoAppointments);
  const [form, setForm] = useState<RequestForm>(initialRequest);
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const myAppointments = appointments.filter((item) => item.studentId === 'st1');
  const canCancel = (status: AppointmentStatus) => status === 'pending' || status === 'accepted';

  const cancelAppointment = (id: string) => {
    setAppointments((current) => current.map((item) => (item.id === id ? { ...item, status: 'cancelled' } : item)));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!form.counselorId || !form.topic.trim() || !form.preferredDate || !form.preferredSlot) {
      setError('Please choose a counselor, topic, date and time slot.');
      setSent(false);
      return;
    }
    setError('');
    setSent(true);
    setForm(initialRequest);
  };

  return (
    <DashboardLayout role="student">
      <section className="rounded-2xl border border-career-ink/10 bg-career-white p-7 shadow-card md:p-9">
        <p className="eyebrow">Counseling</p>
        <h1 className="mt-3 font-display text-3xl font-bold tracking-[-0.04em] text-career-ink">Counseling appointments</h1>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-career-slate md:text-base">Request a session with a counselor, track your requests and prepare ahead. Bring your saved careers and assessment results to make the session count.</p>
      </section>

      <div className="mt-5 grid gap-5 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
        <section className="rounded-2xl border border-career-ink/10 bg-career-white p-7">
          <h2 className="font-display text-xl font-bold text-career-ink">Your appointments</h2>
          <div className="mt-6 space-y-4">
            {myAppointments.map((appointment) => (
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
                  <button type="button" onClick={() => cancelAppointment(appointment.id)} className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-red-800 underline underline-offset-4">
                    <XCircle size={13} /> Cancel request
                  </button>
                )}
              </article>
            ))}
            {myAppointments.length === 0 && <p className="text-sm text-career-slate">No appointments yet — send your first request using the form.</p>}
          </div>
        </section>

        <section className="rounded-2xl border border-career-ink/10 bg-career-white p-7">
          <h2 className="font-display text-xl font-bold text-career-ink">Request an appointment</h2>
          <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
            <label className="block">
              <span className="field-label">Counselor</span>
              <select className="input-base" value={form.counselorId} onChange={(event) => setForm({ ...form, counselorId: event.target.value })}>
                {demoCounselors.map((counselor) => (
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
            <button type="submit" className="min-h-12 w-full rounded-xl bg-career-ink px-5 text-sm font-semibold text-career-paper transition-all hover:-translate-y-0.5 hover:bg-[#34464d]">Send request</button>
          </form>
        </section>
      </div>
    </DashboardLayout>
  );
}
