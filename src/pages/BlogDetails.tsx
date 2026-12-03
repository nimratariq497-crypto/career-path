import { ArrowLeft, ArrowRight, CalendarDays, Clock3 } from 'lucide-react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { Button } from '@/components/Button';
import { getBlogById } from '@/data/blogs';

export function BlogDetails() {
  const { id } = useParams<{ id: string }>();
  const post = getBlogById(id);
  if (!post) return <Navigate to="/blog" replace />;

  return (
    <main>
      <section className={`bg-gradient-to-br ${post.accent} text-career-paper`}><div className="container-shell py-14 md:py-20"><Link to="/blog" className="inline-flex items-center gap-2 text-sm font-semibold text-career-paper/70 transition-colors hover:text-career-paper"><ArrowLeft size={17} /> Back to the blog</Link><div className="mt-14 max-w-3xl"><span className="rounded-full bg-career-paper/15 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-career-paper">{post.category}</span><h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.05] tracking-[-0.055em] sm:text-6xl">{post.title}</h1><div className="mt-7 flex flex-wrap items-center gap-5 text-sm text-career-paper/70"><span className="inline-flex items-center gap-2"><CalendarDays size={16} /> {post.date}</span><span className="inline-flex items-center gap-2"><Clock3 size={16} /> {post.readTime}</span></div></div></div></section>
      <section className="section-space bg-career-paper"><div className="container-shell grid gap-12 lg:grid-cols-[1fr_0.35fr] lg:items-start"><article className="rich-copy max-w-3xl rounded-2xl border border-career-ink/10 bg-career-white p-7 md:p-10"><p className="mb-8 border-b border-career-ink/10 pb-8 font-display text-xl font-semibold leading-relaxed text-career-ink md:text-2xl">A useful pause for students who want to make a thoughtful next move.</p>{post.content.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</article><aside className="rounded-2xl border border-career-ink/10 bg-career-white p-7 lg:sticky lg:top-8"><p className="eyebrow">Keep exploring</p><h2 className="mt-4 font-display text-2xl font-bold leading-tight tracking-[-0.03em] text-career-ink">Turn reflection into a next step.</h2><p className="mt-4 text-sm leading-6 text-career-slate">Browse career profiles and compare the details behind each path.</p><Button to="/careers" className="mt-6 w-full">Explore careers <ArrowRight size={17} /></Button></aside></div></section>
    </main>
  );
}
