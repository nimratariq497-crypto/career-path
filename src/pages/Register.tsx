import { CheckCircle2, Eye, EyeOff, GraduationCap, LockKeyhole, Mail, UserRound } from 'lucide-react';
import { type FormEvent, useState } from 'react';
import { Link } from 'react-router-dom';
import { Logo } from '@/components/Logo';

type RegistrationForm = { name: string; email: string; password: string; confirmPassword: string; education: string };

export function Register() {
  const [form, setForm] = useState<RegistrationForm>({ name: '', email: '', password: '', confirmPassword: '', education: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.password || !form.confirmPassword || !form.education) {
      setError('Please complete every field to create your account.');
      setSuccess(false);
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      setError('Please enter a valid email address.');
      setSuccess(false);
      return;
    }
    if (form.password.length < 8) {
      setError('Your password should be at least 8 characters long.');
      setSuccess(false);
      return;
    }
    if (form.password !== form.confirmPassword) {
      setError('Your passwords do not match.');
      setSuccess(false);
      return;
    }
    setError('');
    setSuccess(true);
  };

  return <main className="min-h-[calc(100vh-76px)] bg-career-paper"><div className="container-shell flex justify-center py-14 md:py-20"><div className="w-full max-w-[700px]"><div className="flex justify-center"><Logo /></div><div className="mt-10 rounded-2xl border border-career-ink/10 bg-career-white p-7 shadow-card md:p-10"><div className="flex flex-col gap-5 border-b border-career-ink/10 pb-7 sm:flex-row sm:items-center"><span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-career-sage/20 text-career-ink"><GraduationCap size={24} /></span><div><h1 className="font-display text-3xl font-bold tracking-[-0.04em] text-career-ink">Create your account</h1><p className="mt-2 text-sm text-career-slate">Start building a clearer picture of your next step.</p></div></div><form onSubmit={handleSubmit} className="mt-8 space-y-5" noValidate><div className="grid gap-5 sm:grid-cols-2"><label className="block"><span className="field-label">Full name</span><div className="relative"><UserRound size={17} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-career-slate" /><input className="input-base pl-11" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} placeholder="Your full name" /></div></label><label className="block"><span className="field-label">Email address</span><div className="relative"><Mail size={17} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-career-slate" /><input className="input-base pl-11" type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} placeholder="you@example.com" /></div></label></div><label className="block"><span className="field-label">Education level</span><select className="input-base" value={form.education} onChange={(event) => setForm({ ...form, education: event.target.value })}><option value="">Select your education level</option><option>Secondary school</option><option>Intermediate</option><option>Diploma</option><option>Bachelor's degree</option><option>Master's degree</option></select></label><div className="grid gap-5 sm:grid-cols-2"><label className="block"><span className="field-label">Password</span><div className="relative"><LockKeyhole size={17} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-career-slate" /><input className="input-base pl-11 pr-11" type={showPassword ? 'text' : 'password'} value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} placeholder="At least 8 characters" /><button type="button" onClick={() => setShowPassword((visible) => !visible)} className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1 text-career-slate hover:text-career-ink" aria-label={showPassword ? 'Hide password' : 'Show password'}>{showPassword ? <EyeOff size={17} /> : <Eye size={17} />}</button></div></label><label className="block"><span className="field-label">Confirm password</span><div className="relative"><LockKeyhole size={17} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-career-slate" /><input className="input-base pl-11 pr-11" type={showConfirm ? 'text' : 'password'} value={form.confirmPassword} onChange={(event) => setForm({ ...form, confirmPassword: event.target.value })} placeholder="Repeat your password" /><button type="button" onClick={() => setShowConfirm((visible) => !visible)} className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1 text-career-slate hover:text-career-ink" aria-label={showConfirm ? 'Hide password' : 'Show password'}>{showConfirm ? <EyeOff size={17} /> : <Eye size={17} />}</button></div></label></div>{error && <p className="rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-800" role="alert">{error}</p>}{success && <p className="flex items-start gap-2 rounded-xl bg-career-sage/20 px-4 py-3 text-sm font-medium text-career-ink" role="status"><CheckCircle2 size={18} className="mt-0.5 shrink-0" /> Your account is ready — welcome to Career Path.</p>}<button type="submit" className="min-h-12 w-full rounded-xl bg-career-ink px-5 text-sm font-semibold text-career-paper transition-all hover:-translate-y-0.5 hover:bg-[#34464d]">Create account</button></form><p className="mt-7 text-center text-sm text-career-slate">Already have an account? <Link to="/login" className="font-bold text-career-ink underline underline-offset-4">Log in</Link></p></div></div></div></main>;
}
