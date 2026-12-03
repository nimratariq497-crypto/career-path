import { ArrowUpRight, BookOpen, Compass, Lightbulb, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { BlogPost } from '@/data/blogs';

const visualIcons = [Compass, Lightbulb, BookOpen, Sparkles];

export function BlogCard({ post, featured = false }: { post: BlogPost; featured?: boolean }) {
  const VisualIcon = visualIcons[post.title.length % visualIcons.length];
  return (
    <article className={`card-lift group overflow-hidden rounded-2xl border border-career-ink/10 bg-career-white ${featured ? 'md:grid md:grid-cols-[1.05fr_1fr]' : ''}`}>
      <div className={`relative min-h-[190px] overflow-hidden bg-gradient-to-br ${post.accent} p-6 ${featured ? 'md:min-h-full' : ''}`}>
        <div className="absolute -right-8 -top-8 h-36 w-36 rounded-full border border-career-paper/20" />
        <div className="absolute -bottom-14 -left-8 h-40 w-40 rounded-full border border-career-paper/15" />
        <div className="relative flex h-full flex-col justify-between">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-career-paper/15 text-career-paper backdrop-blur-sm"><VisualIcon size={23} strokeWidth={1.6} /></span>
          <div className="mt-10 flex items-center justify-between text-xs font-semibold text-career-paper/70"><span>CAREER PATH NOTES</span><span>2026</span></div>
        </div>
      </div>
      <div className="flex flex-col p-6 md:p-7">
        <div className="flex items-center justify-between gap-3 text-xs font-bold uppercase tracking-[0.14em] text-career-slate"><span>{post.category}</span><span className="font-medium normal-case tracking-normal text-career-slate/70">{post.readTime}</span></div>
        <h3 className={`mt-4 font-display font-bold leading-tight tracking-[-0.035em] text-career-ink ${featured ? 'text-2xl md:text-3xl' : 'text-xl'}`}>{post.title}</h3>
        <p className="mt-3 text-sm leading-6 text-career-slate">{post.excerpt}</p>
        <div className="mt-auto flex items-center justify-between gap-4 pt-6"><span className="text-xs text-career-slate/75">{post.date}</span><Link to={`/blog/${post.id}`} className="inline-flex items-center gap-2 text-sm font-bold text-career-ink transition-all group-hover:gap-3">Read more <ArrowUpRight size={16} /></Link></div>
      </div>
    </article>
  );
}
