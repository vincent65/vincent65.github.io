// Single source of truth for everything personal on the site.
// The bio itself lives in src/pages/index.astro.

export const site = {
  name: 'Vincent Yip',
  // Shown in <title> on the home page and in search results.
  title: 'Vincent Yip',
  // Meta description: ~150 characters, written for a human skimming Google results.
  description:
    'Vincent Yip is a computer science student at Stanford working on machine learning systems: GPU kernels, LLM inference, and tools for AI agents.',
  email: 'yipvincent52@gmail.com',
};

// Shown under the bio on the home page and in the footer.
export const links = [
  { label: 'GitHub', href: 'https://github.com/vincent65' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/yipvincent52/' },
  { label: 'Email', href: 'mailto:yipvincent52@gmail.com' },
  // { label: 'Twitter/X', href: 'https://x.com/your-handle' },
  // { label: 'Google Scholar', href: 'https://scholar.google.com/citations?user=...' },
];

export type Project = {
  name: string;
  /** One-line description shown under the name. */
  subtitle: string;
  /** Optional short bullets: venues, results, collaborators. */
  bullets?: string[];
  /** The whole card links here. */
  href: string;
  /** Optional square thumbnail, e.g. `import nccl from '../assets/projects/nccl.png'`. */
  image?: ImageMetadata;
};

export const projects: Project[] = [
  {
    name: 'MoE Forward Pass in CUDA',
    subtitle: 'A from-scratch mixture-of-experts layer on a single GPU',
    bullets: ['Fused gating, sorted-coalesced token dispatch, and batched expert GEMMs'],
    href: 'https://github.com/vincent65/CME-213-Milestone-3',
  },
  {
    name: 'PRLeeMPT',
    subtitle: 'Offline reinforcement learning for request preemption in LLM serving',
    bullets: ['Learns which request to evict when the KV-cache fills up, using CQL and IQL'],
    href: 'https://github.com/vincent65/PRLeeMPT',
  },
  {
    name: 'Learning to Flow by Flowing to Learn',
    subtitle: 'Function-aware flow fields in CLIP embedding space',
    bullets: ['With Kyle Roh'],
    href: 'https://github.com/vincent65/learning-to-flow',
  },
  {
    name: 'Confusion-Set Retrieval for Brain-to-Text',
    subtitle: 'LLM-constrained decoding for speech brain-computer interfaces',
    href: 'https://github.com/vincent65/BCI-RAG',
  },
  {
    name: 'IK Config Editor',
    subtitle: 'A visual tool for retargeting human motion onto humanoid robots',
    href: 'https://github.com/vincent65/ik_config_editor',
  },
];

// Reading page. Edit freely: anything in an empty list is hidden.
export type Book = {
  title: string;
  author: string;
  href?: string;
  note?: string;
};

export const reading = {
  updated: 'December 2026',

  // What you're into right now: topics, courses, papers, rabbit holes.
  into: [
    {
      title: 'GPU kernel programming',
      note: 'Memory coalescing, tiling, and why my first MoE dispatch kernel was slow.',
    },
    {
      title: 'LLM serving systems',
      note: 'KV-cache management, scheduling, and preemption in engines like vLLM and SGLang.',
    },
    {
      title: 'Offline reinforcement learning',
      note: 'CQL and IQL, and when learned policies beat simple heuristics.',
    },
  ] as { title: string; note?: string; href?: string }[],

  current: [
    {
      title: 'The Physics of LLM Inference',
      author: 'Elliot Arledge',
      note: 'Working through it chapter by chapter with the companion code.',
    },
  ] as Book[],

  // Books you've finished. Newest first.
  finished: [
    // { title: 'Programming Massively Parallel Processors', author: 'Hwu, Kirk, El Hajj', note: '...' },
  ] as Book[],
};
