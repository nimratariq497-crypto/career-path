import { Eye, EyeOff, LockKeyhole, Mail, UserRound } from 'lucide-react';
import { type FormEvent, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Logo } from '@/components/Logo';

type LoginForm = { email: string; password: string; remember: boolean; role: string };

export function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState<LoginForm>({ email: '', password: '', remember: false, role: 'Student' });
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!form.email.trim() || !form.password.trim()) {
      setError('Enter your email and password to continue.');
      setMessage('');
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      setError('Please enter a valid email address.');
      setMessage('');
      return;
    }
    setError('');
    const dashboardByRole: Record<string, string> = {
      Student: '/dashboard/student',
      Counselor: '/dashboard/counselor',
      Admin: '/dashboard/admin',
    };
    navigate(dashboardByRole[form.role] ?? '/dashboard/student');
  };

  return <main className="min-h-[calc(100vh-76px)] bg-career-paper"><div className="container-shell flex justify-center py-14 md:py-20"><div className="w-full max-w-[460px]"><div className="flex justify-center"><Logo /></div><div className="mt-10 rounded-2xl border border-career-ink/10 bg-career-white p-7 shadow-card md:p-9"><div className="text-center"><span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-career-sage/20 text-career-ink"><UserRound size={22} /></span><h1 className="mt-5 font-display text-3xl font-bold tracking-[-0.04em] text-career-ink">Welcome back</h1><p className="mt-2 text-sm text-career-slate">Sign in to continue your career exploration.</p></div><form onSubmit={handleSubmit} className="mt-8 space-y-5" noValidate><div><span className="field-label">I am signing in as</span><div className="grid grid-cols-3 gap-2">{['Student', 'Counselor', 'Admin'].map((role) => <button type="button" key={role} onClick={() => setForm({ ...form, role })} className={`rounded-xl border px-2 py-3 text-xs font-bold transition-colors ${form.role === role ? 'border-career-ink bg-career-ink text-career-paper' : 'border-career-ink/10 bg-career-paper text-career-slate hover:border-career-ink/25'}`}>{role}</button>)}</div></div><label className="block"><span className="field-label">Email address</span><div className="relative"><Mail size={17} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-career-slate" /><input className="input-base pl-11" type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} placeholder="you@example.com" /></div></label><label className="block"><span className="field-label">Password</span><div className="relative"><LockKeyhole size={17} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-career-slate" /><input className="input-base pl-11 pr-11" type={showPassword ? 'text' : 'password'} value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} placeholder="Enter your password" /><button type="button" onClick={() => setShowPassword((visible) => !visible)} className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1 text-career-slate hover:text-career-ink" aria-label={showPassword ? 'Hide password' : 'Show password'}>{showPassword ? <EyeOff size={17} /> : <Eye size={17} />}</button></div></label><div className="flex items-center justify-between gap-4"><label className="flex items-center gap-2 text-xs font-medium text-career-slate"><input type="checkbox" checked={form.remember} onChange={(event) => setForm({ ...form, remember: event.target.checked })} className="h-4 w-4 rounded border-career-ink/20 accent-[#263238]" /> Remember me</label><button type="button" onClick={() => setMessage('Password recovery will be available soon.')} className="text-xs font-bold text-career-ink underline underline-offset-4">Forgot password?</button></div>{error && <p className="rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-800" role="alert">{error}</p>}{message && <p className="rounded-xl bg-career-sage/20 px-4 py-3 text-sm font-medium text-career-ink" role="status">{message}</p>}<button type="submit" className="min-h-12 w-full rounded-xl bg-career-ink px-5 text-sm font-semibold text-career-paper transition-all hover:-translate-y-0.5 hover:bg-[#34464d]">Log in as {form.role}</button></form><p className="mt-7 text-center text-sm text-career-slate">New to Career Path? <Link to="/register" className="font-bold text-career-ink underline underline-offset-4">Create an account</Link></p></div></div></div></main>;
}
