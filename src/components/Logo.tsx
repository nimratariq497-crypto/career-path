import { Link } from 'react-router-dom';
import logoImg from '@/assets/Screenshot_2026-12-03_050156.png';

type LogoProps = {
  compact?: boolean;
  light?: boolean;
};

export function Logo({ compact = false, light = false }: LogoProps) {
  return (
    <Link to="/" className="group inline-flex items-center gap-2.5" aria-label="Career Path home">
      <img
        src={logoImg}
        alt="Career Path logo"
        className="h-10 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
        style={{ filter: 'none' }}
      />
      {!compact && (
        <span className={`font-display text-lg font-bold tracking-[-0.03em] ${light ? 'text-career-paper' : 'text-career-ink'}`}>
          Career <span className="font-normal">Path</span>
        </span>
      )}
    </Link>
  );
}
