// All site copy lives here. Every claim is traceable to a repo README,
// the load-test log, or the owner's LinkedIn — keep it that way.

export const links = {
  email: 'mailto:abhishekmurali2006@gmail.com',
  emailText: 'abhishekmurali2006@gmail.com',
  github: 'https://github.com/inwrongplannet',
  linkedin: 'https://www.linkedin.com/in/abhishekmg/',
  leetcode: 'https://leetcode.com/u/inwrongplannet/',
  resume: 'https://drive.google.com/file/d/1com8nXes6wlEi4a6z62q4pjTtvH-zWOr/view?usp=sharing',
}

export const nav = [
  { href: '#experience', label: 'Experience' },
  { href: '#work', label: 'Work' },
  { href: '#results', label: 'Results' },
  { href: '#contact', label: 'Contact' },
]

export const status = ['Final-year CS · AIT · CGPA 8.4', 'Backend · applied AI']

export const systemCells = [
  { label: 'API', tool: 'FastAPI', href: '#rag-framework' },
  { label: 'Auth + limits', tool: 'JWT · SlowAPI', href: '#link-forge' },
  { label: 'Queues', tool: 'Redis · RQ', href: '#rag-framework' },
  { label: 'Retrieval', tool: 'FAISS · LangChain', href: '#rag-framework' },
  null, // the model
  { label: 'Agents', tool: 'LangGraph', href: '#market-researcher' },
  { label: 'Storage', tool: 'PostgreSQL · Redis', href: '#link-forge' },
  { label: 'Tracing', tool: 'OpenTelemetry', href: '#rag-framework' },
  { label: 'Load tests', tool: 'k6 · Locust', href: '#link-forge' },
]

export const experience = [
  { when: 'Aug 2026 – now', role: 'Software Engineer Intern', org: 'Breville (Sage)', note: 'Bengaluru', current: true },
  { when: 'Mar – May 2026', role: 'Back End Developer Intern', org: 'Indian Railways', note: 'backend + document crawler' },
  { when: '2023 – 2025', role: 'Head of', org: 'The Big O', note: "AIT's tech club · founding member", roleThenOrg: true },
]

export const featured = [
  {
    id: 'rag-framework',
    eyebrow: 'No. 01 · Solo build · RAG infrastructure',
    title: 'RAG Framework',
    lead: true,
    tagline: 'Bring your own vector store and LLM, and run it yourself.',
    body: 'A self-hosted RAG service: a FastAPI backend that streams answers over SSE, async document ingestion on Redis/RQ, pluggable contracts for vector stores and LLMs, and OpenTelemetry tracing. Fully containerised.',
    links: [{ label: 'GitHub', href: 'https://github.com/inwrongplannet/RAG-implementation' }],
    drawing: 'rag',
  },
  {
    id: 'link-forge',
    eyebrow: 'No. 02 · Solo build · Backend',
    title: 'Link Forge',
    body: 'A URL-shortener API where I practised production patterns: JWT access and refresh tokens, Redis cache-aside for redirects, rate limiting, and click analytics on PostgreSQL.',
    links: [{ label: 'GitHub', href: 'https://github.com/inwrongplannet/link-forge' }],
    drawing: 'throughput',
  },
  {
    id: 'vouch',
    eyebrow: 'No. 03 · Team of 3 · Srujana 2026',
    title: 'Vouch',
    body: "Fair, explainable credit evidence for borrowers a bureau can't see: cash-flow checks, stress tests and a Web-of-Trust where people stake reputation on each other.",
    myPart: "the trust lifecycle and its hash-linked evidence ledger; I also owned the repo and merged the team's work.",
    links: [
      { label: 'Demo walkthrough', href: 'https://github.com/inwrongplannet/Srujana_hackathon2026_Vouch/blob/main/docs/DEMO.md' },
      { label: 'GitHub', href: 'https://github.com/inwrongplannet/Srujana_hackathon2026_Vouch' },
    ],
    drawing: 'hashchain',
  },
]

export const workbench = [
  {
    id: 'market-researcher',
    title: 'Market Research Engine',
    href: 'https://github.com/inwrongplannet/Market-Researcher',
    label: 'Small solo build',
    body: 'LangGraph agents research a startup idea; plain Python does the maths. LLM for synthesis, plain code for the numbers.',
    drawing: 'agents',
  },
  {
    id: 'causal-recommender',
    title: 'Causal Recommender',
    href: 'https://github.com/inwrongplannet/causal_rs',
    label: 'Research',
    body: 'A structural causal model scores how each article shifts diversity; a PPO policy uses it to rank news.',
    drawing: 'ndcg',
  },
  {
    id: 'project-aegis',
    title: 'Project Aegis',
    href: 'https://github.com/inwrongplannet/KJU',
    label: 'Team build',
    body: 'Clinical decision support on a patient knowledge graph: an LLM turns English into Cypher over Neo4j, plus XGBoost risk models.',
    myPart: 'market research, team lead and the pitch.',
    drawing: 'graph',
  },
]

export const about = {
  body: 'I started with Python in 2022 and kept building. My work spans GraphRAG, knowledge graphs, retrieval pipelines and agent orchestration, and the backend work that makes AI applications reliable and explainable.',
  facts: [
    ['Degree', 'B.E. Computer Science'],
    ['College', 'Acharya Institute of Technology'],
    ['CGPA', '8.4 / 10'],
    ['Graduating', '2027'],
    ['Based in', 'Bengaluru'],
  ],
}

export const results = {
  hackathons: [
    ['1st', 'SimbaGPT Hackathon, national'],
    ['2nd', 'CUEST 2.0, national'],
    ['2nd', 'Srujana 2025, national'],
    ['3rd', 'CypherQuest 2k25'],
  ],
  ideathons: [
    ['1st', 'Eureka 2025, IIT Bombay'],
    ['3rd', 'Inceptra 2025, BIT'],
  ],
  competitive: [
    ['1st', 'Capture The Flag, DSU'],
    ['1st', 'InQuery (SQL), KJU'],
    ['1st', 'Codenza, Srishti 2025'],
    ['1st', 'Coding & Debugging, SFGC'],
    ['1st', 'IT Quiz, SFGC'],
    ['2nd', 'IT Manager, KJU'],
    ['3rd', 'Code Relay (CP), KJU'],
  ],
  leadership: [
    { when: '2023–25', role: 'Head of The Big O', note: 'founding member' },
    { when: '2024', role: 'Event Head, Ignite 2024', note: '600+ participants' },
    { when: '2025', role: "Event Head, Tech Habba '25", note: '150+ volunteers, 2000+ participants' },
    { when: '2025', role: 'Event Head, Alumni Meet 2025', note: '2000+ participants' },
    { when: '2025', role: 'Technical Head, Acharya Habba 2025', note: '50k+ participants' },
  ],
}
