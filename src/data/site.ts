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
