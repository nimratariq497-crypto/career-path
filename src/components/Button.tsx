import { ArrowUpRight, type LucideIcon } from 'lucide-react';
import { Link } from 'react-router-dom';

type ButtonProps = {
  children: React.ReactNode;
  to?: string;
  href?: string;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'light' | 'text';
  icon?: LucideIcon;
  className?: string;
  type?: 'button' | 'submit';
};

export function Button({ children, to, href, onClick, variant = 'primary', icon: Icon = ArrowUpRight, className = '', type = 'button' }: ButtonProps) {
  const classes = `inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-5 text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-career-sage focus-visible:ring-offset-2 ${
    variant === 'primary'
      ? 'bg-career-ink text-career-paper shadow-lg shadow-career-ink/10 hover:-translate-y-0.5 hover:bg-[#34464d]'
      : variant === 'secondary'
        ? 'border border-career-ink/15 bg-career-white text-career-ink hover:-translate-y-0.5 hover:border-career-ink/30 hover:bg-career-paper'
        : variant === 'light'
          ? 'bg-career-paper text-career-ink hover:-translate-y-0.5 hover:bg-career-white'
          : 'px-0 text-career-ink hover:gap-3'
  } ${className}`;
  const content = <>{children}{Icon && <Icon size={17} strokeWidth={2} />}</>;

  if (to) return <Link to={to} className={classes}>{content}</Link>;
  if (href) return <a href={href} className={classes}>{content}</a>;
  return <button type={type} onClick={onClick} className={classes}>{content}</button>;
}
