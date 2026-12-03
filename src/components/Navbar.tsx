import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Logo } from './Logo';

const links = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Explore Careers', to: '/careers' },
  { label: 'Blog', to: '/blog' },
  { label: 'Contact Us', to: '/contact' },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="relative z-40 border-b border-career-ink/5 bg-career-paper/90 backdrop-blur-xl">
      <div className="container-shell flex h-[76px] items-center justify-between">
        <Logo />
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} className={({ isActive }) => `relative py-2 text-sm font-medium transition-colors after:absolute after:bottom-0 after:left-0 after:h-px after:bg-career-ink after:transition-all ${isActive ? 'text-career-ink after:w-full' : 'text-career-slate after:w-0 hover:text-career-ink hover:after:w-full'}`}>
              {link.label}
            </NavLink>
          ))}
        </nav>
        <div className="hidden items-center gap-3 sm:flex">
          <Link to="/login" className="rounded-xl px-4 py-2.5 text-sm font-semibold text-career-ink transition-colors hover:bg-career-white">Log in</Link>
          <Link to="/register" className="rounded-xl bg-career-ink px-4 py-2.5 text-sm font-semibold text-career-paper transition-all hover:-translate-y-0.5 hover:bg-[#34464d]">Get started</Link>
        </div>
        <button type="button" onClick={() => setIsOpen((open) => !open)} className="rounded-xl p-2 text-career-ink transition-colors hover:bg-career-white lg:hidden" aria-label={isOpen ? 'Close menu' : 'Open menu'} aria-expanded={isOpen}>
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      {isOpen && (
        <div className="border-t border-career-ink/5 bg-career-paper px-5 py-5 lg:hidden">
          <nav className="container-shell flex flex-col gap-1" aria-label="Mobile navigation">
            {links.map((link) => (
              <NavLink key={link.to} to={link.to} onClick={() => setIsOpen(false)} className={({ isActive }) => `rounded-xl px-3 py-3 text-sm font-semibold ${isActive ? 'bg-career-white text-career-ink' : 'text-career-slate'}`}>
                {link.label}
              </NavLink>
            ))}
            <div className="mt-4 grid grid-cols-2 gap-3 border-t border-career-ink/10 pt-4 sm:hidden">
              <Link to="/login" onClick={() => setIsOpen(false)} className="rounded-xl border border-career-ink/15 px-4 py-3 text-center text-sm font-semibold text-career-ink">Log in</Link>
              <Link to="/register" onClick={() => setIsOpen(false)} className="rounded-xl bg-career-ink px-4 py-3 text-center text-sm font-semibold text-career-paper">Get started</Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
