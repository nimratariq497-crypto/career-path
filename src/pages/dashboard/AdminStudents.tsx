import { Mail, Search, Trash2, UserRound } from 'lucide-react';
import { useMemo, useState } from 'react';
import { DashboardLayout } from '@/components/dashboard/DashboardLayout';
import { demoStudents, type StudentRecord } from '@/data/dashboard';

export function AdminStudents() {
  const [students, setStudents] = useState<StudentRecord[]>(demoStudents);
  const [query, setQuery] = useState('');
  const [notice, setNotice] = useState('');

  const filtered = useMemo(() => students.filter((student) => {
    const searchable = `${student.name} ${student.email} ${student.education}`.toLowerCase();
    return searchable.includes(query.trim().toLowerCase());
  }), [students, query]);

  const removeStudent = (id: string) => {
    setStudents((current) => current.filter((student) => student.id !== id));
    setNotice('Student record removed.');
    window.setTimeout(() => setNotice(''), 4000);
  };

  return (
    <DashboardLayout role="admin">
      <section className="rounded-2xl border border-career-ink/10 bg-career-white p-7 shadow-card md:p-9">
        <p className="eyebrow">Manage students</p>
        <h1 className="mt-3 font-display text-3xl font-bold tracking-[-0.04em] text-career-ink">Registered students</h1>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-career-slate md:text-base">Every student account on the platform, with their education level and engagement summary. Removing a record is immediate in this demo.</p>
      </section>

      {notice && <p role="status" className="mt-5 rounded-xl bg-career-sage/20 px-4 py-3 text-sm font-medium text-career-ink">{notice}</p>}

      <section className="mt-5">
        <label className="relative block max-w-xl">
          <span className="sr-only">Search students</span>
          <Search size={19} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-career-slate" />
          <input value={query} onChange={(event) => setQuery(event.target.value)} className="input-base pl-12" type="search" placeholder="Search by name, email or education" />
        </label>

        <div className="mt-8 overflow-x-auto rounded-2xl border border-career-ink/10 bg-career-white">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead>
              <tr className="border-b border-career-ink/10 text-xs font-bold uppercase tracking-[0.1em] text-career-slate">
                <th className="px-6 py-4">Student</th>
                <th className="px-6 py-4">Education</th>
                <th className="px-6 py-4">Joined</th>
                <th className="px-6 py-4">Assessments</th>
                <th className="px-6 py-4">Saved</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((student) => (
                <tr key={student.id} className="border-b border-career-ink/5 last:border-0">
                  <td className="px-6 py-4">
                    <p className="inline-flex items-center gap-2 font-semibold text-career-ink"><UserRound size={14} className="text-career-slate" /> {student.name}</p>
                    <p className="mt-0.5 inline-flex items-center gap-2 pl-6 text-xs text-career-slate"><Mail size={11} /> {student.email}</p>
                  </td>
                  <td className="px-6 py-4 text-career-slate">{student.education}</td>
                  <td className="px-6 py-4 text-career-slate">{student.joined}</td>
                  <td className="px-6 py-4 text-career-slate">{student.assessmentsDone}/3</td>
                  <td className="px-6 py-4 text-career-slate">{student.savedCareers}</td>
                  <td className="px-6 py-4 text-right">
                    <button type="button" onClick={() => removeStudent(student.id)} className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-red-200 bg-career-white px-3 text-xs font-bold text-red-800 transition-colors hover:bg-red-50" aria-label={`Remove ${student.name}`}>
                      <Trash2 size={13} /> Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && <p className="px-6 py-10 text-center text-sm text-career-slate">No students match that search.</p>}
        </div>
      </section>
    </DashboardLayout>
  );
}
