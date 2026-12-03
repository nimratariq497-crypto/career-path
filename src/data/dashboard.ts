export type Role = 'student' | 'counselor' | 'admin';

import { careers } from '@/data/careers';

export type AssessmentStatus = 'not-started' | 'in-progress' | 'completed';

export type Assessment = {
  id: string;
  title: string;
  description: string;
  status: AssessmentStatus;
  progress: number;
  questions: number;
  answered: number;
};

export type Interest = {
  id: string;
  label: string;
  score: number;
};

export type SkillRecord = {
  id: string;
  label: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
};

export type SavedCareer = {
  careerId: string;
  savedAt: string;
  note: string;
};

export type AppointmentStatus = 'pending' | 'accepted' | 'declined' | 'completed' | 'cancelled';

export type Appointment = {
  id: string;
  studentId: string;
  studentName: string;
  studentEmail: string;
  studentEducation: string;
  counselorId: string;
  counselorName: string;
  topic: string;
  preferredDate: string;
  preferredSlot: string;
  mode: 'In person' | 'Online';
  status: AppointmentStatus;
  note: string;
  requestNumber: number;
};

export type CounselorRecord = {
  id: string;
  name: string;
  email: string;
  specialisation: string;
  office: string;
  availability: string;
  status: 'Available' | 'On leave';
};

export type StudentRecord = {
  id: string;
  name: string;
  email: string;
  education: string;
  joined: string;
  assessmentsDone: number;
  savedCareers: number;
};

export type ContentType = 'Page text' | 'Announcement' | 'Blog post';

export type ContentItem = {
  id: string;
  title: string;
  type: ContentType;
  lastEdited: string;
  status: 'Published' | 'Draft';
};

const today = 'December 03, 2026';

export const demoAssessments: Assessment[] = [
  {
    id: 'interests',
    title: 'Interests assessment',
    description: 'Rate activities and subjects to see which fields genuinely hold your attention.',
    status: 'completed',
    progress: 100,
    questions: 12,
    answered: 12,
  },
  {
    id: 'skills',
    title: 'Skills assessment',
    description: 'Reflect on what you already do well and where you want to grow stronger.',
    status: 'in-progress',
    progress: 60,
    questions: 10,
    answered: 6,
  },
  {
    id: 'education',
    title: 'Education review',
    description: 'Confirm your current level and subjects so guidance stays relevant.',
    status: 'not-started',
    progress: 0,
    questions: 6,
    answered: 0,
  },
];

export const demoInterests: Interest[] = [
  { id: 'i1', label: 'Building software and digital tools', score: 92 },
  { id: 'i2', label: 'Solving logical puzzles', score: 84 },
  { id: 'i3', label: 'Understanding data and patterns', score: 78 },
  { id: 'i4', label: 'Protecting systems and information', score: 64 },
  { id: 'i5', label: 'Visual and creative design', score: 51 },
];

export const demoSkills: SkillRecord[] = [
  { id: 's1', label: 'Problem solving', level: 'Advanced' },
  { id: 's2', label: 'Programming fundamentals', level: 'Intermediate' },
  { id: 's3', label: 'Data interpretation', level: 'Intermediate' },
  { id: 's4', label: 'Communication', level: 'Intermediate' },
  { id: 's5', label: 'Visual design', level: 'Beginner' },
];

export const demoSavedCareers: SavedCareer[] = [
  { careerId: 'software-developer', savedAt: 'Nov 28, 2026', note: 'Matches my interests result strongly.' },
  { careerId: 'cybersecurity-analyst', savedAt: 'Nov 21, 2026', note: 'Want to compare with software development.' },
  { careerId: 'data-analyst', savedAt: 'Nov 14, 2026', note: 'Backup option — enjoyed the spreadsheet unit.' },
];

export const demoCounselors: CounselorRecord[] = [
  {
    id: 'c1',
    name: 'Dr. Amara Hussain',
    email: 'amara.hussain@careerpath.example',
    specialisation: 'Technology & Engineering paths',
    office: 'Guidance centre, Room 204',
    availability: 'Sun – Thu, 9:00 – 14:00',
    status: 'Available',
  },
  {
    id: 'c2',
    name: 'Mr. Daniel Okafor',
    email: 'daniel.okafor@careerpath.example',
    specialisation: 'Business & Finance paths',
    office: 'Guidance centre, Room 210',
    availability: 'Mon – Fri, 10:00 – 15:00',
    status: 'Available',
  },
  {
    id: 'c3',
    name: 'Ms. Leila Farouk',
    email: 'leila.farouk@careerpath.example',
    specialisation: 'Healthcare & Education paths',
    office: 'Guidance centre, Room 208',
    availability: 'Tue – Sat, 9:00 – 13:00',
    status: 'On leave',
  },
];

export const demoStudents: StudentRecord[] = [
  { id: 'st1', name: 'Yusuf Rahman', email: 'yusuf.rahman@student.example', education: "Bachelor's degree", joined: 'Sep 02, 2026', assessmentsDone: 2, savedCareers: 3 },
  { id: 'st2', name: 'Fatima Noor', email: 'fatima.noor@student.example', education: 'Intermediate', joined: 'Sep 10, 2026', assessmentsDone: 3, savedCareers: 5 },
  { id: 'st3', name: 'Omar Sheikh', email: 'omar.sheikh@student.example', education: 'Secondary school', joined: 'Oct 05, 2026', assessmentsDone: 0, savedCareers: 0 },
  { id: 'st4', name: 'Hiba Ali', email: 'hiba.ali@student.example', education: 'Diploma', joined: 'Oct 22, 2026', assessmentsDone: 1, savedCareers: 2 },
  { id: 'st5', name: 'Khalid Mansour', email: 'khalid.mansour@student.example', education: "Master's degree", joined: 'Nov 12, 2026', assessmentsDone: 3, savedCareers: 4 },
];

export const demoAppointments: Appointment[] = [
  {
    id: 'a1',
    studentId: 'st2',
    studentName: 'Fatima Noor',
    studentEmail: 'fatima.noor@student.example',
    studentEducation: 'Intermediate',
    counselorId: 'c1',
    counselorName: 'Dr. Amara Hussain',
    topic: 'Choosing between software development and data analysis',
    preferredDate: 'December 08, 2026',
    preferredSlot: '10:00 – 10:45',
    mode: 'In person',
    status: 'pending',
    note: 'My interests assessment points to technology but I want to compare two paths.',
    requestNumber: 1,
  },
  {
    id: 'a2',
    studentId: 'st1',
    studentName: 'Yusuf Rahman',
    studentEmail: 'yusuf.rahman@student.example',
    studentEducation: "Bachelor's degree",
    counselorId: 'c1',
    counselorName: 'Dr. Amara Hussain',
    topic: 'Reviewing my skills assessment results',
    preferredDate: 'December 10, 2026',
    preferredSlot: '11:00 – 11:45',
    mode: 'Online',
    status: 'pending',
    note: 'Not sure how to read the skills gap the assessment showed.',
    requestNumber: 2,
  },
  {
    id: 'a3',
    studentId: 'st4',
    studentName: 'Hiba Ali',
    studentEmail: 'hiba.ali@student.example',
    studentEducation: 'Diploma',
    counselorId: 'c1',
    counselorName: 'Dr. Amara Hussain',
    topic: 'Planning next steps after my diploma',
    preferredDate: 'December 04, 2026',
    preferredSlot: '09:00 – 09:45',
    mode: 'In person',
    status: 'accepted',
    note: 'I have a shortlist saved and want a second opinion.',
    requestNumber: 3,
  },
  {
    id: 'a4',
    studentId: 'st5',
    studentName: 'Khalid Mansour',
    studentEmail: 'khalid.mansour@student.example',
    studentEducation: "Master's degree",
    counselorId: 'c2',
    counselorName: 'Mr. Daniel Okafor',
    topic: 'Career change discussion',
    preferredDate: 'November 26, 2026',
    preferredSlot: '13:00 – 13:45',
    mode: 'Online',
    status: 'completed',
    note: 'Completed session. Summary notes were shared with the student.',
    requestNumber: 4,
  },
  {
    id: 'a5',
    studentId: 'st2',
    studentName: 'Fatima Noor',
    studentEmail: 'fatima.noor@student.example',
    studentEducation: 'Intermediate',
    counselorId: 'c1',
    counselorName: 'Dr. Amara Hussain',
    topic: 'Understanding the career library',
    preferredDate: 'November 18, 2026',
    preferredSlot: '10:00 – 10:45',
    mode: 'In person',
    status: 'declined',
    note: 'Declined: slot clashed with a lecture. Student was offered alternatives.',
    requestNumber: 5,
  },
];

export const demoStudentProfile = {
  name: 'Yusuf Rahman',
  email: 'yusuf.rahman@student.example',
  education: "Bachelor's degree",
  joined: 'September 02, 2026',
  lastActive: today,
};

export const demoContent: ContentItem[] = [
  { id: 'ct1', title: 'Home — hero heading', type: 'Page text', lastEdited: 'Nov 30, 2026', status: 'Published' },
  { id: 'ct2', title: 'About — mission paragraph', type: 'Page text', lastEdited: 'Nov 30, 2026', status: 'Published' },
  { id: 'ct3', title: 'Winter break guidance sessions', type: 'Announcement', lastEdited: 'Dec 01, 2026', status: 'Published' },
  { id: 'ct4', title: 'Choosing between two paths (draft)', type: 'Blog post', lastEdited: 'Nov 27, 2026', status: 'Draft' },
  { id: 'ct5', title: 'Contact — office hours block', type: 'Page text', lastEdited: 'Nov 12, 2026', status: 'Published' },
];

/**
 * Predefined rule-based matching — no AI. Each career row in `careers.ts`
 * carries its own skill and ability keywords; we score a candidate career by
 * how many of the student's recorded interests and skills appear in those
 * fields, then sort highest first. Pure string matching against curated data.
 */
export type CareerMatch = {
  careerId: string;
  score: number;
  reasons: string[];
};

export function matchCareers(options: { interests: string[]; skills: string[]; excludeIds?: string[] }): CareerMatch[] {
  const { interests, skills, excludeIds = [] } = options;
  const signals = [...interests, ...skills].map((entry) => entry.toLowerCase());
  const results: CareerMatch[] = [];

  for (const career of careers) {
    if (excludeIds.includes(career.id)) continue;
    const haystack = `${career.title} ${career.category} ${career.shortDescription} ${career.overview} ${career.skills.join(' ')} ${career.abilities.join(' ')} ${career.opportunities.join(' ')}`.toLowerCase();
    const reasons: string[] = [];
    let score = 0;

    for (const interest of interests) {
      const words = interest.toLowerCase().split(/\s+/).filter((word) => word.length > 3);
      const hits = words.filter((word) => haystack.includes(word)).length;
      if (hits > 0) {
        score += Math.min(2, hits) * 9;
        reasons.push(`Interest: ${interest}`);
      }
    }
    for (const skill of skills) {
      const words = skill.toLowerCase().split(/\s+/).filter((word) => word.length > 3);
      const hits = words.filter((word) => haystack.includes(word)).length;
      if (hits > 0) {
        score += Math.min(2, hits) * 12;
        reasons.push(`Skill: ${skill}`);
      }
    }

    if (score > 0) results.push({ careerId: career.id, score, reasons: Array.from(new Set(reasons)).slice(0, 3) });
  }

  return results.sort((a, b) => b.score - a.score);
}
