import { Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { BlogCard } from '@/components/BlogCard';
import { PageIntro } from '@/components/PageIntro';
import { blogCategories, blogPosts } from '@/data/blogs';

export function Blog() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const filteredPosts = useMemo(() => blogPosts.filter((post) => {
    const matchesCategory = category === 'All' || post.category === category;
    const searchable = `${post.title} ${post.excerpt} ${post.category}`.toLowerCase();
    return matchesCategory && searchable.includes(query.trim().toLowerCase());
  }), [category, query]);
  const [featuredPost, ...restPosts] = filteredPosts;

  return (
    <main>
      <PageIntro eyebrow="Career Path notes" title="Career guidance for the questions you are asking." description="Read practical, student-friendly notes about choosing a direction, noticing your strengths and exploring the world of work." />
      <section className="section-space bg-career-paper"><div className="container-shell"><div className="rounded-2xl border border-career-ink/10 bg-career-white p-4 md:p-5"><div className="grid gap-4 lg:grid-cols-[1fr_auto] lg:items-center"><label className="relative block"><span className="sr-only">Search articles</span><Search size={19} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-career-slate" /><input value={query} onChange={(event) => setQuery(event.target.value)} className="input-base pl-12" type="search" placeholder="Search guidance articles" /></label><div className="flex flex-wrap gap-2">{blogCategories.map((item) => <button type="button" key={item} onClick={() => setCategory(item)} className={`rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${category === item ? 'border-career-ink bg-career-ink text-career-paper' : 'border-career-ink/10 bg-career-paper text-career-slate hover:border-career-ink/25 hover:text-career-ink'}`}>{item}</button>)}</div></div></div>{filteredPosts.length > 0 ? <><div className="mt-10">{featuredPost && <BlogCard post={featuredPost} featured />}</div><div className="mt-5 grid gap-5 md:grid-cols-2">{restPosts.map((post) => <BlogCard key={post.id} post={post} />)}</div></> : <div className="mt-10 rounded-2xl border border-dashed border-career-ink/20 bg-career-white px-6 py-16 text-center"><Search size={27} className="mx-auto text-career-slate" /><h2 className="mt-5 font-display text-xl font-bold text-career-ink">No articles found</h2><p className="mt-2 text-sm text-career-slate">Try a different search term or category.</p></div>}</div></section>
    </main>
  );
}
