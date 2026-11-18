export const navLinks = [
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Work', href: '/work' },
  { label: 'Ideas', href: '/blog' },
  { label: 'Careers', href: '/careers' },
]

export const pillars = [
  { number: '01', title: 'Integrate', text: 'Bring the systems, data, and people you already rely on into one clearer picture.', accent: 'integrate' },
  { number: '02', title: 'Transform', text: 'Make the important work simpler with responsible automation built around real teams.', accent: 'transform' },
  { number: '03', title: 'Create', text: 'Shape new products and experiences that turn promising ideas into useful tools.', accent: 'create' },
]

export const products = [
  { name: 'Koben Flow', category: 'Operations', text: 'A calmer way to coordinate work that crosses teams, tools, and time zones.', tone: 'flow' },
  { name: 'Koben Guard', category: 'Governance', text: 'Practical oversight for AI workflows, from first experiment to everyday use.', tone: 'guard' },
  { name: 'Koben Atlas', category: 'Knowledge', text: 'Find the right context across a growing landscape of internal information.', tone: 'atlas' },
  { name: 'Koben Pulse', category: 'Insights', text: 'See where work is moving and where a thoughtful intervention could help.', tone: 'pulse' },
  { name: 'Koben Quill', category: 'Knowledge work', text: 'Give teams a useful first draft without losing the judgment that matters.', tone: 'quill' },
]

export const expertise = [
  'Project execution & governance',
  'Compliance & audit workflows',
  'Vertical operations platforms',
  'Applied AI for knowledge work',
]

export const processSteps = [
  { number: '01', title: 'Discovery', text: 'Listen closely. Map the work, constraints, and outcomes that matter.' },
  { number: '02', title: 'Strategy', text: 'Make a clear plan with the right people, measures, and guardrails.' },
  { number: '03', title: 'Build', text: 'Create, test, and refine with your team in the loop.' },
  { number: '04', title: 'Launch & scale', text: 'Put useful systems to work, then keep learning from them.' },
]

export const outcomes = ['Clearer workflows', 'Responsible AI', 'Human oversight', 'Useful integrations', 'Team adoption', 'Audit readiness', 'Measured outcomes', 'Room to scale']

export const partners = Array.from({ length: 10 }, (_, index) => `Partner ${String(index + 1).padStart(2, '0')}`)

export interface Testimonial {
  id: string
  brand: string
  category: string
  quote: string
  attribution: string
  role: string
  accent: string
  dotColor?: string
}

export const testimonials: Testimonial[] = [
  {
    id: 'nexus',
    brand: 'Nexus AI',
    category: 'Healthcare Intelligence',
    quote: 'Koben Labs gave our engineering teams the guardrails to deploy generative clinical workflows safely. Adoption jumped 300% in two quarters.',
    attribution: 'Dr. Elena Vance',
    role: 'Chief Technology Officer, Nexus Systems',
    accent: '#2A4FD6',
    dotColor: '#ff5f56',
  },
  {
    id: 'horizon',
    brand: 'Horizon Labs',
    category: 'Autonomous Logistics',
    quote: 'They didn’t just build models — they built the operational discipline and human oversight our dispatchers needed to trust automated routing.',
    attribution: 'Marcus Sterling',
    role: 'VP of Automation, Horizon Global',
    accent: '#0ea5e9',
    dotColor: '#ffbd2e',
  },
  {
    id: 'vanguard',
    brand: 'Vanguard Core',
    category: 'Fintech Governance',
    quote: 'The auditability and governance Koben built into our transaction intelligence platform made compliance reviews effortless.',
    attribution: 'Sarah Chen',
    role: 'Head of AI Governance, Vanguard Core',
    accent: '#8b5cf6',
    dotColor: '#27c93f',
  },
  {
    id: 'synthetix',
    brand: 'Synthetix',
    category: 'Enterprise Knowledge',
    quote: 'The clarity Koben brought to our unstructured knowledge graph transformed how our entire enterprise searches and synthesizes data.',
    attribution: 'David O’Connor',
    role: 'Director of Systems Architecture, Synthetix',
    accent: '#f59e0b',
    dotColor: '#ff5f56',
  },
  {
    id: 'kinetix',
    brand: 'Kinetix',
    category: 'Applied Robotics',
    quote: 'Working with Koben felt like gaining an elite applied AI team overnight. They delivered measurable outcomes without the usual hype.',
    attribution: 'Amara Patel',
    role: 'Chief Innovation Officer, Kinetix',
    accent: '#10b981',
    dotColor: '#0ea5e9',
  },
]
