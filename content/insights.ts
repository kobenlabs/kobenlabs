export interface BlogPostSection {
  heading: string
  paragraphs: string[]
}

export interface BlogPost {
  slug: string
  title: string
  category: string
  readTime: string
  status: 'Draft'
  summary: string
  sections: BlogPostSection[]
}

export const blogPosts: BlogPost[] = [
  {
    slug: 'responsible-ai-first-steps',
    title: 'Responsible AI starts with a better question',
    category: 'AI Strategy',
    readTime: '4 min read',
    status: 'Draft',
    summary:
      'Before choosing a model or vendor, map where context gets lost, what slows teams down, and who owns the final call.',
    sections: [
      {
        heading: 'Start with the work, not the model',
        paragraphs: [
          'Most AI initiatives stall because they begin with a tool demo instead of an operational bottleneck. Before evaluating models, get close to the day-to-day workflow.',
          'Ask where context gets dropped between teams, which handoffs require manual re-entry, and where human judgment truly changes the outcome.',
        ],
      },
      {
        heading: 'Build confidence in layers',
        paragraphs: [
          'Start with one bounded workflow. Make its inputs, outputs, and review checkpoints explicit so the people using it can verify results at a glance.',
          'Once the team trusts the first layer, expand thoughtfully rather than rolling out broad automation all at once.',
        ],
      },
    ],
  },
  {
    slug: 'governance-in-the-flow',
    title: 'Governance works best in the flow of work',
    category: 'Governance',
    readTime: '5 min read',
    status: 'Draft',
    summary:
      'Oversight should not live in a separate PDF policy. Make permissions, audit trails, and escalation paths part of the interface.',
    sections: [
      {
        heading: 'Why policy binders fail in practice',
        paragraphs: [
          'Teams rarely ignore governance because they want to take shortcuts—they bypass it when controls sit outside the tools where work actually happens.',
          'Effective AI governance embeds guardrails directly into the workflow: clear source citations, confidence indicators, and one-click human review.',
        ],
      },
      {
        heading: 'Traceability without friction',
        paragraphs: [
          'When every automated step logs what data it read and who approved the output, compliance reviews stop being a scramble and become a routine check.',
        ],
      },
    ],
  },
  {
    slug: 'automation-and-adoption',
    title: 'Automation is only useful when people adopt it',
    category: 'Adoption',
    readTime: '4 min read',
    status: 'Draft',
    summary:
      'Technology only delivers value when teams trust it enough to use it daily. Here is how to design alongside the operators.',
    sections: [
      {
        heading: 'Design with the operators in the room',
        paragraphs: [
          'A workflow that looks clean on an architecture diagram often breaks on real edge cases. Involving frontline operators early surfaces the exceptions that matter.',
          'When people help shape how an automated assistant behaves, they understand its limits and know when to step in.',
        ],
      },
      {
        heading: 'Measure real usage, not pilot sign-offs',
        paragraphs: [
          'Track whether teams rely on the system in week twelve, not just week one. Sustained adoption is the clearest signal that a system is solving a real problem.',
        ],
      },
    ],
  },
  {
    slug: 'building-audit-ready-workflows',
    title: 'Designing audit-ready AI workflows from day one',
    category: 'Compliance',
    readTime: '6 min read',
    status: 'Draft',
    summary:
      'Retrofitting compliance onto production AI systems is expensive. Lightweight logging and clear boundaries from day one pay off fast.',
    sections: [
      {
        heading: 'Treat auditability as a core product feature',
        paragraphs: [
          'In regulated environments, an AI output without provenance is unusable. Every generated summary, classification, or routing decision should point back to verifiable inputs.',
          'Designing structured logs, retention rules, and role-based access from the first prototype prevents painful rewrites before launch.',
        ],
      },
      {
        heading: 'Clear boundaries between draft and decision',
        paragraphs: [
          'Separate assistive drafts from final system-of-record updates. Keeping an explicit approval gate protects data integrity while still saving hours of prep work.',
        ],
      },
    ],
  },
  {
    slug: 'taming-enterprise-knowledge',
    title: 'Why enterprise search fails — and how context fixes it',
    category: 'Knowledge',
    readTime: '5 min read',
    status: 'Draft',
    summary:
      'Keyword search returns too many stale documents. Connecting permissions, recency, and team ownership turns search into reliable context.',
    sections: [
      {
        heading: 'More documents is not more clarity',
        paragraphs: [
          'Organizations do not suffer from a shortage of documentation—they suffer from conflicting versions, missing owners, and fragmented tools.',
          'Retrieving the right answer means respecting document permissions, prioritizing canonical sources, and surfacing when a record was last verified.',
        ],
      },
      {
        heading: 'Grounded answers teams can verify',
        paragraphs: [
          'Always pair synthesized answers with direct links to the underlying source passages so readers can confirm context in seconds.',
        ],
      },
    ],
  },
  {
    slug: 'human-in-the-loop-systems',
    title: 'Keeping human judgment at the center of automation',
    category: 'Engineering',
    readTime: '5 min read',
    status: 'Draft',
    summary:
      'The goal of applied AI is not removing people from the process—it is removing repetitive friction so judgment goes further.',
    sections: [
      {
        heading: 'Automate the prep, protect the decision',
        paragraphs: [
          'High-leverage automation handles triage, formatting, and cross-system lookups so specialists can spend their attention on nuanced calls.',
          'Interfaces should make it effortless to inspect, edit, or override a model suggestion without restarting the task.',
        ],
      },
      {
        heading: 'Feedback loops that compound',
        paragraphs: [
          'Every human correction is a high-signal data point. Capturing those edits turns everyday operations into a steady engine for system quality.',
        ],
      },
    ],
  },
]

export const insights = blogPosts
