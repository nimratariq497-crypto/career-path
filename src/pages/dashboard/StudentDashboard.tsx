import { ArrowRight, CalendarCheck2, ClipboardList, Heart, GraduationCap, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { DashboardLayout } from '@/components/dashboard/DashboardLayout';
import { PageIntro } from '@/components/PageIntro';
import { careers } from '@/data/careers';
import { demoAppointments, demoAssessments, demoSavedCareers, demoStudentProfile, matchCareers } from '@/data/dashboard';

function StatCard({ icon: Icon, label, value, hint, to }: { icon: typeof Sparkles; label: string; value: string; hint: string; to: string }) {
  return (
    <Link to={to} className="card-lift group rounded-2xl border border-career-ink/10 bg-career-white p-6">
      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-career-sage/20 text-career-ink"><Icon size={21} strokeWidth={1.8} /></span>
      <p className="mt-5 font-display text-3xl font-bold tracking-[-0.03em] text-career-ink">{value}</p>
      <p className="mt-1 text-sm font-semibold text-career-ink">{label}</p>
      <p className="mt-1 flex items-center gap-1 text-xs text-career-slate">{hint} <ArrowRight size={12} className="transition-transform group-hover:translate-x-0.5" /></p>
    </Link>
  );
}

export function StudentDashboard() {
  const completedCount = demoAssessments.filter((item) => item.status === 'completed').length;
  const topMatches = matchCareers({
    interests: ['Building software and digital tools', 'Solving logical puzzles'],
    skills: ['Problem solving', 'Programming fundamentals'],
    excludeIds: demoSavedCareers.map((saved) => saved.careerId),
  }).slice(0, 3);
  const nextAppointment = demoAppointments.find((item) => item.studentId === 'st1' && item.status === 'accepted');

  return (
    <DashboardLayout role="student">
      <section className="rounded-2xl border border-career-ink/10 bg-career-white p-7 shadow-card md:p-9">
        <p className="eyebrow">Student dashboard</p>
        <h1 className="mt-3 font-display text-3xl font-bold tracking-[-0.04em] text-career-ink md:text-4xl">Welcome back, {demoStudentProfile.name.split(' ')[0]}.</h1>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-career-slate md:text-base">Here is where your exploration stands. Finish the remaining assessments to sharpen your recommendations, then compare your saved paths or book a counseling session.</p>
      </section>

      <section className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard icon={ClipboardList} label="Assessments completed" value={`${completedCount}/${demoAssessments.length}`} hint="Continue assessments" to="/dashboard/student/assessments" />
        <StatCard icon={GraduationCap} label="Recommended careers" value={String(topMatches.length)} hint="View matches" to="/dashboard/student/recommendations" />
        <StatCard icon={Heart} label="Saved careers" value={String(demoSavedCareers.length)} hint="Open saved list" to="/dashboard/student/saved" />
        <StatCard icon={CalendarCheck2} label="Upcoming appointments" value={String(nextAppointment ? 1 : 0)} hint="Manage counseling" to="/dashboard/student/counseling" />
      </section>

      <div className="mt-5 grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
        <section className="rounded-2xl border border-career-ink/10 bg-career-white p-7">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="eyebrow">Rule-based suggestions</p>
              <h2 className="mt-2 font-display text-xl font-bold text-career-ink">Careers that match your profile</h2>
            </div>
            <Link to="/dashboard/student/recommendations" className="text-sm font-bold text-career-ink underline underline-offset-4">View all</Link>
          </div>
          <div className="mt-6 space-y-4">
            {topMatches.map((match) => {
              const career = careers.find((item) => item.id === match.careerId);
              if (!career) return null;
              return (
                <Link key={match.careerId} to={`/careers/${career.id}`} className="block rounded-xl border border-career-ink/10 bg-career-paper p-4 transition-colors hover:border-career-ink/25">
                  <div className="flex items-center justify-between gap-4">
                    <p className="font-display font-bold text-career-ink">{career.title}</p>
                    <span className="rounded-full bg-career-sage/25 px-2.5 py-1 text-xs font-bold text-career-ink">{career.category}</span>
                  </div>
                  <p className="mt-2 text-xs leading-6 text-career-slate">{match.reasons.join(' · ')}</p>
                </Link>
              );
            })}
          </div>
        </section>

        <section className="rounded-2xl border border-career-ink/10 bg-career-white p-7">
          <p className="eyebrow">Assessment progress</p>
          <h2 className="mt-2 font-display text-xl font-bold text-career-ink">Your profile is taking shape</h2>
          <div className="mt-6 space-y-5">
            {demoAssessments.map((assessment) => (
              <div key={assessment.id}>
                <div className="flex items-center justify-between gap-3 text-sm">
                  <span className="font-semibold text-career-ink">{assessment.title}</span>
                  <span className="text-xs font-bold text-career-slate">{assessment.progress}%</span>
                </div>
                <div className="mt-2 h-2 overflow-hidden rounded-full bg-career-paper">
                  <div className="h-full rounded-full bg-career-sage transition-all" style={{ width: `${assessment.progress}%` }} />
                </div>
              </div>
            ))}
          </div>
          <Link to="/dashboard/student/assessments" className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-career-ink transition-all hover:gap-3">Open assessments <ArrowRight size={16} /></Link>
        </section>
      </div>
    </DashboardLayout>
  );
}
