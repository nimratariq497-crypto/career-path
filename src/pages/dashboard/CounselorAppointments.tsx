import { CalendarCheck2, CalendarDays, Eye, XCircle } from 'lucide-react';
import { useEffect, useState } from 'react';
import { DashboardLayout } from '@/components/dashboard/DashboardLayout';
import { fetchCounselorAppointments, updateAppointmentStatus } from '@/lib/db';
import { DEMO_COUNSELOR_ID } from '@/lib/supabase';
import type { AppointmentStatus } from '@/data/dashboard';

const statusStyles: Record<AppointmentStatus, string> = {
  pending: 'bg-amber-50 text-amber-800',
  accepted: 'bg-career-sage/25 text-career-ink',
  completed: 'bg-career-slate/15 text-career-ink',
  declined: 'bg-red-50 text-red-800',
  cancelled: 'bg-career-paper text-career-slate',
};

type AppointmentView = {
  id: string;
  status: AppointmentStatus;
  topic: string;
  studentName: string;
  studentEmail: string;
  studentEducation: string;
  preferredDate: string;
  preferredSlot: string;
  mode: string;
  note: string;
};

type Loaded = { state: 'loading' } | { state: 'error'; message: string } | { state: 'ready' };

function toView(row: Awaited<ReturnType<typeof fetchCounselorAppointments>>[number]): AppointmentView {
  return {
    id: row.id,
    status: row.status as AppointmentStatus,
    topic: row.topic,
    studentName: row.students?.name ?? 'Student',
    studentEmail: row.students?.email ?? '',
    studentEducation: row.students?.education ?? '',
    preferredDate: new Date(row.preferred_date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
    preferredSlot: row.preferred_slot,
    mode: row.mode,
    note: row.note,
  };
}

export function CounselorAppointments() {
  const [appointments, setAppointments] = useState<AppointmentView[]>([]);
  const [loaded, setLoaded] = useState<Loaded>({ state: 'loading' });
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [notice, setNotice] = useState('');
  const [actingId, setActingId] = useState('');

  useEffect(() => {
    let alive = true;
    fetchCounselorAppointments(DEMO_COUNSELOR_ID)
      .then((rows) => {
        if (!alive) return;
        setAppointments(rows.map(toView));
        setLoaded({ state: 'ready' });
      })
      .catch((error: Error) => alive && setLoaded({ state: 'error', message: error.message }));
    return () => {
      alive = false;
    };
  }, []);

  const decide = async (id: string, status: Extract<AppointmentStatus, 'accepted' | 'declined' | 'completed'>) => {
    const previous = appointments;
    setActingId(id);
    try {
      await updateAppointmentStatus(id, status);
      setAppointments((current) => current.map((item) => (item.id === id ? { ...item, status } : item)));
      if (status === 'accepted') setNotice('Appointment accepted — the student has been notified.');
      if (status === 'declined') setNotice('Request declined — the student has been notified.');
      if (status === 'completed') setNotice('Session marked as completed.');
      setSelectedId(null);
      window.setTimeout(() => setNotice(''), 4000);
    } catch {
      setAppointments(previous);
      setNotice('');
      window.setTimeout(() => setNotice('Could not update this appointment. Please try again.'), 0);
    } finally {
      setActingId('');
    }
  };

  const mine = appointments;
  const pending = mine.filter((item) => item.status === 'pending');
  const others = mine.filter((item) => item.status !== 'pending');
  const accepted = mine.filter((item) => item.status === 'accepted');
  const selected = mine.find((item) => item.id === selectedId) ?? null;

  return (
    <DashboardLayout role="counselor">
      <section className="rounded-2xl border border-career-ink/10 bg-career-white p-7 shadow-card md:p-9">
        <p className="eyebrow">Appointments</p>
        <h1 className="mt-3 font-display text-3xl font-bold tracking-[-0.04em] text-career-ink">Appointment requests</h1>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-career-slate md:text-base">Review each request, open the student's consultation details, then accept or decline. Accepted sessions move to your upcoming schedule.</p>
      </section>

      {loaded.state === 'loading' && <p className="mt-5 text-sm text-career-slate">Loading appointment requests…</p>}

      {loaded.state === 'error' && (
        <p role="alert" className="mt-5 rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-800">We could not load your appointments: {loaded.message}</p>
      )}

      {notice && <p role="status" className="mt-5 rounded-xl bg-career-sage/20 px-4 py-3 text-sm font-medium text-career-ink">{notice}</p>}

      {loaded.state === 'ready' && (
        <div className="mt-5 grid gap-5 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
          <div className="space-y-5">
            <section className="rounded-2xl border border-career-ink/10 bg-career-white p-7">
              <div className="flex items-center justify-between gap-4">
                <h2 className="font-display text-xl font-bold text-career-ink">Pending requests</h2>
                <span className="rounded-full bg-career-paper px-3 py-1.5 text-xs font-bold text-career-slate">{pending.length}</span>
              </div>
              <div className="mt-6 space-y-4">
                {pending.map((appointment) => (
                  <article key={appointment.id} className="rounded-xl border border-career-ink/10 bg-career-paper p-5">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="font-semibold text-career-ink">{appointment.topic}</p>
                        <p className="mt-1 text-xs text-career-slate">{appointment.studentName} · {appointment.preferredDate} · {appointment.preferredSlot} · {appointment.mode}</p>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <button type="button" onClick={() => setSelectedId(selectedId === appointment.id ? null : appointment.id)} className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-career-ink/15 bg-career-white px-3 text-xs font-bold text-career-ink transition-colors hover:border-career-ink/30"><Eye size={13} /> Details</button>
                        <button type="button" onClick={() => decide(appointment.id, 'accepted')} disabled={actingId === appointment.id} className="inline-flex min-h-9 items-center gap-1.5 rounded-lg bg-career-ink px-3 text-xs font-bold text-career-paper transition-colors hover:bg-[#34464d] disabled:opacity-50"><CalendarCheck2 size={13} /> Accept</button>
                        <button type="button" onClick={() => decide(appointment.id, 'declined')} disabled={actingId === appointment.id} className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-red-200 bg-career-white px-3 text-xs font-bold text-red-800 transition-colors hover:bg-red-50 disabled:opacity-50"><XCircle size={13} /> Decline</button>
                      </div>
                    </div>
                    {selectedId === appointment.id && (
                      <div className="mt-4 space-y-2 border-t border-career-ink/10 pt-4 text-sm">
                        <p><span className="font-semibold text-career-ink">Student:</span> <span className="text-career-slate">{appointment.studentName} ({appointment.studentEducation}) · {appointment.studentEmail}</span></p>
                        <p><span className="font-semibold text-career-ink">Requested:</span> <span className="text-career-slate">{appointment.preferredDate}, {appointment.preferredSlot} ({appointment.mode})</span></p>
                        <p><span className="font-semibold text-career-ink">Note:</span> <span className="text-career-slate">{appointment.note}</span></p>
                      </div>
                    )}
                  </article>
                ))}
                {pending.length === 0 && <p className="text-sm text-career-slate">All requests have been handled.</p>}
              </div>
            </section>

            <section className="rounded-2xl border border-career-ink/10 bg-career-white p-7">
              <h2 className="font-display text-xl font-bold text-career-ink">Request history</h2>
              <div className="mt-6 overflow-x-auto">
                <table className="w-full min-w-[560px] text-left text-sm">
                  <thead>
                    <tr className="border-b border-career-ink/10 text-xs font-bold uppercase tracking-[0.1em] text-career-slate">
                      <th className="pb-3 pr-4">Student</th>
                      <th className="pb-3 pr-4">Topic</th>
                      <th className="pb-3 pr-4">When</th>
                      <th className="pb-3">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {others.map((appointment) => (
                      <tr key={appointment.id} className="border-b border-career-ink/5 last:border-0">
                        <td className="py-3 pr-4 font-semibold text-career-ink">{appointment.studentName}</td>
                        <td className="py-3 pr-4 text-career-slate">{appointment.topic}</td>
                        <td className="py-3 pr-4 text-career-slate">{appointment.preferredDate}</td>
                        <td className="py-3"><span className={`rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-[0.1em] ${statusStyles[appointment.status]}`}>{appointment.status}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </div>

          <section className="rounded-2xl border border-career-ink/10 bg-career-white p-7 lg:sticky lg:top-[100px]">
            <h2 className="font-display text-xl font-bold text-career-ink">Upcoming appointments</h2>
            <div className="mt-6 space-y-4">
              {accepted.map((appointment) => (
                <article key={appointment.id} className="rounded-xl border border-career-ink/10 bg-career-paper p-5">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <p className="font-semibold text-career-ink">{appointment.topic}</p>
                    <span className="rounded-full bg-career-sage/25 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.1em] text-career-ink">{appointment.mode}</span>
                  </div>
                  <p className="mt-1 text-xs text-career-slate">{appointment.studentName} · {appointment.studentEmail}</p>
                  <p className="mt-2 flex items-center gap-1.5 text-xs text-career-slate"><CalendarDays size={13} /> {appointment.preferredDate} · {appointment.preferredSlot}</p>
                  <p className="mt-3 border-t border-career-ink/10 pt-3 text-xs leading-6 text-career-slate">{appointment.note}</p>
                  <button type="button" onClick={() => decide(appointment.id, 'completed')} disabled={actingId === appointment.id} className="mt-4 inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-career-ink/15 bg-career-white px-3 text-xs font-bold text-career-ink transition-colors hover:border-career-ink/30 disabled:opacity-50">
                    <CalendarCheck2 size={13} /> Mark as completed
                  </button>
                </article>
              ))}
              {accepted.length === 0 && <p className="text-sm text-career-slate">No confirmed sessions yet — accept a request to fill your schedule.</p>}
            </div>
          </section>
        </div>
      )}
    </DashboardLayout>
  );
}
