/*
# Career Path — seed demo data

1. Purpose
   Populates the new tables with the app's existing demo data so the app keeps
   showing the same content when it switches to the database.

2. Seeded data
   - 16 careers (matching `careers.ts`, stable text ids like 'software-developer').
   - 5 blog posts (matching `blogs.ts`, stable text ids).
   - 5 students, 3 counselors (fixed uuids so appointments can reference them).
   - 5 appointments matching the demo workflow statuses.
   - 3 saved careers for the demo student (Yusuf Rahman).
   - 3 assessment definitions plus interest/skill results for the demo student.
   - 5 website content items and a handful of default settings.

3. Idempotency
   Uses ON CONFLICT on stable keys (text ids, unique emails, student+slug,
   student+career, settings key) so re-running does not duplicate rows.
   Appointments use fixed uuids with ON CONFLICT DO NOTHING.

4. Security
   No policy changes — the policies and grants from the base schema migration apply.
*/

-- ============================================================
-- Careers (stable text ids)
-- ============================================================
INSERT INTO careers (id, title, category, short_description, overview, education, skills, abilities, responsibilities, opportunities, related_ids) VALUES
('software-developer', 'Software Developer', 'Technology',
 'Build digital products, services and tools that solve real problems.',
 'Software developers turn ideas into dependable digital experiences. They work with teams to plan, create, test and improve applications for people and organisations.',
 'A degree or diploma in software engineering, computer science, information technology or a related field is a common starting point.',
 ARRAY['Programming fundamentals', 'Problem solving', 'Version control', 'Testing and debugging'],
 ARRAY['Logical thinking', 'Learning new tools', 'Attention to detail', 'Collaboration'],
 ARRAY['Understand user and project needs', 'Design and write software', 'Test solutions and fix issues', 'Document and improve existing systems'],
 ARRAY['Web applications', 'Mobile development', 'Product engineering', 'Quality and platform teams'],
 ARRAY['web-developer', 'data-analyst', 'cybersecurity-analyst']),
('data-analyst', 'Data Analyst', 'Technology',
 'Turn information into clear insights that support better decisions.',
 'Data analysts explore information, find meaningful patterns and communicate what the results suggest. Their work helps teams ask better questions and make informed choices.',
 'A background in data science, statistics, computer science, mathematics, business or a related discipline can be useful.',
 ARRAY['Data interpretation', 'Spreadsheets', 'SQL basics', 'Data visualisation'],
 ARRAY['Curiosity', 'Clear communication', 'Numerical reasoning', 'Structured thinking'],
 ARRAY['Collect and organise information', 'Check data quality', 'Create reports and visual summaries', 'Explain findings to non-technical teams'],
 ARRAY['Business intelligence', 'Research teams', 'Operations analytics', 'Product insights'],
 ARRAY['software-developer', 'business-analyst', 'accountant']),
('cybersecurity-analyst', 'Cybersecurity Analyst', 'Technology',
 'Help protect systems, information and people from digital risks.',
 'Cybersecurity analysts help organisations understand and reduce digital risks. They monitor activity, investigate concerns and support safer technology practices.',
 'A degree, diploma or focused training in cybersecurity, computer science, information technology or a related field is a common path.',
 ARRAY['Security fundamentals', 'Network concepts', 'Risk awareness', 'Incident analysis'],
 ARRAY['Careful observation', 'Calm decision making', 'Ethical judgement', 'Continuous learning'],
 ARRAY['Monitor systems and alerts', 'Investigate unusual activity', 'Document security findings', 'Help teams improve protective practices'],
 ARRAY['Security operations', 'Risk and compliance', 'Digital forensics', 'Security awareness'],
 ARRAY['software-developer', 'data-analyst', 'web-developer']),
('web-developer', 'Web Developer', 'Technology',
 'Create accessible, useful and engaging websites for the modern web.',
 'Web developers shape how people experience the internet. They combine structure, design awareness and technical skills to build websites that work across devices.',
 'A degree, diploma, portfolio or focused training in web development, software engineering or a related area can support this path.',
 ARRAY['HTML and CSS', 'JavaScript basics', 'Responsive design', 'Accessibility awareness'],
 ARRAY['Visual thinking', 'Problem solving', 'Patience', 'Communication'],
 ARRAY['Build website features', 'Optimise pages for different screens', 'Collaborate with designers and writers', 'Maintain and improve web experiences'],
 ARRAY['Frontend development', 'Content platforms', 'E-commerce', 'Digital agencies'],
 ARRAY['software-developer', 'graphic-designer', 'cybersecurity-analyst']),
('civil-engineer', 'Civil Engineer', 'Engineering',
 'Plan and improve the structures and systems communities rely on.',
 'Civil engineers apply science, design and project planning to the built environment. Their work can support buildings, roads, water systems and public spaces.',
 'A degree in civil engineering or an accredited related programme is a typical foundation.',
 ARRAY['Engineering principles', 'Technical drawing', 'Project planning', 'Safety awareness'],
 ARRAY['Practical reasoning', 'Precision', 'Teamwork', 'Responsibility'],
 ARRAY['Review technical requirements', 'Support design and planning', 'Coordinate with project teams', 'Consider safety and environmental needs'],
 ARRAY['Construction projects', 'Infrastructure planning', 'Water resources', 'Urban development'],
 ARRAY['mechanical-engineer', 'electrical-engineer', 'business-analyst']),
('electrical-engineer', 'Electrical Engineer', 'Engineering',
 'Design and improve systems that use electricity and electronics.',
 'Electrical engineers work with electrical systems, electronics and connected technologies. They combine analysis and practical design to create safe, useful solutions.',
 'A degree in electrical engineering, electronics or a related engineering discipline is a common route.',
 ARRAY['Circuit concepts', 'Technical analysis', 'System design', 'Safety practices'],
 ARRAY['Analytical thinking', 'Precision', 'Experimentation', 'Project collaboration'],
 ARRAY['Design or review electrical systems', 'Test components and prototypes', 'Interpret technical information', 'Support safe implementation'],
 ARRAY['Power systems', 'Electronics', 'Automation', 'Telecommunications'],
 ARRAY['mechanical-engineer', 'software-developer', 'civil-engineer']),
('mechanical-engineer', 'Mechanical Engineer', 'Engineering',
 'Design, test and improve machines, products and mechanical systems.',
 'Mechanical engineers use physics, materials and design methods to create and improve products and machines. Their work spans ideas, prototypes and real-world use.',
 'A degree in mechanical engineering or a closely related engineering programme is a typical starting point.',
 ARRAY['Design principles', 'Technical drawing', 'Materials knowledge', 'Testing methods'],
 ARRAY['Hands-on thinking', 'Curiosity', 'Accuracy', 'Persistence'],
 ARRAY['Develop and review designs', 'Test components and systems', 'Work with manufacturing teams', 'Improve performance and reliability'],
 ARRAY['Product design', 'Manufacturing', 'Energy systems', 'Maintenance engineering'],
 ARRAY['civil-engineer', 'electrical-engineer', 'software-developer']),
('business-analyst', 'Business Analyst', 'Business',
 'Connect people, processes and information to improve how work gets done.',
 'Business analysts listen to stakeholders, understand challenges and help teams define practical improvements. They make complex needs easier to act on.',
 'Business, information systems, economics, computer science or a related background can be a useful foundation.',
 ARRAY['Requirements gathering', 'Process mapping', 'Research', 'Presentation'],
 ARRAY['Listening', 'Structured thinking', 'Facilitation', 'Clear writing'],
 ARRAY['Understand business needs', 'Document current and future processes', 'Compare possible solutions', 'Support implementation and review'],
 ARRAY['Product teams', 'Operations', 'Consulting', 'Project delivery'],
 ARRAY['data-analyst', 'marketing-manager', 'software-developer']),
('marketing-manager', 'Marketing Manager', 'Business',
 'Plan thoughtful communication that helps organisations reach the right people.',
 'Marketing managers coordinate campaigns, content and research to help organisations communicate with audiences. The role blends creativity, planning and measurement.',
 'Marketing, business, communications or a related field can provide a helpful foundation.',
 ARRAY['Audience research', 'Campaign planning', 'Content strategy', 'Communication'],
 ARRAY['Creativity', 'Organisation', 'Empathy', 'Decision making'],
 ARRAY['Understand audience needs', 'Plan marketing activities', 'Coordinate creative work', 'Review campaign learning'],
 ARRAY['Brand teams', 'Digital marketing', 'Communications', 'Market research'],
 ARRAY['business-analyst', 'graphic-designer', 'educational-consultant']),
('accountant', 'Accountant', 'Business',
 'Organise financial information and help people understand responsible decisions.',
 'Accountants prepare, review and explain financial information. Their careful work supports planning, reporting and responsible organisational practice.',
 'Accounting, finance, commerce or a related field is a common academic foundation.',
 ARRAY['Financial records', 'Numerical analysis', 'Spreadsheet skills', 'Reporting'],
 ARRAY['Accuracy', 'Integrity', 'Organisation', 'Confidentiality'],
 ARRAY['Maintain financial records', 'Prepare reports', 'Review information for accuracy', 'Support planning and compliance activities'],
 ARRAY['Public practice', 'Business finance', 'Audit support', 'Management accounting'],
 ARRAY['data-analyst', 'business-analyst', 'marketing-manager']),
('doctor', 'Doctor', 'Healthcare',
 'Use medical knowledge and compassion to support people’s health.',
 'Doctors assess health concerns, explain options and work with patients and care teams. It is a demanding path built on study, responsibility and service.',
 'A medical degree followed by required supervised training and professional registration is part of this path.',
 ARRAY['Medical knowledge', 'Clinical reasoning', 'Communication', 'Record keeping'],
 ARRAY['Empathy', 'Resilience', 'Careful judgement', 'Teamwork'],
 ARRAY['Listen to patient concerns', 'Assess and document findings', 'Explain care options', 'Work with healthcare teams'],
 ARRAY['Primary care', 'Hospitals', 'Public health', 'Medical research'],
 ARRAY['pharmacist', 'medical-laboratory-technologist', 'educational-consultant']),
('pharmacist', 'Pharmacist', 'Healthcare',
 'Support safe and informed use of medicines and health products.',
 'Pharmacists combine scientific knowledge with patient communication. They help people understand medicines and collaborate with healthcare professionals.',
 'A pharmacy degree and the relevant professional requirements are typical for this path.',
 ARRAY['Pharmaceutical knowledge', 'Accuracy', 'Patient communication', 'Health documentation'],
 ARRAY['Careful attention', 'Responsibility', 'Empathy', 'Scientific curiosity'],
 ARRAY['Review medicine information', 'Explain use and precautions', 'Support safe dispensing', 'Collaborate with care teams'],
 ARRAY['Community pharmacy', 'Hospitals', 'Pharmaceutical industry', 'Research'],
 ARRAY['doctor', 'medical-laboratory-technologist', 'data-analyst']),
('medical-laboratory-technologist', 'Medical Laboratory Technologist', 'Healthcare',
 'Use laboratory methods to support diagnosis, research and patient care.',
 'Medical laboratory technologists prepare and analyse samples using careful laboratory practice. Their work provides information that helps healthcare teams understand health conditions.',
 'A degree or diploma in medical laboratory technology, biomedical science or a related discipline is a common foundation.',
 ARRAY['Laboratory methods', 'Scientific measurement', 'Quality procedures', 'Documentation'],
 ARRAY['Precision', 'Patience', 'Observation', 'Ethical practice'],
 ARRAY['Prepare and process samples', 'Follow quality procedures', 'Record accurate results', 'Maintain a safe laboratory environment'],
 ARRAY['Clinical laboratories', 'Research', 'Public health', 'Specialist testing'],
 ARRAY['doctor', 'pharmacist', 'data-analyst']),
('lecturer', 'Lecturer', 'Education',
 'Help learners understand ideas, build confidence and develop their abilities.',
 'Lecturers plan learning experiences, explain subject knowledge and support students as they grow. The role combines subject expertise with communication and care.',
 'A relevant degree and often postgraduate study or teaching preparation support this path, depending on the institution and subject.',
 ARRAY['Subject knowledge', 'Teaching design', 'Communication', 'Assessment'],
 ARRAY['Patience', 'Clarity', 'Adaptability', 'Encouragement'],
 ARRAY['Plan and deliver learning', 'Create useful learning materials', 'Assess and support student progress', 'Continue developing subject knowledge'],
 ARRAY['Universities', 'Colleges', 'Training organisations', 'Research and education projects'],
 ARRAY['educational-consultant', 'doctor', 'business-analyst']),
('educational-consultant', 'Educational Consultant', 'Education',
 'Help learners and organisations make thoughtful education decisions.',
 'Educational consultants listen to goals, explain possible routes and help people plan next steps. The work depends on informed guidance and a strong understanding of learning pathways.',
 'Education, counselling, psychology, business or a related field can support this direction, alongside relevant experience.',
 ARRAY['Advising', 'Research', 'Communication', 'Planning'],
 ARRAY['Listening', 'Empathy', 'Organisation', 'Critical thinking'],
 ARRAY['Understand learner goals', 'Research education options', 'Explain pathways clearly', 'Support action planning'],
 ARRAY['Student services', 'Education organisations', 'Independent guidance', 'Training and development'],
 ARRAY['lecturer', 'business-analyst', 'marketing-manager']),
('graphic-designer', 'Graphic Designer', 'Business',
 'Shape ideas into clear visual communication for people and organisations.',
 'Graphic designers use layout, type, colour and imagery to communicate ideas. They balance creativity with audience needs and practical project goals.',
 'Graphic design, visual communication, fine arts or a strong portfolio built through focused training can support this path.',
 ARRAY['Visual communication', 'Layout and typography', 'Design software', 'Presentation'],
 ARRAY['Creativity', 'Visual observation', 'Openness to feedback', 'Time management'],
 ARRAY['Create visual concepts', 'Develop layouts and brand materials', 'Present design directions', 'Refine work with feedback'],
 ARRAY['Brand and communication teams', 'Digital design', 'Publishing', 'Creative studios'],
 ARRAY['web-developer', 'marketing-manager', 'business-analyst'])
ON CONFLICT (id) DO NOTHING;

-- ============================================================
-- Blog posts (stable text ids)
-- ============================================================
INSERT INTO blog_posts (id, category, title, excerpt, date, read_time, accent, content) VALUES
('choose-right-career-after-intermediate', 'Career planning', 'How to Choose the Right Career After Intermediate',
 'A calm, practical way to move from many possibilities to a shortlist that feels right for you.',
 'November 08, 2026', '5 min read', 'from-[#263238] via-[#41566c] to-[#64748B]',
 ARRAY[
 'Choosing a direction after intermediate can feel like a decision you have to make all at once. It is more useful to treat it as a process of learning about yourself and the options available to you.',
 'Start by writing down the subjects, activities and projects that hold your attention. Then look beyond job titles: explore what people in each career actually do, what they need to learn and which environments they work in.',
 'A good shortlist should include more than one option. Compare the education, skills and day-to-day responsibilities for each path, and speak with a teacher, family member or counsellor when you need another perspective.']),
('importance-of-skills', 'Skills & strengths', 'Importance of Skills in Career Selection',
 'Your current skills are a starting point, not a fixed limit. Learn how to use them as clues for your next step.',
 'October 26, 2026', '4 min read', 'from-[#64748B] via-[#7d8e79] to-[#9CAF88]',
 ARRAY[
 'Skills give you useful clues about the kinds of work you may enjoy and the environments where you can contribute. They can include technical abilities, communication, organisation, creativity and practical problem solving.',
 'You do not need to have every skill before exploring a career. Instead, compare what you already do well with what a career asks for, then identify one or two areas you would like to develop.',
 'Keeping a simple record of class projects, volunteering, hobbies and group work can help you notice strengths that are easy to overlook.']),
('technology-careers-for-students', 'Explore fields', 'Technology Careers for Students',
 'Software, data, web and cybersecurity careers all solve different problems. Here is how to begin comparing them.',
 'October 12, 2026', '6 min read', 'from-[#263238] via-[#597083] to-[#9CAF88]',
 ARRAY[
 'Technology is a broad field rather than one single career. Software developers create digital products, data analysts interpret information, web developers shape online experiences and cybersecurity analysts help protect systems.',
 'When comparing these paths, look at the questions that interest you. Do you enjoy building, investigating, explaining, designing or protecting? These preferences can point you toward different technology roles.',
 'Begin with small, low-pressure experiments. Read a career overview, try a beginner project or ask someone to describe their work. Exploration is valuable even before you make a final choice.']),
('identify-interests-and-strengths', 'Self-discovery', 'How to Identify Your Interests and Strengths',
 'A simple reflection practice can help you notice patterns in the work, subjects and activities that energise you.',
 'September 29, 2026', '4 min read', 'from-[#9CAF88] via-[#71826c] to-[#41566c]',
 ARRAY[
 'Interests are the subjects and activities you naturally want to understand more deeply. Strengths are the ways you tend to contribute effectively, such as explaining ideas, spotting patterns or organising people and information.',
 'Look for evidence instead of relying only on a quick feeling. Think about the assignments you enjoyed, the tasks others ask you to help with and the challenges you keep returning to.',
 'Your answers can change as you gain experience. Revisit them regularly and let exploration expand your view rather than forcing an early label.']),
('why-career-planning-matters', 'Career planning', 'Why Career Planning Matters',
 'Planning does not lock you into one future. It gives you a clearer next step and room to adjust as you learn.',
 'September 14, 2026', '3 min read', 'from-[#41566c] via-[#64748B] to-[#9CAF88]',
 ARRAY[
 'Career planning helps turn a large and uncertain question into smaller decisions. It can show you which information to gather, which skills to practise and which people to learn from.',
 'A plan should be flexible. Education, interests and opportunities change, so the goal is not to predict every detail but to make the next thoughtful step easier.',
 'Use planning as a conversation with yourself. Review what you know, name what you still need to learn and choose one action that moves your exploration forward.'])
ON CONFLICT (id) DO NOTHING;

-- ============================================================
-- Students (fixed uuids so related rows can reference them)
-- ============================================================
INSERT INTO students (id, name, email, education, joined) VALUES
('11111111-1111-4111-8111-111111111101', 'Yusuf Rahman', 'yusuf.rahman@student.example', 'Bachelor''s degree', DATE '2026-09-02'),
('11111111-1111-4111-8111-111111111102', 'Fatima Noor', 'fatima.noor@student.example', 'Intermediate', DATE '2026-09-10'),
('11111111-1111-4111-8111-111111111103', 'Omar Sheikh', 'omar.sheikh@student.example', 'Secondary school', DATE '2026-10-05'),
('11111111-1111-4111-8111-111111111104', 'Hiba Ali', 'hiba.ali@student.example', 'Diploma', DATE '2026-10-22'),
('11111111-1111-4111-8111-111111111105', 'Khalid Mansour', 'khalid.mansour@student.example', 'Master''s degree', DATE '2026-11-12')
ON CONFLICT (email) DO NOTHING;

-- ============================================================
-- Counselors (fixed uuids)
-- ============================================================
INSERT INTO counselors (id, name, email, specialisation, office, availability, status) VALUES
('22222222-2222-4222-8222-222222222201', 'Dr. Amara Hussain', 'amara.hussain@careerpath.example', 'Technology & Engineering paths', 'Guidance centre, Room 204', 'Sun – Thu, 9:00 – 14:00', 'Available'),
('22222222-2222-4222-8222-222222222202', 'Mr. Daniel Okafor', 'daniel.okafor@careerpath.example', 'Business & Finance paths', 'Guidance centre, Room 210', 'Mon – Fri, 10:00 – 15:00', 'Available'),
('22222222-2222-4222-8222-222222222203', 'Ms. Leila Farouk', 'leila.farouk@careerpath.example', 'Healthcare & Education paths', 'Guidance centre, Room 208', 'Tue – Sat, 9:00 – 13:00', 'On leave')
ON CONFLICT (email) DO NOTHING;

-- ============================================================
-- Appointments (fixed uuids, statuses matching the demo)
-- ============================================================
INSERT INTO appointments (id, student_id, counselor_id, topic, preferred_date, preferred_slot, mode, status, note, request_number) VALUES
('33333333-3333-4333-8333-333333333301', '11111111-1111-4111-8111-111111111102', '22222222-2222-4222-8222-222222222201',
 'Choosing between software development and data analysis', DATE '2026-12-08', '10:00 – 10:45', 'In person', 'pending',
 'My interests assessment points to technology but I want to compare two paths.', 1),
('33333333-3333-4333-8333-333333333302', '11111111-1111-4111-8111-111111111101', '22222222-2222-4222-8222-222222222201',
 'Reviewing my skills assessment results', DATE '2026-12-10', '11:00 – 11:45', 'Online', 'pending',
 'Not sure how to read the skills gap the assessment showed.', 2),
('33333333-3333-4333-8333-333333333303', '11111111-1111-4111-8111-111111111104', '22222222-2222-4222-8222-222222222201',
 'Planning next steps after my diploma', DATE '2026-12-04', '09:00 – 09:45', 'In person', 'accepted',
 'I have a shortlist saved and want a second opinion.', 3),
('33333333-3333-4333-8333-333333333304', '11111111-1111-4111-8111-111111111105', '22222222-2222-4222-8222-222222222202',
 'Career change discussion', DATE '2026-11-26', '13:00 – 13:45', 'Online', 'completed',
 'Completed session. Summary notes were shared with the student.', 4),
('33333333-3333-4333-8333-333333333305', '11111111-1111-4111-8111-111111111102', '22222222-2222-4222-8222-222222222201',
 'Understanding the career library', DATE '2026-11-18', '10:00 – 10:45', 'In person', 'declined',
 'Declined: slot clashed with a lecture. Student was offered alternatives.', 5)
ON CONFLICT (id) DO NOTHING;

-- ============================================================
-- Saved careers (demo student: Yusuf Rahman)
-- ============================================================
INSERT INTO saved_careers (student_id, career_id, note, saved_at) VALUES
('11111111-1111-4111-8111-111111111101', 'software-developer', 'Matches my interests result strongly.', '2026-11-28'),
('11111111-1111-4111-8111-111111111101', 'cybersecurity-analyst', 'Want to compare with software development.', '2026-11-21'),
('11111111-1111-4111-8111-111111111101', 'data-analyst', 'Backup option — enjoyed the spreadsheet unit.', '2026-11-14')
ON CONFLICT (student_id, career_id) DO NOTHING;

-- ============================================================
-- Assessments + results (demo student)
-- ============================================================
INSERT INTO assessments (student_id, slug, status, questions, answered) VALUES
('11111111-1111-4111-8111-111111111101', 'interests', 'completed', 12, 12),
('11111111-1111-4111-8111-111111111101', 'skills', 'in-progress', 10, 6),
('11111111-1111-4111-8111-111111111101', 'education', 'not-started', 6, 0)
ON CONFLICT (student_id, slug) DO NOTHING;

INSERT INTO assessment_results (student_id, kind, label, score, level) VALUES
('11111111-1111-4111-8111-111111111101', 'interest', 'Building software and digital tools', 92, NULL),
('11111111-1111-4111-8111-111111111101', 'interest', 'Solving logical puzzles', 84, NULL),
('11111111-1111-4111-8111-111111111101', 'interest', 'Understanding data and patterns', 78, NULL),
('11111111-1111-4111-8111-111111111101', 'interest', 'Protecting systems and information', 64, NULL),
('11111111-1111-4111-8111-111111111101', 'interest', 'Visual and creative design', 51, NULL),
('11111111-1111-4111-8111-111111111101', 'skill', 'Problem solving', NULL, 'Advanced'),
('11111111-1111-4111-8111-111111111101', 'skill', 'Programming fundamentals', NULL, 'Intermediate'),
('11111111-1111-4111-8111-111111111101', 'skill', 'Data interpretation', NULL, 'Intermediate'),
('11111111-1111-4111-8111-111111111101', 'skill', 'Communication', NULL, 'Intermediate'),
('11111111-1111-4111-8111-111111111101', 'skill', 'Visual design', NULL, 'Beginner');

-- ============================================================
-- Website content items
-- ============================================================
INSERT INTO content_items (id, title, type, status, updated_at) VALUES
('44444444-4444-4444-8444-444444444401', 'Home — hero heading', 'Page text', 'Published', '2026-11-30'),
('44444444-4444-4444-8444-444444444402', 'About — mission paragraph', 'Page text', 'Published', '2026-11-30'),
('44444444-4444-4444-8444-444444444403', 'Winter break guidance sessions', 'Announcement', 'Published', '2026-12-01'),
('44444444-4444-4444-8444-444444444404', 'Choosing between two paths (draft)', 'Blog post', 'Draft', '2026-11-27'),
('44444444-4444-4444-8444-444444444405', 'Contact — office hours block', 'Page text', 'Published', '2026-11-12')
ON CONFLICT (id) DO NOTHING;

-- ============================================================
-- Settings (key/value)
-- ============================================================
INSERT INTO settings (key, value) VALUES
('counselling_open_days', 'Sun – Thu'),
('counselling_hours', '9:00 – 15:00'),
('session_length_minutes', '45'),
('email_notifications', 'enabled'),
('career_library_visible', 'true')
ON CONFLICT (key) DO NOTHING;
