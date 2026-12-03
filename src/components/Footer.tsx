import { ArrowUpRight, Mail, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Logo } from './Logo';

export function Footer() {
  return (
    <footer className="bg-career-ink text-career-paper">
      <div className="container-shell grid gap-12 py-14 md:grid-cols-[1.3fr_1fr_1fr_1.1fr]">
        <div>
          <Logo light />
          <p className="mt-5 max-w-xs text-sm leading-7 text-career-paper/65">A thoughtful starting point for students making sense of their interests, skills and future possibilities.</p>
        </div>
        <div>
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-career-sage">Explore</p>
          <div className="flex flex-col items-start gap-3 text-sm text-career-paper/70">
            <Link to="/about" className="transition-colors hover:text-career-paper">About us</Link>
            <Link to="/careers" className="transition-colors hover:text-career-paper">Career library</Link>
            <Link to="/blog" className="transition-colors hover:text-career-paper">Guidance blog</Link>
          </div>
        </div>
        <div>
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-career-sage">Support</p>
          <div className="flex flex-col items-start gap-3 text-sm text-career-paper/70">
            <Link to="/contact" className="transition-colors hover:text-career-paper">Contact us</Link>
            <Link to="/login" className="transition-colors hover:text-career-paper">Log in</Link>
            <Link to="/register" className="transition-colors hover:text-career-paper">Create an account</Link>
          </div>
        </div>
        <div>
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-career-sage">Contact</p>
          <div className="space-y-3 text-sm text-career-paper/70">
            <p className="flex items-start gap-3"><Mail size={17} className="mt-0.5 shrink-0 text-career-sage" /> <span>contact@careerpath.example</span></p>
            <p className="flex items-start gap-3"><MapPin size={17} className="mt-0.5 shrink-0 text-career-sage" /> <span>University guidance centre<br />Location placeholder</span></p>
          </div>
        </div>
      </div>
      <div className="border-t border-career-paper/10">
        <div className="container-shell flex flex-col gap-3 py-5 text-xs text-career-paper/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Career Path. Guidance for your next thoughtful step.</p>
          <Link to="/contact" className="inline-flex items-center gap-1 transition-colors hover:text-career-paper">Have a question? <ArrowUpRight size={13} /></Link>
        </div>
      </div>
    </footer>
  );
}
