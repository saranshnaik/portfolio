// Static content that isn't in the database (the DB schema has no columns for it, and
// migrate.ts only creates missing tables, so new columns would break existing databases).
// Edit here and rebuild. Source: resumes/Saransh_Resume_Nov26.pdf.

// Shown as a badge in the hero and in the contact section. Set `open: false` to hide it.
export const availability = {
  open: true,
  badge: 'Open to SDE & AI/ML roles',
  badgeDetail: 'Graduating 2027', // hidden on narrow phones so the badge stays on one line
  pitch:
    "I'm actively looking for software engineering and AI/ML roles, starting after I graduate in May 2027. If you're hiring, or know a team that needs someone who builds systems end to end, I'd love to talk.",
};

export const education = [
  {
    degree: 'B.Tech in Computer Science and Engineering',
    school: 'Indian Institute of Information Technology Vadodara',
    period: '2023 – 2027',
    detail: 'CGPA 8.67 / 10',
  },
];

export type Highlight = { kind: 'Publication' | 'Award' | 'Certification'; title: string; meta: string; detail?: string; url?: string; urlLabel?: string };

export const highlights: Highlight[] = [
  {
    kind: 'Publication',
    title: 'User-Driven Query Sanitisation for Interactive Chatbots using Fine-Tuned Sequence-to-Sequence Models',
    meta: 'ETTIS 2026 · accepted, publication scheduled for January 2027',
    detail: 'Based on the Banking Chatbot data-leakage prevention project.',
    url: 'https://github.com/saranshnaik/sem5-design-project',
    urlLabel: 'Project code',
  },
  {
    kind: 'Award',
    title: 'HackCrux 2026: Top 10 of 100+ teams',
    meta: 'LNMIIT Jaipur · March 2026',
    detail: 'Built PresenceAI in a 36-hour hackathon.',
    url: 'https://github.com/saranshnaik/presenceai',
    urlLabel: 'PresenceAI',
  },
  {
    kind: 'Certification',
    title: 'Fundamentals of Deep Learning',
    meta: 'NVIDIA · October 2025',
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: 'Languages', items: ['C', 'C++', 'Python', 'Java', 'Kotlin', 'JavaScript', 'TypeScript', 'SQL', 'HTML', 'CSS'] },
  { group: 'Web, App & Systems', items: ['Next.js', 'React', 'Node.js', 'FastAPI', 'Flask', 'REST APIs', 'WebSockets', 'Android', 'Linux'] },
  { group: 'AI & Machine Learning', items: ['PyTorch', 'NLP', 'Transformers', 'LLMs', 'LangChain', 'Ollama', 'RAG', 'Streamlit'] },
  { group: 'Databases', items: ['MySQL', 'PostgreSQL', 'MongoDB', 'ChromaDB', 'Firebase'] },
  { group: 'Tools & Cloud', items: ['Git', 'GitHub', 'Docker', 'Azure', 'AWS', 'Selenium', 'Google Colab'] },
  { group: 'Concepts', items: ['Data Structures & Algorithms', 'OOP', 'DBMS', 'Computer Networks', 'Operating Systems', 'Distributed Systems'] },
];
