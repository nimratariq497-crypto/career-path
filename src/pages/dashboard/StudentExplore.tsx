import { Search, SlidersHorizontal } from 'lucide-react';
import { useMemo, useState } from 'react';
import { DashboardLayout } from '@/components/dashboard/DashboardLayout';
import { CareerCard } from '@/components/CareerCard';
import { careerCategories, careers, type CareerCategory } from '@/data/careers';
import { demoSavedCareers } from '@/data/dashboard';

export function StudentExplore() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'All' | CareerCategory>('All');
  const savedIds = demoSavedCareers.map((saved) => saved.careerId);

  const filteredCareers = useMemo(() => careers.filter((career) => {
    const matchesCategory = category === 'All' || career.category === category;
    const searchable = `${career.title} ${career.category} ${career.shortDescription} ${career.skills.join(' ')}`.toLowerCase();
    return matchesCategory && searchable.includes(query.trim().toLowerCase());
  }), [category, query]);

  return (
    <DashboardLayout role="student">
      <section className="rounded-2xl border border-career-ink/10 bg-career-white p-7 shadow-card md:p-9">
        <p className="eyebrow">Explore careers</p>
        <h1 className="mt-3 font-display text-3xl font-bold tracking-[-0.04em] text-career-ink">The full career library</h1>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-career-slate md:text-base">Search every path in the library, then save the ones worth comparing. Your saved careers stay on your shortlist for counseling sessions.</p>
      </section>

      <section className="mt-5">
        <div className="rounded-2xl border border-career-ink/10 bg-career-white p-4 shadow-card md:p-5">
          <div className="grid gap-4 lg:grid-cols-[1fr_auto] lg:items-center">
            <label className="relative block">
              <span className="sr-only">Search careers</span>
              <Search size={19} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-career-slate" />
              <input value={query} onChange={(event) => setQuery(event.target.value)} className="input-base pl-12" type="search" placeholder="Search by career, field or skill" />
            </label>
            <div className="flex items-center gap-2 text-sm text-career-slate">
              <SlidersHorizontal size={17} />
              <span className="font-semibold">{filteredCareers.length} paths to explore</span>
            </div>
          </div>
          <div className="mt-5 flex flex-wrap gap-2" aria-label="Career categories">
            {careerCategories.map((item) => (
              <button type="button" key={item} onClick={() => setCategory(item)} className={`rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${category === item ? 'border-career-ink bg-career-ink text-career-paper' : 'border-career-ink/10 bg-career-paper text-career-slate hover:border-career-ink/25 hover:text-career-ink'}`}>{item}</button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filteredCareers.map((career) => (
            <div key={career.id} className="relative">
              {savedIds.includes(career.id) && (
                <span className="absolute right-4 top-4 z-10 rounded-full bg-career-sage/30 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.1em] text-career-ink">Saved</span>
              )}
              <CareerCard career={career} />
            </div>
          ))}
        </div>

        {filteredCareers.length === 0 && (
          <div className="mt-8 rounded-2xl border border-dashed border-career-ink/20 bg-career-white px-6 py-16 text-center">
            <Search size={27} className="mx-auto text-career-slate" />
            <h2 className="mt-5 font-display text-xl font-bold text-career-ink">No careers match that search</h2>
            <p className="mt-2 text-sm text-career-slate">Try another keyword or choose a different category.</p>
            <button type="button" onClick={() => { setQuery(''); setCategory('All'); }} className="mt-5 text-sm font-bold text-career-ink underline underline-offset-4">Clear filters</button>
          </div>
        )}
      </section>
    </DashboardLayout>
  );
}
