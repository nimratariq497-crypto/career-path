import { Search, SlidersHorizontal } from 'lucide-react';
import { useMemo, useState } from 'react';
import { CareerCard } from '@/components/CareerCard';
import { PageIntro } from '@/components/PageIntro';
import { careerCategories, careers, type CareerCategory } from '@/data/careers';

export function Careers() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'All' | CareerCategory>('All');
  const filteredCareers = useMemo(() => careers.filter((career) => {
    const matchesCategory = category === 'All' || career.category === category;
    const searchable = `${career.title} ${career.category} ${career.shortDescription} ${career.skills.join(' ')}`.toLowerCase();
    return matchesCategory && searchable.includes(query.trim().toLowerCase());
  }), [category, query]);

  return (
    <main>
      <PageIntro eyebrow="Career library" title="Explore career opportunities with context." description="Search through sample paths from technology, engineering, business, healthcare and education. Open any option to understand the direction behind the title." />
      <section className="section-space bg-career-paper"><div className="container-shell"><div className="rounded-2xl border border-career-ink/10 bg-career-white p-4 shadow-card md:p-5"><div className="grid gap-4 lg:grid-cols-[1fr_auto] lg:items-center"><label className="relative block"><span className="sr-only">Search careers</span><Search size={19} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-career-slate" /><input value={query} onChange={(event) => setQuery(event.target.value)} className="input-base pl-12" type="search" placeholder="Search by career, field or skill" /></label><div className="flex items-center gap-2 text-sm text-career-slate"><SlidersHorizontal size={17} /><span className="font-semibold">{filteredCareers.length} paths to explore</span></div></div><div className="mt-5 flex flex-wrap gap-2" aria-label="Career categories">{careerCategories.map((item) => <button type="button" key={item} onClick={() => setCategory(item)} className={`rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${category === item ? 'border-career-ink bg-career-ink text-career-paper' : 'border-career-ink/10 bg-career-paper text-career-slate hover:border-career-ink/25 hover:text-career-ink'}`}>{item}</button>)}</div></div><div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{filteredCareers.map((career) => <CareerCard key={career.id} career={career} />)}</div>{filteredCareers.length === 0 && <div className="mt-10 rounded-2xl border border-dashed border-career-ink/20 bg-career-white px-6 py-16 text-center"><Search size={27} className="mx-auto text-career-slate" /><h2 className="mt-5 font-display text-xl font-bold text-career-ink">No careers match that search</h2><p className="mt-2 text-sm text-career-slate">Try another keyword or choose a different category.</p><button type="button" onClick={() => { setQuery(''); setCategory('All'); }} className="mt-5 text-sm font-bold text-career-ink underline underline-offset-4">Clear filters</button></div>}</div></section>
    </main>
  );
}
