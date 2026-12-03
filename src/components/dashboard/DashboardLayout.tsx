import { BarChart3, CalendarDays, ClipboardList, FileText, GraduationCap, Heart, LayoutDashboard, LogOut, Menu, Search, Settings2, Users, X } from 'lucide-react';
import { useState, type ReactNode } from 'react';
import { NavLink } from 'react-router-dom';
import { Logo } from '@/components/Logo';
import type { Role } from '@/data/dashboard';

export type DashboardNavItem = { label: string; to: string; icon: typeof LayoutDashboard };

const navByRole: Record<Role, { title: string; person: string; subtitle: string; items: DashboardNavItem[] }> = {
  student: {
    title: 'Student dashboard',
    person: 'Yusuf Rahman',
    subtitle: "Bachelor's degree student",
    items: [
      { label: 'Overview', to: '/dashboard/student', icon: LayoutDashboard },
      { label: 'Assessments', to: '/dashboard/student/assessments', icon: ClipboardList },
      { label: 'Recommended careers', to: '/dashboard/student/recommendations', icon: GraduationCap },
      { label: 'Saved careers', to: '/dashboard/student/saved', icon: Heart },
      { label: 'Explore careers', to: '/dashboard/student/explore', icon: Search },
      { label: 'Counseling', to: '/dashboard/student/counseling', icon: CalendarDays },
    ],
  },
  counselor: {
    title: 'Counselor dashboard',
    person: 'Dr. Amara Hussain',
    subtitle: 'Technology & Engineering paths',
    items: [
      { label: 'Overview', to: '/dashboard/counselor', icon: LayoutDashboard },
      { label: 'Appointments', to: '/dashboard/counselor/appointments', icon: CalendarDays },
      { label: 'Students', to: '/dashboard/counselor/students', icon: Users },
    ],
  },
  admin: {
    title: 'Admin dashboard',
    person: 'System administrator',
    subtitle: 'Full platform access',
    items: [
      { label: 'Overview', to: '/dashboard/admin', icon: LayoutDashboard },
      { label: 'Students', to: '/dashboard/admin/students', icon: Users },
      { label: 'Counselors', to: '/dashboard/admin/counselors', icon: Users },
      { label: 'Career records', to: '/dashboard/admin/careers', icon: BarChart3 },
      { label: 'Website content', to: '/dashboard/admin/content', icon: FileText },
      { label: 'Settings', to: '/dashboard/admin/settings', icon: Settings2 },
    ],
  },
};

export function DashboardLayout({ role, children }: { role: Role; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const config = navByRole[role];

  return (
    <div className="min-h-screen bg-career-paper">
      <header className="sticky top-0 z-30 border-b border-career-ink/5 bg-career-paper/90 backdrop-blur-xl">
        <div className="container-shell flex h-[76px] items-center justify-between">
          <div className="flex items-center gap-3 lg:hidden">
            <button type="button" onClick={() => setOpen((state) => !state)} className="rounded-xl p-2 text-career-ink transition-colors hover:bg-career-white" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}>
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
            <Logo compact />
          </div>
          <div className="hidden items-center gap-3 lg:flex">
            <Logo />
            <span className="rounded-full bg-career-sage/20 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-career-ink">{config.title}</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden text-right sm:block">
              <p className="text-sm font-bold text-career-ink">{config.person}</p>
              <p className="text-xs text-career-slate">{config.subtitle}</p>
            </div>
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-career-ink font-display text-sm font-bold text-career-paper">{config.person.charAt(0)}</span>
          </div>
        </div>
      </header>

      <div className="container-shell flex gap-8 py-8">
        <aside className={`fixed inset-x-0 top-[76px] z-20 border-b border-career-ink/10 bg-career-white px-5 py-5 shadow-card lg:sticky lg:top-[100px] lg:z-auto lg:block lg:w-56 lg:shrink-0 lg:rounded-2xl lg:border lg:border-career-ink/10 lg:bg-career-white lg:px-4 lg:py-5 lg:shadow-card lg:inset-auto ${open ? 'block' : 'hidden'}`}>
          <nav className="flex flex-col gap-1" aria-label={`${config.title} navigation`}>
            {config.items.map((item) => (
              <NavLink key={item.to} to={item.to} end={item.to.split('/').length <= 3} onClick={() => setOpen(false)} className={({ isActive }) => `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition-colors ${isActive ? 'bg-career-ink text-career-paper' : 'text-career-slate hover:bg-career-paper hover:text-career-ink'}`}>
                <item.icon size={17} strokeWidth={2} />
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="mt-5 border-t border-career-ink/10 pt-4">
            <NavLink to="/" onClick={() => setOpen(false)} className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-career-slate transition-colors hover:bg-career-paper hover:text-career-ink">
              <LogOut size={17} strokeWidth={2} />
              Back to website
            </NavLink>
          </div>
        </aside>

        <main className="min-w-0 flex-1">{children}</main>
      </div>
    </div>
  );
}
