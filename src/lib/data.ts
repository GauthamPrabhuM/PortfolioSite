// All site copy lives here. Facts follow the résumé linked below.
// House rule: one visual, one line. No internal jargon.

export const PERSON = {
  name: 'Gautham Manuru Prabhu',
  email: 'gauthammprabhu2002@gmail.com',
  github: 'https://github.com/GauthamPrabhuM',
  linkedin: 'https://www.linkedin.com/in/gautham-prabhu-5b2342192/',
  research: 'https://gauthamprabhum.github.io/',
  resume: '/assets/Gautham_Manuru_Prabhu_Resume_Dec2026.pdf',
}

export const ROLES = [
  { title: 'Software Engineer II', dates: 'Oct 2025 to now', line: 'Took the test agent from prototype to production. I mentor five junior engineers.' },
  { title: 'Software Engineer I', dates: 'Aug 2024 to Sep 2025', line: 'Split old monoliths into 10+ microservices across 8 global sites. Built, on my own, a tool that labels test failures by likely cause with 78% accuracy.' },
  { title: 'Intern', dates: 'Jan to Jun 2024', line: 'Rebuilt an old workflow and cut its deployment from 6 hours to 4 minutes.' },
]

// Outcome of 100 tasks with every fault type mixed in, from docs/results/report.md
// in the mcp-fault-injection-harness repo. Rows sum to 100.
export const FAULT_RUN = [
  { agent: 'No retries', correct: 53, wrong: 11, failed: 36 },
  { agent: 'Simple retries', correct: 69, wrong: 31, failed: 0 },
  { agent: 'Resilient client', correct: 99, wrong: 0, failed: 1 },
]

export const PROJECTS = [
  {
    id: 'sdc',
    name: 'SystemDesignCode',
    line: 'A practice platform for software design interviews. Write code in the browser, run it in a sandbox, see results live.',
    image: { src: '/assets/projects/systemdesigncode.webp', w: 2000, h: 1129, alt: 'SystemDesignCode editor with a parking lot problem, Python code and three passing tests' },
    links: [{ label: 'Code', href: 'https://github.com/GauthamPrabhuM/SystemDesignCode' }],
  },
  {
    id: 'faults',
    name: 'MCP Fault-Injection Harness',
    line: 'Breaks an AI agent’s tools on purpose, then measures how well it recovers.',
    links: [{ label: 'Code', href: 'https://github.com/GauthamPrabhuM/mcp-fault-injection-harness' }],
  },
  {
    id: 'proctor',
    name: 'proctor',
    line: 'Finds wasted spend in AI coding sessions and puts a price on it. Shown here with sample data.',
    image: { src: '/assets/projects/proctor.webp', w: 1400, h: 951, alt: 'proctor report on sample data showing flagged waste, cache hit rate and daily cost' },
    links: [{ label: 'Code', href: 'https://github.com/GauthamPrabhuM/proctor' }],
  },
  {
    id: 'vikas',
    name: 'VIKAS',
    line: 'Turns social media posts into a live picture of a disaster. I led the team of six to a national hackathon final.',
    image: { src: '/assets/projects/vikas.webp', w: 1400, h: 961, alt: 'VIKAS dashboard design showing flood reports, severity and a map' },
    links: [
      { label: 'Code', href: 'https://github.com/GauthamPrabhuM/Vikas-SIH2022' },
      { label: 'Paper', href: 'https://doi.org/10.1007/978-981-99-2264-2_22' },
    ],
  },
  {
    id: 'qucardio',
    name: 'QuCardio',
    line: 'Detects heart disease from ECG images with a quantum neural network. 97.31% accurate, published in IEEE Access.',
    image: { src: '/assets/projects/qucardio.webp', w: 1400, h: 698, alt: 'Architecture of the QuCardio quantum neural network' },
    links: [
      { label: 'Code', href: 'https://github.com/GauthamPrabhuM/Quantum-Ecosystem-for-Medical-Imaging' },
      { label: 'Paper', href: 'https://doi.org/10.1109/ACCESS.2023.3338145' },
    ],
  },
]

export const LABS = [
  { logo: '/assets/logos/sjsu.png', name: 'San José State University', topic: 'Language models on graphs that change over time' },
  { logo: '/assets/logos/iitkgp.png', name: 'IIT Kharagpur', topic: 'Eye disease detection from retinal scans' },
  { logo: '/assets/logos/mit.png', name: 'Manipal Institute of Technology', topic: 'Quantum machine learning and medical imaging' },
]

export const WINS = [
  { year: '2026', text: 'First-author poster, Stanford SNAP Data-Centric AI Workshop' },
  { year: '2026', text: 'Winner, security capture-the-flag at Cisco' },
  { year: '2022', text: 'Top 16 of 1,626 teams, Global Quantum Science and Technology Hackathon' },
  { year: '2022', text: 'Grand finalist and team lead, Smart India Hackathon' },
  { year: '2022', text: 'Co-founded a student radio telescope team, $13,000 grant' },
]

export const TECH = [
  ['python', 'Python'], ['cplusplus', 'C++'], ['typescript', 'TypeScript'], ['fastapi', 'FastAPI'],
  ['nextdotjs', 'Next.js'], ['postgresql', 'PostgreSQL'], ['docker', 'Docker'],
  ['kubernetes', 'Kubernetes'], ['amazonwebservices', 'AWS'], ['googlecloud', 'Google Cloud'],
  ['jenkins', 'Jenkins'], ['githubactions', 'GitHub Actions'],
  ['pytorch', 'PyTorch'], ['langchain', 'LangChain'],
]
