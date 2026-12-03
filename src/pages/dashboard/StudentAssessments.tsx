import { CheckCircle2, Circle, CircleDot } from 'lucide-react';
import { DashboardLayout } from '@/components/dashboard/DashboardLayout';
import { demoAssessments, demoInterests, demoSkills } from '@/data/dashboard';

const statusIcon = {
  completed: CheckCircle2,
  'in-progress': CircleDot,
  'not-started': Circle,
};

const statusLabel = {
  completed: 'Completed',
  'in-progress': 'In progress',
  'not-started': 'Not started',
};

export function StudentAssessments() {
  return (
    <DashboardLayout role="student">
      <section className="rounded-2xl border border-career-ink/10 bg-career-white p-7 shadow-card md:p-9">
        <p className="eyebrow">Assessments</p>
        <h1 className="mt-3 font-display text-3xl font-bold tracking-[-0.04em] text-career-ink">Your interests and skills</h1>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-career-slate md:text-base">Complete each short assessment so the predefined matching rules can compare your answers with the career library. Your answers are stored in your profile and can be updated any time.</p>
      </section>

      <div className="mt-5 grid gap-5 lg:grid-cols-3">
        {demoAssessments.map((assessment) => {
          const StatusIcon = statusIcon[assessment.status];
          return (
            <section key={assessment.id} className="flex flex-col rounded-2xl border border-career-ink/10 bg-career-white p-6">
              <div className="flex items-center justify-between">
                <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${assessment.status === 'completed' ? 'bg-career-sage/25 text-career-ink' : 'bg-career-paper text-career-slate'}`}><StatusIcon size={19} /></span>
                <span className="rounded-full bg-career-paper px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-career-slate">{statusLabel[assessment.status]}</span>
              </div>
              <h2 className="mt-5 font-display text-lg font-bold text-career-ink">{assessment.title}</h2>
              <p className="mt-2 text-sm leading-6 text-career-slate">{assessment.description}</p>
              <p className="mt-4 text-xs font-semibold text-career-slate">{assessment.answered} of {assessment.questions} questions answered</p>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-career-paper">
                <div className="h-full rounded-full bg-career-sage" style={{ width: `${assessment.progress}%` }} />
              </div>
              <button type="button" className="mt-5 min-h-11 rounded-xl bg-career-ink px-5 text-sm font-semibold text-career-paper transition-all hover:-translate-y-0.5 hover:bg-[#34464d]">
                {assessment.status === 'not-started' ? 'Start assessment' : assessment.status === 'in-progress' ? 'Continue assessment' : 'Review answers'}
              </button>
            </section>
          );
        })}
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-2">
        <section className="rounded-2xl border border-career-ink/10 bg-career-white p-7">
          <p className="eyebrow">Your results</p>
          <h2 className="mt-2 font-display text-xl font-bold text-career-ink">Interest profile</h2>
          <div className="mt-6 space-y-4">
            {demoInterests.map((interest) => (
              <div key={interest.id}>
                <div className="flex items-center justify-between gap-3 text-sm">
                  <span className="text-career-ink">{interest.label}</span>
                  <span className="font-bold text-career-slate">{interest.score}%</span>
                </div>
                <div className="mt-2 h-2 overflow-hidden rounded-full bg-career-paper">
                  <div className="h-full rounded-full bg-career-sage" style={{ width: `${interest.score}%` }} />
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-career-ink/10 bg-career-white p-7">
          <p className="eyebrow">Your results</p>
          <h2 className="mt-2 font-display text-xl font-bold text-career-ink">Skill levels</h2>
          <div className="mt-6 space-y-3">
            {demoSkills.map((skill) => (
              <div key={skill.id} className="flex items-center justify-between gap-4 rounded-xl border border-career-ink/10 bg-career-paper px-4 py-3">
                <span className="text-sm font-semibold text-career-ink">{skill.label}</span>
                <span className={`rounded-full px-3 py-1 text-xs font-bold ${skill.level === 'Advanced' ? 'bg-career-sage/30 text-career-ink' : skill.level === 'Intermediate' ? 'bg-career-slate/15 text-career-ink' : 'bg-career-paper text-career-slate'}`}>{skill.level}</span>
              </div>
            ))}
          </div>
          <p className="mt-5 text-xs leading-6 text-career-slate">Levels come from your skills assessment. Update the assessment any time — recommendations follow your latest answers.</p>
        </section>
      </div>
    </DashboardLayout>
  );
}
