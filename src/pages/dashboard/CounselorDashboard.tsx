import { CalendarClock, CalendarDays, CalendarX2, CheckCircle2, Users } from 'lucide-react';
import { DashboardLayout } from '@/components/dashboard/DashboardLayout';
import { demoAppointments, demoCounselors, demoStudents } from '@/data/dashboard';

function StatCard({ icon: Icon, label, value, tone = 'paper' }: { icon: typeof Users; label: string; value: string; tone?: 'paper' | 'ink' }) {
  return (
    <section className={`rounded-2xl border p-6 ${tone === 'ink' ? 'border-career-ink bg-career-ink text-career-paper' : 'border-career-ink/10 bg-career-white'}`}>
      <span className={`flex h-11 w-11 items-center justify-center rounded-xl ${tone === 'ink' ? 'bg-career-paper/10 text-career-sage' : 'bg-career-sage/20 text-career-ink'}`}><Icon size={21} strokeWidth={1.8} /></span>
      <p className={`mt-5 font-display text-3xl font-bold tracking-[-0.03em] ${tone === 'ink' ? 'text-career-paper' : 'text-career-ink'}`}>{value}</p>
      <p className={`mt-1 text-sm font-semibold ${tone === 'ink' ? 'text-career-paper/75' : 'text-career-ink'}`}>{label}</p>
    </section>
  );
}

export function CounselorDashboard() {
  const me = demoCounselors[0];
  const mine = demoAppointments.filter((item) => item.counselorId === me.id);
  const pending = mine.filter((item) => item.status === 'pending');
  const upcoming = mine.filter((item) => item.status === 'accepted');
  const myStudents = demoStudents.filter((student) => mine.some((item) => item.studentId === student.id));

  return (
    <DashboardLayout role="counselor">
      <section className="rounded-2xl border border-career-ink/10 bg-career-white p-7 shadow-card md:p-9">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="eyebrow">Counselor dashboard</p>
            <h1 className="mt-3 font-display text-3xl font-bold tracking-[-0.04em] text-career-ink md:text-4xl">Welcome, {me.name}.</h1>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-career-slate md:text-base">{me.specialisation} · {me.office} · {me.availability}</p>
          </div>
          <span className={`w-fit rounded-full px-4 py-2 text-xs font-bold uppercase tracking-[0.12em] ${me.status === 'Available' ? 'bg-career-sage/25 text-career-ink' : 'bg-career-paper text-career-slate'}`}>{me.status}</span>
        </div>
      </section>

      <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard icon={CalendarClock} label="Pending requests" value={String(pending.length)} />
        <StatCard icon={CalendarDays} label="Upcoming sessions" value={String(upcoming.length)} tone="ink" />
        <StatCard icon={CheckCircle2} label="Completed sessions" value={String(mine.filter((item) => item.status === 'completed').length)} />
        <StatCard icon={Users} label="Students seen" value={String(myStudents.length)} />
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
        <section className="rounded-2xl border border-career-ink/10 bg-career-white p-7">
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-display text-xl font-bold text-career-ink">Requests awaiting your decision</h2>
            <span className="rounded-full bg-career-paper px-3 py-1.5 text-xs font-bold text-career-slate">{pending.length}</span>
          </div>
          <div className="mt-6 space-y-4">
            {pending.map((appointment) => (
              <article key={appointment.id} className="rounded-xl border border-career-ink/10 bg-career-paper p-5">
                <p className="font-semibold text-career-ink">{appointment.topic}</p>
                <p className="mt-1 text-xs text-career-slate">{appointment.studentName} · {appointment.preferredDate} · {appointment.preferredSlot} · {appointment.mode}</p>
              </article>
            ))}
            {pending.length === 0 && <p className="text-sm text-career-slate">Nothing waiting — all requests have been handled.</p>}
          </div>
        </section>

        <section className="rounded-2xl border border-career-ink/10 bg-career-white p-7">
          <h2 className="font-display text-xl font-bold text-career-ink">Upcoming schedule</h2>
          <div className="mt-6 space-y-4">
            {upcoming.map((appointment) => (
              <article key={appointment.id} className="rounded-xl border border-career-ink/10 bg-career-paper p-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <p className="font-semibold text-career-ink">{appointment.topic}</p>
                  <span className="rounded-full bg-career-sage/25 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.1em] text-career-ink">{appointment.mode}</span>
                </div>
                <p className="mt-1 text-xs text-career-slate">{appointment.studentName} · {appointment.preferredDate} · {appointment.preferredSlot}</p>
              </article>
            ))}
            {upcoming.length === 0 && <p className="text-sm text-career-slate">No confirmed sessions yet.</p>}
          </div>
          <div className="mt-6 rounded-xl border border-career-ink/10 p-4">
            <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-career-slate"><CalendarX2 size={14} /> Availability</p>
            <p className="mt-2 text-sm text-career-ink">{me.availability} · {me.office}</p>
          </div>
        </section>
      </div>
    </DashboardLayout>
  );
}
