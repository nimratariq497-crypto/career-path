export type BlogPost = {
  id: string;
  category: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  accent: string;
  content: string[];
};

export const blogPosts: BlogPost[] = [
  {
    id: 'choose-right-career-after-intermediate',
    category: 'Career planning',
    title: 'How to Choose the Right Career After Intermediate',
    excerpt: 'A calm, practical way to move from many possibilities to a shortlist that feels right for you.',
    date: 'November 08, 2026',
    readTime: '5 min read',
    accent: 'from-[#263238] via-[#41566c] to-[#64748B]',
    content: [
      'Choosing a direction after intermediate can feel like a decision you have to make all at once. It is more useful to treat it as a process of learning about yourself and the options available to you.',
      'Start by writing down the subjects, activities and projects that hold your attention. Then look beyond job titles: explore what people in each career actually do, what they need to learn and which environments they work in.',
      'A good shortlist should include more than one option. Compare the education, skills and day-to-day responsibilities for each path, and speak with a teacher, family member or counsellor when you need another perspective.',
    ],
  },
  {
    id: 'importance-of-skills',
    category: 'Skills & strengths',
    title: 'Importance of Skills in Career Selection',
    excerpt: 'Your current skills are a starting point, not a fixed limit. Learn how to use them as clues for your next step.',
    date: 'October 26, 2026',
    readTime: '4 min read',
    accent: 'from-[#64748B] via-[#7d8e79] to-[#9CAF88]',
    content: [
      'Skills give you useful clues about the kinds of work you may enjoy and the environments where you can contribute. They can include technical abilities, communication, organisation, creativity and practical problem solving.',
      'You do not need to have every skill before exploring a career. Instead, compare what you already do well with what a career asks for, then identify one or two areas you would like to develop.',
      'Keeping a simple record of class projects, volunteering, hobbies and group work can help you notice strengths that are easy to overlook.',
    ],
  },
  {
    id: 'technology-careers-for-students',
    category: 'Explore fields',
    title: 'Technology Careers for Students',
    excerpt: 'Software, data, web and cybersecurity careers all solve different problems. Here is how to begin comparing them.',
    date: 'October 12, 2026',
    readTime: '6 min read',
    accent: 'from-[#263238] via-[#597083] to-[#9CAF88]',
    content: [
      'Technology is a broad field rather than one single career. Software developers create digital products, data analysts interpret information, web developers shape online experiences and cybersecurity analysts help protect systems.',
      'When comparing these paths, look at the questions that interest you. Do you enjoy building, investigating, explaining, designing or protecting? These preferences can point you toward different technology roles.',
      'Begin with small, low-pressure experiments. Read a career overview, try a beginner project or ask someone to describe their work. Exploration is valuable even before you make a final choice.',
    ],
  },
  {
    id: 'identify-interests-and-strengths',
    category: 'Self-discovery',
    title: 'How to Identify Your Interests and Strengths',
    excerpt: 'A simple reflection practice can help you notice patterns in the work, subjects and activities that energise you.',
    date: 'September 29, 2026',
    readTime: '4 min read',
    accent: 'from-[#9CAF88] via-[#71826c] to-[#41566c]',
    content: [
      'Interests are the subjects and activities you naturally want to understand more deeply. Strengths are the ways you tend to contribute effectively, such as explaining ideas, spotting patterns or organising people and information.',
      'Look for evidence instead of relying only on a quick feeling. Think about the assignments you enjoyed, the tasks others ask you to help with and the challenges you keep returning to.',
      'Your answers can change as you gain experience. Revisit them regularly and let exploration expand your view rather than forcing an early label.',
    ],
  },
  {
    id: 'why-career-planning-matters',
    category: 'Career planning',
    title: 'Why Career Planning Matters',
    excerpt: 'Planning does not lock you into one future. It gives you a clearer next step and room to adjust as you learn.',
    date: 'September 14, 2026',
    readTime: '3 min read',
    accent: 'from-[#41566c] via-[#64748B] to-[#9CAF88]',
    content: [
      'Career planning helps turn a large and uncertain question into smaller decisions. It can show you which information to gather, which skills to practise and which people to learn from.',
      'A plan should be flexible. Education, interests and opportunities change, so the goal is not to predict every detail but to make the next thoughtful step easier.',
      'Use planning as a conversation with yourself. Review what you know, name what you still need to learn and choose one action that moves your exploration forward.',
    ],
  },
];

export const blogCategories = ['All', ...Array.from(new Set(blogPosts.map((post) => post.category)))];

export const getBlogById = (id: string | undefined) => blogPosts.find((post) => post.id === id);
