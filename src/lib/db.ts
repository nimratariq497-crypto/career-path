import { supabase } from '@/lib/supabase';

export type SavedCareerRow = {
  career_id: string;
  note: string;
  saved_at: string;
};

export type AppointmentRow = {
  id: string;
  student_id: string;
  counselor_id: string;
  topic: string;
  preferred_date: string;
  preferred_slot: string;
  mode: string;
  status: string;
  note: string;
  request_number: number;
  students: { name: string; email: string; education: string } | null;
  counselors: { name: string } | null;
};

export async function fetchSavedCareers(studentId: string): Promise<SavedCareerRow[]> {
  const { data, error } = await supabase
    .from('saved_careers')
    .select('career_id, note, saved_at')
    .eq('student_id', studentId)
    .order('saved_at', { ascending: false });
  if (error) throw error;
  return (data ?? []) as SavedCareerRow[];
}

export async function removeSavedCareer(studentId: string, careerId: string): Promise<void> {
  const { error } = await supabase
    .from('saved_careers')
    .delete()
    .eq('student_id', studentId)
    .eq('career_id', careerId);
  if (error) throw error;
}

type RawAppointment = {
  id: string;
  student_id: string;
  counselor_id: string;
  topic: string;
  preferred_date: string;
  preferred_slot: string;
  mode: string;
  status: string;
  note: string;
  request_number: number;
  students: { name: string; email: string; education: string } | Array<{ name: string; email: string; education: string }> | null;
  counselors: { name: string } | Array<{ name: string }> | null;
};

function firstOrNull<T>(value: T | T[] | null | undefined): T | null {
  if (value === null || value === undefined) return null;
  return Array.isArray(value) ? (value[0] ?? null) : value;
}

function toAppointmentRow(raw: RawAppointment): AppointmentRow {
  return {
    id: raw.id,
    student_id: raw.student_id,
    counselor_id: raw.counselor_id,
    topic: raw.topic,
    preferred_date: raw.preferred_date,
    preferred_slot: raw.preferred_slot,
    mode: raw.mode,
    status: raw.status,
    note: raw.note,
    request_number: raw.request_number,
    students: firstOrNull(raw.students),
    counselors: firstOrNull(raw.counselors),
  };
}

export async function fetchMyAppointments(studentId: string): Promise<AppointmentRow[]> {
  const { data, error } = await supabase
    .from('appointments')
    .select('id, student_id, counselor_id, topic, preferred_date, preferred_slot, mode, status, note, request_number, students(name, email, education), counselors(name)')
    .eq('student_id', studentId)
    .order('request_number', { ascending: false });
  if (error) throw error;
  return ((data ?? []) as unknown as RawAppointment[]).map(toAppointmentRow);
}

export async function fetchCounselorAppointments(counselorId: string): Promise<AppointmentRow[]> {
  const { data, error } = await supabase
    .from('appointments')
    .select('id, student_id, counselor_id, topic, preferred_date, preferred_slot, mode, status, note, request_number, students(name, email, education), counselors(name)')
    .eq('counselor_id', counselorId)
    .order('request_number', { ascending: false });
  if (error) throw error;
  return ((data ?? []) as unknown as RawAppointment[]).map(toAppointmentRow);
}

export async function updateAppointmentStatus(id: string, status: string): Promise<void> {
  const { error } = await supabase.from('appointments').update({ status }).eq('id', id);
  if (error) throw error;
}

export async function fetchNextRequestNumber(counselorId: string): Promise<number> {
  const { data, error } = await supabase
    .from('appointments')
    .select('request_number')
    .order('request_number', { ascending: false })
    .limit(1);
  if (error) throw error;
  return ((data?.[0]?.request_number as number | undefined) ?? 0) + 1;
}

export async function insertAppointment(values: {
  student_id: string;
  counselor_id: string;
  topic: string;
  preferred_date: string;
  preferred_slot: string;
  mode: string;
  note: string;
  request_number: number;
}): Promise<void> {
  const { error } = await supabase.from('appointments').insert(values);
  if (error) throw error;
}

export async function fetchCounselors(): Promise<Array<{ id: string; name: string; specialisation: string; status: string }>> {
  const { data, error } = await supabase
    .from('counselors')
    .select('id, name, specialisation, status')
    .order('name');
  if (error) throw error;
  return (data ?? []) as Array<{ id: string; name: string; specialisation: string; status: string }>;
}
