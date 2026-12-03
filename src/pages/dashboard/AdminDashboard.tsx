import { CalendarDays, ClipboardList, FileText, GraduationCap, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { DashboardLayout } from '@/components/dashboard/DashboardLayout';
import { careers } from '@/data/careers';
import { demoAppointments, demoContent, demoStudents } from '@/data/dashboard';

function StatCard({ icon: Icon, label, value, to }: { icon: typeof Users; label: string; value: string; to: string }) {
  return (
    <Link to={to} className="card-lift block rounded-2xl border border-career-ink/10 bg-career-white p-6">
      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-career-sage/20 text-career-ink"><Icon size={21} strokeWidth={1.8} /></span>
      <p className="mt-5 font-display text-3xl font-bold tracking-[-0.03em] text-career-ink">{value}</p>
      <p className="mt-1 text-sm font-semibold text-career-ink">{label}</p>
    </Link>
  );
}

export function AdminDashboard() {
  const published = demoContent.filter((item) => item.status === 'Published').length;

  return (
    <DashboardLayout role="admin">
      <section className="rounded-2xl border border-career-ink/10 bg-career-white p-7 shadow-card md:p-9">
        <p className="eyebrow">Admin dashboard</p>
        <h1 className="mt-3 font-display text-3xl font-bold tracking-[-0.04em] text-career-ink md:text-4xl">Platform overview</h1>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-career-slate md:text-base">A quick view of everything on the platform: registered students, counselor availability, the career library and website content. Open any section to manage it.</p>
      </section>

      <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard icon={Users} label="Registered students" value={String(demoStudents.length)} to="/dashboard/admin/students" />
        <StatCard icon={GraduationCap} label="Career records" value={String(careers.length)} to="/dashboard/admin/careers" />
        <StatCard icon={CalendarDays} label="Appointment requests" value={String(demoAppointments.length)} to="/dashboard/admin/students" />
        <StatCard icon={FileText} label="Published content items" value={String(published)} to="/dashboard/admin/content" />
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-2">
        <section className="rounded-2xl border border-career-ink/10 bg-career-white p-7">
          <h2 className="font-display text-xl font-bold text-career-ink">Recent students</h2>
          <div className="mt-6 space-y-3">
            {demoStudents.slice(-3).reverse().map((student) => (
              <div key={student.id} className="flex items-center justify-between gap-4 rounded-xl border border-career-ink/10 bg-career-paper px-4 py-3">
                <div>
                  <p className="text-sm font-semibold text-career-ink">{student.name}</p>
                  <p className="text-xs text-career-slate">{student.education} · joined {student.joined}</p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-career-slate"><ClipboardList size={13} /> {student.assessmentsDone}/3</span>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-career-ink/10 bg-career-white p-7">
          <h2 className="font-display text-xl font-bold text-career-ink">Latest appointments</h2>
          <div className="mt-6 space-y-3">
            {demoAppointments.slice(0, 3).map((appointment) => (
              <div key={appointment.id} className="flex items-center justify-between gap-4 rounded-xl border border-career-ink/10 bg-career-paper px-4 py-3">
                <div>
                  <p className="text-sm font-semibold text-career-ink">{appointment.topic}</p>
                  <p className="text-xs text-career-slate">{appointment.studentName} · {appointment.preferredDate}</p>
                </div>
                <span className="rounded-full bg-career-sage/20 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.1em] text-career-ink">{appointment.status}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </DashboardLayout>
  );
}
