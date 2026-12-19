// Single source of truth for everything personal on the site.
// Edit this file to update your bio, links, experience, projects, and interests.

export const site = {
  name: 'Vincent Yip',
  // Shown in <title> on the home page and in search results. Keep it short and specific.
  title: 'Vincent Yip - ML systems, Stanford CS',
  // Meta description: ~150 characters, written for a human skimming Google results.
  description:
    'Vincent Yip is a computer science student at Stanford working on machine learning systems: GPU kernels, LLM inference, and tools for AI agents.',
  tagline: 'CS @ Stanford. I work on machine learning systems.',
  location: 'Stanford, CA',
  email: 'yipvincent52@gmail.com',
};

export const socials = [
  { label: 'GitHub', href: 'https://github.com/vincent65', icon: 'github' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/yipvincent52/', icon: 'linkedin' },
  { label: 'Email', href: 'mailto:yipvincent52@gmail.com', icon: 'mail' },
  // { label: 'X', href: 'https://x.com/your-handle', icon: 'x' },
  // { label: 'Google Scholar', href: 'https://scholar.google.com/...', icon: 'scholar' },
] as const;

export const interests = [
  'ML systems',
  'LLM inference',
  'GPU kernels',
  'Reinforcement learning',
  'Brain-computer interfaces',
  'Robotics',
  'AI agents',
  'Markets',
  'Tennis',
  'Poker',
];

export type Experience = {
  org: string;
  role: string;
  period: string;
  summary: string;
  href?: string;
};

// TODO: add your recent roles from LinkedIn (the draft only has what was in the 2024 portfolio repo).
export const experience: Experience[] = [
  {
    org: 'Stanford University',
    role: 'B.S. Computer Science',
    period: '2024 - present',
    summary:
      'Coursework in machine learning, NLP, deep RL, and parallel computing (CS 229, CS 224N, CS 224R, CME 213, CS 146S).',
    href: 'https://cs.stanford.edu',
  },
  {
    org: 'Tarsadia Capital',
    role: 'Software Engineering Intern',
    period: 'Summers 2022, 2023',
    summary:
      'Built an AI financial-statement reader that cut review time by 40% and automated month-end reconciliation, using live Bloomberg data.',
  },
  {
    org: 'Stony Brook University',
    role: 'Research Intern, Prof. Shuai Mu',
    period: 'Summer 2022',
    summary:
      'Integrated eRPC into DepFast, a C++ framework for distributed systems, reducing request latency by 43% on a 10-node benchmark.',
  },
];

export type Project = {
  name: string;
  blurb: string;
  tags: string[];
  href: string;
  note?: string;
};

export const projects: Project[] = [
  {
    name: 'Blueprint',
    blurb:
      'A local planning whiteboard for Claude Code. Sketch a plan, let Claude propose shapes, then turn it into a spec and parallel agent runs, one git worktree per task.',
    tags: ['TypeScript', 'Agents'],
    href: 'https://github.com/vincent65/cursor-whiteboard',
    note: 'CS 146S',
  },
  {
    name: 'MoE forward pass in CUDA',
    blurb:
      'From-scratch mixture-of-experts forward pass: fused router and top-k, sorted-coalesced dispatch, batched expert GEMMs, and combine, benchmarked against a CPU reference.',
    tags: ['CUDA', 'C++'],
    href: 'https://github.com/vincent65/CME-213-Milestone-3',
    note: 'CME 213',
  },
  {
    name: 'PRLeeMPT',
    blurb:
      'Offline RL (CQL, IQL) for choosing which request to preempt when an LLM serving engine runs out of KV-cache, compared against scheduler heuristics.',
    tags: ['RL', 'LLM serving'],
    href: 'https://github.com/vincent65/PRLeeMPT',
    note: 'CS 224R',
  },
  {
    name: 'Learning to Flow by Flowing to Learn',
    blurb:
      'Function-conditioned vector fields in CLIP space that organize embeddings by attribute, for controllable image editing. With Kyle Roh.',
    tags: ['Generative models', 'PyTorch'],
    href: 'https://github.com/vincent65/learning-to-flow',
    note: 'CS 229',
  },
  {
    name: 'Confusion-set retrieval for brain-to-text',
    blurb:
      'Confusion-aware reranking and retrieval on top of a speech-BCI decoding pipeline, constraining an LLM to fix likely phoneme confusions.',
    tags: ['BCI', 'NLP'],
    href: 'https://github.com/vincent65/BCI-RAG',
  },
  {
    name: 'IK Config Editor',
    blurb:
      'Interactive 3D tool for mapping body correspondences between human and robot skeletons, exporting IK configs for GMR motion retargeting.',
    tags: ['Robotics', 'Python'],
    href: 'https://github.com/vincent65/ik_config_editor',
  },
];
