// All site copy lives here. Facts follow the résumé linked below.
// House rule: plain words, no internal jargon.

export const PERSON = {
  name: 'Gautham Manuru Prabhu',
  email: 'gauthammprabhu2002@gmail.com',
  github: 'https://github.com/GauthamPrabhuM',
  linkedin: 'https://www.linkedin.com/in/gautham-prabhu-5b2342192/',
  research: 'https://gauthamprabhum.github.io/',
  scholar: 'https://scholar.google.com/citations?user=eFGVT2UAAAAJ',
  resume: '/assets/Gautham_Manuru_Prabhu_Resume_Dec2026.pdf',
}

export const SECTIONS = [
  ['about', 'About'],
  ['experience', 'Experience'],
  ['projects', 'Projects'],
  ['research', 'Research'],
  ['education', 'Education'],
  ['awards', 'Awards and skills'],
  ['hobbies', 'Hobbies'],
] as const

export const ROLES = [
  {
    title: 'Software Engineer II',
    dates: 'Oct 2025 to now',
    points: [
      'Lead developer of an AI agent that works out why hardware fails its tests. It finds a cause for about 70% of the failures that used to go unexplained.',
      'Helped build a support agent that resolves 30% of routine requests. Together, the two agents cut support cases by 35% and save about $450,000 a year.',
      'Mentor five junior engineers.',
    ],
  },
  {
    title: 'Software Engineer I',
    dates: 'Aug 2024 to Sep 2025',
    points: [
      'Split old monoliths into more than 10 FastAPI microservices on Kubernetes, used across 8 global sites.',
      'Built, as the only engineer, a tool that labels test failures by likely cause with 78% accuracy.',
      'Deployed a computer vision system in several factories that spots loose connectors, replacing checks by eye.',
    ],
  },
  {
    title: 'Software Engineering Intern',
    dates: 'Jan to Jun 2024',
    points: ['Rebuilt an old Python 2 workflow as microservices and cut its deployment from 6 hours to 4 minutes.'],
  },
]

// Outcome of 100 tasks with every fault type mixed in, from docs/results/report.md
// in the mcp-fault-injection-harness repo. Rows sum to 100.
export const FAULT_RUN = [
  { agent: 'No retries', correct: 53, wrong: 11, failed: 36 },
  { agent: 'Simple retries', correct: 69, wrong: 31, failed: 0 },
  { agent: 'Resilient client', correct: 99, wrong: 0, failed: 1 },
]

type Item = {
  id: string
  name: string
  meta: string
  line: string
  image?: { src: string; w: number; h: number; alt: string }
  links: { label: string; href: string }[]
}

export const PROJECTS: Item[] = [
  {
    id: 'sdc',
    name: 'SystemDesignCode',
    meta: 'Python, TypeScript, Go, Docker',
    line: 'A practice platform for software design interviews. You write code in the browser, it runs in a sandbox, and the test results appear live.',
    image: { src: '/assets/projects/systemdesigncode-tests.webp', w: 758, h: 474, alt: 'SystemDesignCode editor with Python code and three passing tests' },
    links: [{ label: 'Code', href: 'https://github.com/GauthamPrabhuM/SystemDesignCode' }],
  },
  {
    id: 'faults',
    name: 'MCP Fault-Injection Harness',
    meta: 'Python',
    line: 'Breaks an AI agent’s tools on purpose and measures how well it recovers. The chart shows how many of 100 tasks each client got right.',
    links: [{ label: 'Code', href: 'https://github.com/GauthamPrabhuM/mcp-fault-injection-harness' }],
  },
  {
    id: 'proctor',
    name: 'proctor',
    meta: 'Python',
    line: 'Finds wasted spend in AI coding sessions and puts a price on it. The screenshot uses sample data.',
    image: { src: '/assets/projects/proctor.webp', w: 1400, h: 951, alt: 'proctor report on sample data showing flagged waste, cache hit rate and daily cost' },
    links: [{ label: 'Code', href: 'https://github.com/GauthamPrabhuM/proctor' }],
  },
  {
    id: 'vikas',
    name: 'VIKAS',
    meta: 'Python, Smart India Hackathon 2022',
    line: 'Turns social media posts into a live picture of a disaster. I led the team of six to the national final.',
    image: { src: '/assets/projects/vikas.webp', w: 1400, h: 961, alt: 'VIKAS dashboard design showing flood reports, severity and a map' },
    links: [
      { label: 'Code', href: 'https://github.com/GauthamPrabhuM/Vikas-SIH2022' },
      { label: 'Paper', href: 'https://doi.org/10.1007/978-981-99-2264-2_22' },
    ],
  },
]

export const LABS = [
  { logo: '/assets/logos/sjsu.png', name: 'San José State University', role: 'Research Collaborator, MiCoSyS Lab', dates: '2026 to now', topic: 'Language models on graphs that change over time, with Dr. Saptarshi Sengupta.' },
  { logo: '/assets/logos/iitkgp.png', name: 'IIT Kharagpur', role: 'Research Intern, Medical Informatics Lab', dates: '2023', topic: 'Eye disease detection from retinal scans, with Dr. Subhamoy Mandal.' },
  { logo: '/assets/logos/mit.png', name: 'Manipal Institute of Technology', role: 'Undergraduate Researcher', dates: '2022 to 2023', topic: 'Quantum machine learning, medical imaging and misinformation detection.' },
]

export const PAPERS: Item[] = [
  {
    id: 'snap',
    name: 'On Link Prediction Using Node-Pair LLM Semantics and Structure in Temporal Text-Attributed Graphs',
    meta: 'Stanford SNAP Data-Centric AI Workshop, 2026',
    line: 'First-author poster.',
    image: { src: '/assets/logos/stanford.png', w: 360, h: 360, alt: 'Stanford University logo' },
    links: [{ label: 'Workshop', href: 'https://snap.stanford.edu/graphlearning-workshop-2026/' }],
  },
  {
    id: 'qucardio',
    name: 'QuCardio: Application of Quantum Machine Learning for Detection of Cardiovascular Diseases',
    meta: 'IEEE Access, 2023',
    line: 'Classifies ECG images with 97.31% accuracy.',
    image: { src: '/assets/projects/qucardio-qnn.webp', w: 720, h: 350, alt: 'Architecture of the QuCardio quantum neural network' },
    links: [
      { label: 'Paper', href: 'https://doi.org/10.1109/ACCESS.2023.3338145' },
      { label: 'Code', href: 'https://github.com/GauthamPrabhuM/Quantum-Ecosystem-for-Medical-Imaging' },
    ],
  },
  {
    id: 'vaccine',
    name: 'Addressing Vaccine Misinformation on Social Media by Leveraging Transformers and User Association Dynamics',
    meta: 'Procedia Computer Science, 2024',
    line: 'Detects vaccine misinformation in posts and maps how Reddit users in vaccine threads connect.',
    image: { src: '/assets/projects/vaccine.webp', w: 720, h: 450, alt: 'Graph of connected Reddit users from the vaccine misinformation paper' },
    links: [{ label: 'Paper', href: 'https://doi.org/10.1016/j.procs.2024.04.171' }],
  },
]

export const SCHOOLS = [
  { logo: '/assets/logos/mit.png', name: 'Manipal Institute of Technology', role: 'B.Tech in Computer Science and Engineering', dates: '2020 to 2024', topic: 'CGPA 8.91/10, minor in Big Data Analytics.' },
  { logo: '/assets/logos/iisc.png', name: 'IISc Bengaluru', role: 'Summer School on Dynamic Resource Allocation', dates: '2023' },
  { logo: '/assets/logos/iitgoa.png', name: 'IIT Goa', role: 'ACM Winter School on Optimization for ML and OR', dates: '2022' },
]

export const WINS = [
  { year: '2026', text: 'Winner, security capture-the-flag at Cisco' },
  { year: '2022', text: 'Top 16 of 1,626 teams, Global Quantum Science and Technology Hackathon' },
  { year: '2022', text: 'Grand finalist and team lead, Smart India Hackathon' },
  { year: '2022', text: 'Co-founded a student radio telescope team, $13,000 grant' },
  { year: '2018', text: 'National Talent Search Examination state scholar, rank 21 of more than 151,000' },
]

export const SKILLS = [
  ['Languages', 'Python, C++, SQL, Bash'],
  ['Backend and cloud', 'FastAPI, PostgreSQL, Docker, Kubernetes, AWS, Google Cloud, Jenkins, GitHub Actions'],
  ['Machine learning', 'PyTorch, PyTorch Geometric, Hugging Face'],
  ['AI agents', 'LangChain, LangGraph, LangSmith, MCP, Ragas, Pinecone'],
]

// Two rows. Photos in a row share one height, so each width follows its own shape.
export const HOBBIES = [
  [
    { id: 'milky-way', w: 1000, h: 725, caption: 'The Milky Way from Manipal’s college grounds, with 4 hours of exposure and image processing', alt: 'Milky Way above dark trees and an apartment building' },
    { id: 'orion', w: 951, h: 951, caption: 'The Orion Nebula, captured through the Dobsonian', alt: 'The Orion Nebula in blue and purple, surrounded by stars' },
    { id: 'astronomy-club', w: 787, h: 912, caption: 'The Dobsonian, with the astronomy club', alt: 'Five students standing behind a large Dobsonian telescope at night' },
  ],
  [
    { id: 'diving', w: 1000, h: 790, caption: 'Scuba diving', alt: 'Gautham underwater in scuba gear above a rocky seabed' },
    { id: 'trek', w: 672, h: 896, caption: 'Best seat on the trek', alt: 'Gautham on a wooden bench with forested hills behind' },
    { id: 'muffin', w: 873, h: 1000, caption: 'Muffin, whom I met on a trek', alt: 'Gautham with Muffin, a golden retriever' },
    { id: 'minzub', w: 845, h: 998, caption: 'My kitten, Minzub', alt: 'Minzub, a black and white kitten, looking out of a window' },
  ],
]
