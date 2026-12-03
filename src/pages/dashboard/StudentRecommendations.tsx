import { ArrowUpRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { DashboardLayout } from '@/components/dashboard/DashboardLayout';
import { careers } from '@/data/careers';
import { demoInterests, demoSavedCareers, demoSkills, matchCareers } from '@/data/dashboard';

export function StudentRecommendations() {
  const matches = matchCareers({
    interests: demoInterests.map((interest) => interest.label),
    skills: demoSkills.map((skill) => skill.label),
    excludeIds: demoSavedCareers.map((saved) => saved.careerId),
  });
  const maxScore = matches[0]?.score ?? 1;

  return (
    <DashboardLayout role="student">
      <section className="rounded-2xl border border-career-ink/10 bg-career-white p-7 shadow-card md:p-9">
        <p className="eyebrow">Recommended careers</p>
        <h1 className="mt-3 font-display text-3xl font-bold tracking-[-0.04em] text-career-ink">Paths that match your profile</h1>
        <p className="mt-3 flex max-w-3xl items-start gap-2 text-sm leading-7 text-career-slate md:text-base">
          <Sparkles size={18} className="mt-1 shrink-0 text-career-sage" />
          These suggestions come from predefined matching rules: your assessment answers are compared with the education, skills and abilities recorded for each career in the library. Nothing is automated beyond this comparison — the choice stays yours.
        </p>
      </section>

      <section className="mt-5 space-y-4">
        {matches.map((match, index) => {
          const career = careers.find((item) => item.id === match.careerId);
          if (!career) return null;
          return (
            <article key={match.careerId} className="card-lift rounded-2xl border border-career-ink/10 bg-career-white p-6 md:p-7">
              <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-display text-sm font-bold text-career-slate">#{index + 1}</span>
                    <h2 className="font-display text-xl font-bold text-career-ink">{career.title}</h2>
                    <span className="rounded-full bg-career-paper px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-career-slate">{career.category}</span>
                  </div>
                  <p className="mt-3 text-sm leading-6 text-career-slate">{career.shortDescription}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {match.reasons.map((reason) => <span key={reason} className="rounded-lg bg-career-sage/15 px-3 py-1.5 text-xs font-semibold text-career-ink">{reason}</span>)}
                  </div>
                </div>
                <div className="flex shrink-0 flex-col items-start gap-3 md:items-end">
                  <div className="w-full md:w-40">
                    <div className="flex items-center justify-between text-xs font-bold text-career-slate">
                      <span>Match strength</span>
                      <span>{Math.round((match.score / maxScore) * 100)}%</span>
                    </div>
                    <div className="mt-2 h-2 overflow-hidden rounded-full bg-career-paper">
                      <div className="h-full rounded-full bg-career-sage" style={{ width: `${(match.score / maxScore) * 100}%` }} />
                    </div>
                  </div>
                  <Link to={`/careers/${career.id}`} className="inline-flex items-center gap-2 text-sm font-bold text-career-ink transition-all hover:gap-3">View details <ArrowUpRight size={15} /></Link>
                </div>
              </div>
            </article>
          );
        })}
      </section>
    </DashboardLayout>
  );
}
