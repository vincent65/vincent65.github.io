// Single source of truth for everything personal on the site.
// The bio itself lives in src/pages/index.astro.

export const site = {
  name: 'Vincent Yip',
  // Shown in <title> on the home page and in search results.
  title: 'Vincent Yip | Stanford',
  // Meta description: ~150 characters, written for a human skimming Google results.
  description:
    'Vincent Yip studies computer science at Stanford. Interested in machine learning systems, recursive self-improvement, automated kernel generation, and RL.',
  email: 'vyip23@stanford.edu',
};

// Shown under the bio on the home page and in the footer.
export const links = [
  { label: 'GitHub', href: 'https://github.com/vincent65' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/yipvincent52/' },
  { label: 'Email', href: `mailto:${site.email}` },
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
    name: 'Latent Encoding of Epistasis in Protein Language Models',
    subtitle: 'Separating epistasis from additive mutation effects to design combinatorial protein variants',
    bullets: ['ICML 2026 GenBio Workshop (Poster)', 'With Kyle Roh and Sunghoon Rho'],
    href: 'https://openreview.net/forum?id=Dc3xP3f3Fb',
  },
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

// Reading page.
export type Resource = {
  title: string;
  /** Who wrote it, shown in gray after the title. */
  by?: string;
  href?: string;
  /** Optional one-line description. */
  note?: string;
};

export const reading = {
  // Shown first: writing you've read through and recommend.
  favorites: [
    {
      title: "Aleksa Gordić's blog",
      href: 'https://www.aleksagordic.com/blog',
      note: 'Deep dives into LLM inference engines and GPU internals.',
    },
    {
      title: 'How to Scale Your Model',
      by: 'Google DeepMind',
      href: 'https://jax-ml.github.io/scaling-book/',
      note: 'How LLMs are parallelized and scaled across TPUs and GPUs.',
    },
    {
      title: 'LMSYS blog',
      href: 'https://www.lmsys.org/blog',
      note: 'LLM serving, SGLang, and open model evaluation.',
    },
    {
      title: 'Modal blog',
      href: 'https://modal.com/blog',
      note: 'GPUs, inference, and the infrastructure behind them.',
    },
  ] as Resource[],

  current: [
    {
      title: 'CS 336: Language Modeling from Scratch',
      by: 'Stanford',
      href: 'https://cs336.stanford.edu/',
    },
    {
      title: 'Programming Pearls',
      by: 'Jon Bentley',
    },
  ] as Resource[],
};
