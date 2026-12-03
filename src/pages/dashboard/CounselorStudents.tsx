import { ClipboardList, Heart, Mail, Search, Users } from 'lucide-react';
import { useMemo, useState } from 'react';
import { DashboardLayout } from '@/components/dashboard/DashboardLayout';
import { demoAppointments, demoCounselors, demoStudents } from '@/data/dashboard';

export function CounselorStudents() {
  const [query, setQuery] = useState('');
  const myCounselorId = demoCounselors[0].id;
  const myStudentIds = new Set(demoAppointments.filter((item) => item.counselorId === myCounselorId).map((item) => item.studentId));

  const students = useMemo(() => demoStudents.filter((student) => {
    const searchable = `${student.name} ${student.email} ${student.education}`.toLowerCase();
    return searchable.includes(query.trim().toLowerCase());
  }), [query]);

  return (
    <DashboardLayout role="counselor">
      <section className="rounded-2xl border border-career-ink/10 bg-career-white p-7 shadow-card md:p-9">
        <p className="eyebrow">Students</p>
        <h1 className="mt-3 font-display text-3xl font-bold tracking-[-0.04em] text-career-ink">Student consultation details</h1>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-career-slate md:text-base">Review each student's profile before a session: their education level, assessment progress and how many careers they are comparing. Students you have appointments with are marked as yours.</p>
      </section>

      <section className="mt-5">
        <label className="relative block max-w-xl">
          <span className="sr-only">Search students</span>
          <Search size={19} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-career-slate" />
          <input value={query} onChange={(event) => setQuery(event.target.value)} className="input-base pl-12" type="search" placeholder="Search by name, email or education level" />
        </label>

        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {students.map((student) => (
            <article key={student.id} className="card-lift flex h-full flex-col rounded-2xl border border-career-ink/10 bg-career-white p-6">
              <div className="flex items-start justify-between gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-career-ink font-display text-base font-bold text-career-paper">{student.name.charAt(0)}</span>
                {myStudentIds.has(student.id) && <span className="rounded-full bg-career-sage/25 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.1em] text-career-ink">My student</span>}
              </div>
              <h2 className="mt-4 font-display text-lg font-bold text-career-ink">{student.name}</h2>
              <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-career-slate"><Mail size={12} /> {student.email}</p>
              <div className="mt-4 space-y-2 border-t border-career-ink/10 pt-4 text-sm">
                <p><span className="font-semibold text-career-ink">Education:</span> <span className="text-career-slate">{student.education}</span></p>
                <p><span className="font-semibold text-career-ink">Joined:</span> <span className="text-career-slate">{student.joined}</span></p>
              </div>
              <div className="mt-auto flex gap-3 pt-5">
                <span className="inline-flex items-center gap-1.5 rounded-lg bg-career-paper px-3 py-2 text-xs font-semibold text-career-slate"><ClipboardList size={13} /> {student.assessmentsDone} assessments</span>
                <span className="inline-flex items-center gap-1.5 rounded-lg bg-career-paper px-3 py-2 text-xs font-semibold text-career-slate"><Heart size={13} /> {student.savedCareers} saved</span>
              </div>
            </article>
          ))}
        </div>

        {students.length === 0 && (
          <div className="mt-8 rounded-2xl border border-dashed border-career-ink/20 bg-career-white px-6 py-16 text-center">
            <Users size={27} className="mx-auto text-career-slate" />
            <h2 className="mt-5 font-display text-xl font-bold text-career-ink">No students found</h2>
            <p className="mt-2 text-sm text-career-slate">Try a different name or email.</p>
          </div>
        )}
      </section>
    </DashboardLayout>
  );
}
