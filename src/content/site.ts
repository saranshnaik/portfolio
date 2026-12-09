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

export type Highlight = {
  date: string; // shown in the label column
  kind: 'Publication' | 'Award' | 'Certification';
  title: string;
  meta: string;
  detail?: string;
  url?: string;
  urlLabel?: string;
};

export const highlights: Highlight[] = [
  {
    date: '2026',
    kind: 'Publication',
    title: 'User-Driven Query Sanitisation for Interactive Chatbots using Fine-Tuned Sequence-to-Sequence Models',
    meta: 'ETTIS 2026 · accepted, publication scheduled for January 2027',
    detail: 'Based on the Banking Chatbot data-leakage prevention project.',
    url: 'https://github.com/saranshnaik/sem5-design-project',
    urlLabel: 'Project code',
  },
  {
    date: 'Mar 2026',
    kind: 'Award',
    title: 'HackCrux 2026: Top 10 of 100+ teams',
    meta: 'LNMIIT Jaipur · 36-hour hackathon',
    detail: 'Built PresenceAI, an adaptive phubbing-detection app.',
    url: 'https://github.com/saranshnaik/presenceai',
    urlLabel: 'PresenceAI',
  },
  {
    date: 'Oct 2025',
    kind: 'Certification',
    title: 'Fundamentals of Deep Learning',
    meta: 'NVIDIA',
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: 'Languages', items: ['C', 'C++', 'Python', 'Java', 'Kotlin', 'JavaScript', 'TypeScript', 'SQL', 'HTML', 'CSS'] },
  { group: 'Web & Systems', items: ['Next.js', 'React', 'Node.js', 'FastAPI', 'Flask', 'REST APIs', 'WebSockets', 'Android', 'Linux'] },
  { group: 'AI / ML', items: ['PyTorch', 'NLP', 'Transformers', 'LLMs', 'LangChain', 'Ollama', 'RAG', 'Streamlit'] },
  { group: 'Databases', items: ['MySQL', 'PostgreSQL', 'MongoDB', 'ChromaDB', 'Firebase'] },
  { group: 'Tools & Cloud', items: ['Git', 'GitHub', 'Docker', 'Azure', 'AWS', 'Selenium', 'Google Colab'] },
  { group: 'Concepts', items: ['Data Structures & Algorithms', 'OOP', 'DBMS', 'Computer Networks', 'Operating Systems', 'Distributed Systems'] },
];

// At-a-glance facts under the hero (from the resume).
export const facts: { value: string; label: string }[] = [
  { value: '8.67', label: 'CGPA · IIIT Vadodara' },
  { value: 'ETTIS 2026', label: 'Paper accepted' },
  { value: 'Top 10', label: 'HackCrux 2026' },
  { value: 'InfoBeans', label: 'AI/ML internship' },
];

// One key result per featured project, keyed by project slug (from the resume).
export const projectHighlights: Record<string, string> = {
  'meeting-summarizer': 'Four-agent validation pipeline',
  'banking-chatbot-adlp': '89.3% PII detection · ETTIS 2026',
  minidocker: '5+ Docker-style commands, from scratch in C',
  'rag-document-qa': 'Answers cite their source passages',
  presenceai: 'Top 10 of 100+ teams · HackCrux 2026',
};

// Resume variants on the resume site (https://saranshnaik.github.io/resume/). Each page shows the
// resume with Open PDF / Download buttons and links to switch versions. The hero button uses
// resume_url from the DB (the index); the Contact section links each variant directly.
export const resumeVariants: { label: string; url: string }[] = [
  { label: 'ML / AI', url: 'https://saranshnaik.github.io/resume/ml/' },
  { label: 'Software Engineering', url: 'https://saranshnaik.github.io/resume/sde/' },
  { label: 'Security & Privacy', url: 'https://saranshnaik.github.io/resume/security/' },
];
