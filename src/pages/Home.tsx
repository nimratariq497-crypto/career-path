import { ArrowRight, BookOpen, CheckCircle2, Compass, GraduationCap, HeartHandshake, LineChart, Search, ShieldCheck, Sparkles, Target, Users } from 'lucide-react';
import { Button } from '@/components/Button';
import { CareerCard } from '@/components/CareerCard';
import { careers } from '@/data/careers';

const steps = [
  { number: '01', icon: Compass, title: 'Discover yourself', text: 'Reflect on your education, interests and strengths in one clear place.' },
  { number: '02', icon: Search, title: 'Explore career options', text: 'Compare career paths, requirements and the work each path involves.' },
  { number: '03', icon: Target, title: 'Make informed decisions', text: 'Use organised guidance to choose your next step with more confidence.' },
];

const features = [
  { icon: GraduationCap, title: 'Educational background', text: 'Start with the subjects, qualifications and learning experiences that shape your direction.' },
  { icon: Sparkles, title: 'Interest assessment', text: 'Notice the activities and subjects that naturally hold your attention.' },
  { icon: ShieldCheck, title: 'Skills assessment', text: 'Understand the strengths you can bring to a future role and the skills to build.' },
  { icon: LineChart, title: 'Career recommendations', text: 'Review possible paths using clear, predefined criteria rather than guesswork.' },
  { icon: BookOpen, title: 'Career comparison', text: 'Look across options side by side to understand what makes each one different.' },
  { icon: HeartHandshake, title: 'Counselor guidance', text: 'Prepare better questions and know when to seek a personal perspective.' },
];

export function Home() {
  return (
    <main>
      <section className="overflow-hidden bg-career-paper">
        <div className="container-shell relative grid gap-12 py-16 md:py-24 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16 lg:py-28">
          <div className="relative z-10">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-career-ink/10 bg-career-white px-3 py-2 text-xs font-bold uppercase tracking-[0.14em] text-career-slate"><span className="h-2 w-2 rounded-full bg-career-sage" /> Career guidance, made clear</div>
            <h1 className="max-w-2xl font-display text-5xl font-extrabold leading-[1.02] tracking-[-0.06em] text-career-ink sm:text-6xl lg:text-[72px]">Find the career that fits your <span className="text-career-slate">future.</span></h1>
            <p className="mt-7 max-w-xl text-base leading-8 text-career-slate sm:text-lg">Career Path helps you explore meaningful possibilities through your education, interests and skills — so your next decision feels informed, personal and yours.</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button to="/careers">Explore careers</Button>
              <Button to="/register" variant="secondary">Get started</Button>
            </div>
            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-career-slate"><span className="inline-flex items-center gap-2"><CheckCircle2 size={16} className="text-career-sage" /> Predefined guidance criteria</span><span className="inline-flex items-center gap-2"><CheckCircle2 size={16} className="text-career-sage" /> Your decision stays yours</span></div>
          </div>
          <div className="relative mx-auto w-full max-w-[520px] lg:mx-0 lg:ml-auto">
            <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full border border-career-sage/40" />
            <div className="absolute -bottom-16 -left-16 h-52 w-52 rounded-full bg-career-sage/15 blur-3xl" />
            <div className="relative overflow-hidden rounded-[28px] border border-career-ink/10 bg-career-ink p-5 shadow-soft sm:p-7">
              <div className="flex items-center justify-between border-b border-career-paper/10 pb-5"><div><p className="text-[11px] font-bold uppercase tracking-[0.17em] text-career-sage">Your starting point</p><p className="mt-2 font-display text-xl font-bold text-career-paper">A clearer way forward</p></div><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-career-paper/10 text-career-sage"><Compass size={20} /></span></div>
              <div className="relative mt-6 h-[285px] overflow-hidden rounded-2xl border border-career-paper/10 bg-[#33454d] p-5">
                <div className="absolute inset-0 opacity-40" style={{ backgroundImage: 'linear-gradient(rgba(248,249,246,.08) 1px, transparent 1px), linear-gradient(90deg, rgba(248,249,246,.08) 1px, transparent 1px)', backgroundSize: '32px 32px' }} />
                <svg className="absolute inset-0 h-full w-full" viewBox="0 0 420 285" fill="none" aria-hidden="true"><path d="M42 232C104 220 87 151 164 163C241 175 212 78 287 91C338 99 352 56 385 44" stroke="#9CAF88" strokeWidth="3" strokeDasharray="7 8" /><circle cx="42" cy="232" r="9" fill="#F8F9F6" stroke="#9CAF88" strokeWidth="3" /><circle cx="164" cy="163" r="9" fill="#F8F9F6" stroke="#9CAF88" strokeWidth="3" /><circle cx="287" cy="91" r="9" fill="#F8F9F6" stroke="#9CAF88" strokeWidth="3" /><circle cx="385" cy="44" r="11" fill="#9CAF88" /></svg>
                <div className="relative flex h-full flex-col justify-between text-xs"><span className="w-fit rounded-lg bg-career-paper/10 px-3 py-2 text-career-paper/75">Education</span><span className="ml-[32%] w-fit rounded-lg bg-career-paper/10 px-3 py-2 text-career-paper/75">Interests</span><span className="ml-[60%] w-fit rounded-lg bg-career-paper/10 px-3 py-2 text-career-paper/75">Skills</span><span className="ml-auto w-fit rounded-lg bg-career-sage px-3 py-2 font-bold text-career-ink">Your next step</span></div>
              </div>
              <div className="mt-5 grid grid-cols-3 gap-2 text-center"><div className="rounded-xl bg-career-paper/10 px-2 py-3"><p className="font-display text-xl font-bold text-career-paper">01</p><p className="mt-1 text-[10px] text-career-paper/55">Discover</p></div><div className="rounded-xl bg-career-paper/10 px-2 py-3"><p className="font-display text-xl font-bold text-career-paper">02</p><p className="mt-1 text-[10px] text-career-paper/55">Explore</p></div><div className="rounded-xl bg-career-sage px-2 py-3"><p className="font-display text-xl font-bold text-career-ink">03</p><p className="mt-1 text-[10px] text-career-ink/65">Decide</p></div></div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-career-ink/5 bg-career-white">
        <div className="container-shell grid gap-5 py-7 sm:grid-cols-3 sm:gap-10"><div><p className="font-display text-2xl font-bold text-career-ink">One clear place</p><p className="mt-1 text-sm text-career-slate">for career information</p></div><div><p className="font-display text-2xl font-bold text-career-ink">Your profile first</p><p className="mt-1 text-sm text-career-slate">education, interests and skills</p></div><div><p className="font-display text-2xl font-bold text-career-ink">Thoughtful guidance</p><p className="mt-1 text-sm text-career-slate">never a forced answer</p></div></div>
      </section>

      <section className="section-space bg-career-paper">
        <div className="container-shell">
          <div className="max-w-2xl"><p className="eyebrow">A simple process</p><h2 className="section-title">How Career Path works</h2><p className="section-copy">Move from uncertainty to a more considered next step with a process that keeps your own perspective at the centre.</p></div>
          <div className="mt-12 grid gap-5 md:grid-cols-3">{steps.map((step) => <div key={step.number} className="card-lift rounded-2xl border border-career-ink/10 bg-career-white p-7"><div className="flex items-center justify-between"><span className="flex h-11 w-11 items-center justify-center rounded-xl bg-career-sage/20 text-career-ink"><step.icon size={21} strokeWidth={1.8} /></span><span className="font-display text-3xl font-bold text-career-ink/10">{step.number}</span></div><h3 className="mt-8 font-display text-xl font-bold text-career-ink">{step.title}</h3><p className="mt-3 text-sm leading-6 text-career-slate">{step.text}</p></div>)}</div>
        </div>
      </section>

      <section className="section-space bg-career-white">
        <div className="container-shell grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-start"><div><p className="eyebrow">Built for reflection</p><h2 className="section-title">Explore with more context, less noise.</h2><p className="section-copy">Career choices become easier to discuss when your information is organised. Career Path gives you a calm place to look at what fits, what you need and what to explore next.</p><Button to="/about" variant="text">Why Career Path <ArrowRight size={17} /></Button></div><div className="grid gap-4 sm:grid-cols-2">{features.map((feature) => <div key={feature.title} className="rounded-2xl border border-career-ink/10 bg-career-paper p-5"><feature.icon size={20} className="text-career-slate" strokeWidth={1.8} /><h3 className="mt-5 font-display text-base font-bold text-career-ink">{feature.title}</h3><p className="mt-2 text-sm leading-6 text-career-slate">{feature.text}</p></div>)}</div></div>
      </section>

      <section className="section-space bg-career-paper">
        <div className="container-shell"><div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end"><div><p className="eyebrow">Start exploring</p><h2 className="section-title">Career paths to consider</h2></div><Button to="/careers" variant="text">View all careers <ArrowRight size={17} /></Button></div><div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{careers.filter((career) => ['software-developer', 'data-analyst', 'cybersecurity-analyst', 'graphic-designer', 'business-analyst', 'civil-engineer'].includes(career.id)).map((career) => <CareerCard key={career.id} career={career} />)}</div></div>
      </section>

      <section className="bg-career-ink py-20 text-career-paper md:py-24"><div className="container-shell grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center"><div><p className="eyebrow text-career-sage">Your future begins with a question</p><h2 className="mt-4 max-w-2xl font-display text-4xl font-bold leading-tight tracking-[-0.045em] sm:text-5xl">You do not need every answer to begin exploring.</h2><p className="mt-5 max-w-xl text-base leading-7 text-career-paper/65">Start by learning what interests you, what you already bring and which possibilities deserve a closer look.</p></div><Button to="/register" variant="light">Begin your exploration</Button></div></section>
    </main>
  );
}
