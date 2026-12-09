import Database from "better-sqlite3";
import path from "path";

/**
 * Seed the database with Saransh's portfolio data.
 * Edit this file to change your portfolio content, then re-run:
 *   npx tsx src/lib/db/seed.ts
 */

const DB_PATH = path.join(process.cwd(), "sqlite.db");
const sqlite = new Database(DB_PATH);
sqlite.pragma("journal_mode = WAL");

// ─── Clear existing data ────────────────────────────────────────────
sqlite.exec(`
  DELETE FROM projects;
  DELETE FROM experiences;
  DELETE FROM profile;
  DELETE FROM social_links;
`);

// ─── Profile ─────────────────────────────────────────────────────────
sqlite
  .prepare(
    `INSERT INTO profile (name, title, tagline, bio, email, phone, resume_url)
     VALUES (?, ?, ?, ?, ?, ?, ?)`
  )
  .run(
    "Saransh Sarang Naik",
    "B.Tech CSE Student • AI/ML & Software Systems",
    "I build things that work; and I think hard about why they should.",
    "Passionate about coding with a solid foundation built through years of hands-on experience. Enthusiastic about space and neural technology. Currently pursuing a BTech degree at IIIT Vadodara, with an aim to contribute meaningfully to technological advancements in the future.",
    "saransh.naik14@gmail.com",
    "+91 75591 84040",
    // Resume site index; visitors pick a variant there (variants are listed in src/content/site.ts).
    "https://saranshnaik.github.io/resume/"
  );

// ─── Social Links ────────────────────────────────────────────────────
const insertLink = sqlite.prepare(
  `INSERT INTO social_links (platform, label, url, icon, display_index)
   VALUES (?, ?, ?, ?, ?)`
);

insertLink.run("github", "GitHub", "https://github.com/saranshnaik", "github", 0);
insertLink.run("linkedin", "LinkedIn", "https://linkedin.com/in/saranshnaik14", "linkedin", 1);
insertLink.run("leetcode", "LeetCode [1537]", "https://leetcode.com/u/saranshh14/", "leetcode", 2);

// ─── Projects ────────────────────────────────────────────────────────
const insertProject = sqlite.prepare(
  `INSERT INTO projects (title, slug, tagline, description, tech_stack, live_url, github_url, image_url, display_index, featured, created_at, updated_at)
   VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, datetime('now'), datetime('now'))`
);

// Featured projects (the ones with real depth and impact)

insertProject.run(
  "Meeting Summarizer",
  "meeting-summarizer",
  "AI-powered meeting summarization & action-item extraction system",
  "Built during my internship at InfoBeans Technologies: an end-to-end AI meeting assistant that turns recordings into transcripts, summaries and action items, using FastAPI, Ollama and Next.js. Designed a four-agent pipeline (planning, execution, reflection, validation) that verifies action items before they are executed. Implemented an optimistic UI with real-time WebSocket status updates, and an admin dashboard for prompt versioning.",
  JSON.stringify(["TypeScript", "Next.js", "FastAPI", "Ollama", "WebSocket", "LLM Agents"]),
  null,
  "https://github.com/saranshnaik/MeetingSummarizer",
  null,
  0,
  1
);

insertProject.run(
  "Banking Chatbot — Accidental Data Leakage Prevention",
  "banking-chatbot-adlp",
  "Preventing sensitive data leakage in banking chatbots using fine-tuned T5-small",
  "Manuscript accepted at ETTIS 2026 as \"User-Driven Query Sanitisation for Interactive Chatbots using Fine-Tuned Sequence-to-Sequence Models\" (publication scheduled for January 2027). Fine-tuned a T5-small model to detect PII in user queries, reaching 89.3% detection accuracy. Built a sanitization pipeline that strips sensitive data and rephrases flagged queries before they reach the LLM. Answers to sanitized queries stay above 0.70 cosine similarity to answers on the original queries, so intent is preserved.",
  JSON.stringify(["Python", "Flask", "T5-small", "Transformers", "PyTorch", "NLP"]),
  null,
  "https://github.com/saranshnaik/sem5-design-project",
  null,
  1,
  1
);

insertProject.run(
  "MiniDocker",
  "minidocker",
  "A lightweight container runtime built from scratch in C",
  "A container runtime built from scratch in C, supporting 5+ core Docker-like commands (build, run, images, etc.). Builds images from Dockerfiles and runs containers with an isolated root filesystem, a custom hostname and interactive mode, using Linux namespaces and chroot / pivot_root for process and filesystem isolation.",
  JSON.stringify(["C", "Linux", "Namespaces", "chroot", "Make"]),
  null,
  "https://github.com/saranshnaik/sem5-os-project",
  null,
  2,
  1
);

insertProject.run(
  "RAG-Powered Document Q&A System",
  "rag-document-qa",
  "Retrieval-Augmented Generation pipeline for querying PDF documents",
  "An end-to-end Retrieval-Augmented Generation pipeline for asking questions about PDF documents: ingestion, chunking, embeddings, ChromaDB vector storage and answers from local LLMs, with the source passages shown for transparency. A modular ingestion / retrieval / generation architecture lets each stage be tested and reused independently.",
  JSON.stringify(["Python", "LangChain", "Ollama", "ChromaDB", "Streamlit", "RAG"]),
  null,
  "https://github.com/saranshnaik/ragproject",
  null,
  3,
  1
);

insertProject.run(
  "PresenceAI",
  "presenceai",
  "Adaptive phubbing detection for Android — HackCrux 2026 Top 10",
  "An Android app that detects phubbing (ignoring the people around you for your phone) from app-usage and notification signals, with an online logistic regression model estimating the user's state. An ε-greedy multi-armed bandit picks the nudge strategy, Gemini personalises the nudges, and the app learns from feedback. Built in 36 hours at HackCrux 2026 (LNMIIT Jaipur), ranking in the Top 10 of 100+ teams.",
  JSON.stringify(["Kotlin", "Android", "Gemini API", "Logistic Regression", "Multi-Armed Bandits"]),
  null,
  "https://github.com/saranshnaik/presenceai",
  null,
  4,
  1
);

// Other projects

insertProject.run(
  "Alumni Connect Network",
  "alumni-connect",
  "Full-stack social platform for alumni-student networking with real-time messaging",
  "A full-stack platform connecting alumni and current students for networking and mentorship, with real-time WebSocket messaging, posts and user profiles. Privacy-first design: all alumni data is fetched and verified directly from institute records.",
  JSON.stringify(["Next.js", "SQL", "FastAPI", "WebSockets"]),
  null,
  "https://github.com/saranshnaik/sem4-se-project",
  null,
  5,
  0
);

insertProject.run(
  "Tiny-NeRF Simulation",
  "tiny-nerf",
  "Neural Radiance Field simulation on consumer hardware",
  "Simulated a small-scale Neural Radiance Field (Tiny-NeRF) on a regular-user system as part of a semester AI project. Explored 3D scene representation using neural networks.",
  JSON.stringify(["Python", "PyTorch", "Neural Radiance Fields", "Computer Vision"]),
  null,
  "https://github.com/saranshnaik/sem5-ai-project",
  null,
  6,
  0
);

insertProject.run(
  "Synapse³ AI Labs",
  "synapse3-ai-labs",
  "CS367 Artificial Intelligence laboratory assignments",
  "AI laboratory assignments covering search algorithms, constraint satisfaction, game playing, probabilistic reasoning, and machine learning fundamentals.",
  JSON.stringify(["Python", "Artificial Intelligence", "Search Algorithms", "ML"]),
  null,
  "https://github.com/saranshnaik/Synapse3-AI-labs",
  null,
  7,
  0
);

insertProject.run(
  "TutorConnect",
  "tutorconnect",
  "Session tracking platform for tutors and students",
  "A way for Tutors and Students to track their scheduled sessions. Built as part of a DBMS course project, demonstrating database design, normalization, and query optimization.",
  JSON.stringify(["JavaScript", "SQL", "DBMS", "Node.js"]),
  null,
  "https://github.com/saranshnaik/sem4-dbms-project",
  null,
  8,
  0
);

insertProject.run(
  "Zira — Voice Assistant",
  "zira-voice-assistant",
  "A voice assistant demonstrating major OOP concepts",
  "Voice assistant with various functionalities built using Python, showcasing Object-Oriented Programming principles including encapsulation, inheritance, polymorphism, and abstraction.",
  JSON.stringify(["Python", "OOP", "Speech Recognition", "NLP"]),
  null,
  "https://github.com/saranshnaik/sem3-oops-project",
  null,
  9,
  0
);

insertProject.run(
  "Terminal File Manager",
  "terminal-file-manager",
  "File management system within the terminal / terminal emulator",
  "A file management system built entirely in C, operating within the terminal. Supports core file operations, directory navigation, and a terminal emulator interface.",
  JSON.stringify(["C", "Linux", "Systems Programming"]),
  null,
  "https://github.com/saranshnaik/sem2-it-project",
  null,
  10,
  0
);

insertProject.run(
  "Employee Management System",
  "employee-management",
  "CLI-based employee management system in C",
  "An employee management system built in C as a first-semester project. Covers CRUD operations, file I/O, and structured programming fundamentals.",
  JSON.stringify(["C", "File I/O", "CLI"]),
  null,
  "https://github.com/saranshnaik/sem1-it-project",
  null,
  11,
  0
);

// ─── Experiences ─────────────────────────────────────────────────────
const insertExp = sqlite.prepare(
  `INSERT INTO experiences (role, company, company_url, duration, description, tech_stack, display_index)
   VALUES (?, ?, ?, ?, ?, ?, ?)`
);

insertExp.run(
  "Python — AI/ML Intern",
  "InfoBeans Technologies Ltd.",
  "https://www.infobeans.com",
  "May 2026 – Jun 2026",
  "Built an AI meeting summarization and action-item extraction system end-to-end using FastAPI, Ollama and Next.js.\nDesigned a four-agent pipeline (planning, execution, reflection, validation) that verifies action items before execution.\nImplemented an optimistic UI with real-time WebSocket status updates and an admin dashboard for prompt versioning.\nCreated a dataset for an internal project by scraping and processing data from eight websites.",
  JSON.stringify(["Python", "FastAPI", "Next.js", "Ollama", "WebSocket", "LLM Agents"]),
  0
);

insertExp.run(
  "Teaching Assistant — Basic Electronics II & Digital Logic Design",
  "IIIT Vadodara",
  "https://iiitvadodara.ac.in",
  "Jan 2026 – Nov 2026",
  "Assisted a class of 130+ students in electronics lab sessions with circuit analysis, debugging and experiments.\nSupported quizzes, presentations and lab examinations.",
  JSON.stringify(["Electronics", "Digital Logic", "Teaching"]),
  1
);

insertExp.run(
  "Secretary & Joint Secretary",
  "Beats Dance Club, IIIT Vadodara",
  null,
  "Aug 2024 – Jul 2026",
  "Organized Nrityakala 2k25 and 2k26, the flagship event of Stavya, the annual cultural fest.",
  JSON.stringify(["Leadership", "Event Management"]),
  2
);

console.log("✅ Database seeded successfully!");
console.log("   - 1 profile (Saransh Sarang Naik)");
console.log("   - 3 social links (GitHub, LinkedIn, LeetCode)");
console.log("   - 12 projects (5 featured, 7 others)");
console.log("   - 3 experiences");

sqlite.close();
