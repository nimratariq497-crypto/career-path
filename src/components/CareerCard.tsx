import { ArrowUpRight, BriefcaseBusiness, Building2, GraduationCap, HeartPulse, Landmark, type LucideIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Career } from '@/data/careers';

const categoryIcons: Record<Career['category'], LucideIcon> = {
  Technology: BriefcaseBusiness,
  Engineering: Building2,
  Business: Landmark,
  Healthcare: HeartPulse,
  Education: GraduationCap,
};

export function CareerCard({ career }: { career: Career }) {
  const Icon = categoryIcons[career.category];
  return (
    <article className="card-lift group flex h-full flex-col rounded-2xl border border-career-ink/10 bg-career-white p-6">
      <div className="flex items-start justify-between gap-4">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-career-paper text-career-slate transition-colors group-hover:bg-career-sage/25 group-hover:text-career-ink"><Icon size={21} strokeWidth={1.8} /></span>
        <span className="rounded-full bg-career-paper px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-career-slate">{career.category}</span>
      </div>
      <h3 className="mt-5 font-display text-xl font-bold tracking-[-0.03em] text-career-ink">{career.title}</h3>
      <p className="mt-3 text-sm leading-6 text-career-slate">{career.shortDescription}</p>
      <div className="mt-5 space-y-3 border-t border-career-ink/10 pt-5 text-sm">
        <p><span className="font-semibold text-career-ink">Education:</span> <span className="text-career-slate">{career.education}</span></p>
        <p><span className="font-semibold text-career-ink">Skills:</span> <span className="text-career-slate">{career.skills.slice(0, 2).join(' · ')}</span></p>
      </div>
      <Link to={`/careers/${career.id}`} className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-bold text-career-ink transition-all group-hover:gap-3">View details <ArrowUpRight size={16} /></Link>
    </article>
  );
}
