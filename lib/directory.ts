/**
 * Shared directory data for the Futurepedia-pattern pages.
 * Every slug here is resolved against the catalogue at render time —
 * a renamed brand is skipped silently, never guessed.
 */

/** Most requested plans — the same 6 the store already sells most. */
export const POPULAR_PLAN_SLUGS = [
  'claude-pro-full-private-1-month',
  'chatgpt-plus-vip-1-month',
  'gemini-ai-plus-6-months',
  'capcut-pro-personal-30-days',
  'netflix-premium-4k-slot-1-month',
  'google-veo-3-ultra-45000-credits-1-month',
];

export const POPULAR_COMPARISON_SLUGS = [
  'chatgpt-plus-vs-claude-pro-vs-gemini-ai-plus',
  'adobe-creative-cloud-vs-canva-pro-vs-figma-pro',
  'expressvpn-vs-nordvpn-vs-surfshark-vs-proton-vs-purevpn',
];

/** Trending: the most searched brands in the store's own featured list. */
export const TRENDING_BRAND_SLUGS = ['chatgpt', 'claude', 'gemini', 'canva', 'capcut', 'netflix'];

/**
 * New in: brands behind the highest product IDs (#273–#280), i.e. the
 * most recently added listings in the catalogue. No invented "new" dates.
 */
export const NEW_BRAND_SLUGS = ['lovable', 'seedance', 'meta', 'grok', 'dreamina-ai', 'amazon'];

/** Learn topics. No course pages exist yet — every topic ends on WhatsApp for a price. */
export const LEARN_TOPICS: { topic: string; blurb: string }[] = [
  { topic: 'AI', blurb: 'How to use AI tools at work, step by step, with real examples.' },
  { topic: 'Machine Learning', blurb: 'The basics of how machine learning models learn from data.' },
  { topic: 'Python', blurb: 'Python from zero: the language behind most AI tools and scripts.' },
  { topic: 'Chatbot Development', blurb: 'Build a chatbot that answers questions for your business.' },
  { topic: 'Web Development', blurb: 'Build fast websites and landing pages that work on any phone.' },
  { topic: 'SEO', blurb: 'How Google finds your pages, and how to rank for real searches.' },
  { topic: 'Digital Marketing', blurb: 'Reach customers in Pakistan with ads, content and WhatsApp.' },
  { topic: 'SQL', blurb: 'Ask questions of your own data with simple SQL queries.' },
  { topic: 'Data Science', blurb: 'Turn raw numbers into charts and decisions you can act on.' },
  { topic: 'Data Analysis', blurb: 'Clean, read and explain data for reports and clients.' },
];

/** Workflows built only from tools the store actually sells. */
export const WORKFLOWS: {
  title: string;
  role: 'Creator' | 'Freelancer' | 'Student';
  blurb: string;
  steps: { tool: string; what: string }[];
}[] = [
  {
    title: 'Make a faceless YouTube video',
    role: 'Creator',
    blurb: 'Script it, generate the clips, add a voice, then edit — no camera needed.',
    steps: [
      { tool: 'chatgpt', what: 'Write the script and video ideas' },
      { tool: 'kling-ai', what: 'Generate the video clips' },
      { tool: 'elevenlabs', what: 'Add a natural voiceover' },
      { tool: 'capcut', what: 'Edit, caption and export' },
    ],
  },
  {
    title: 'Run a freelance design business',
    role: 'Freelancer',
    blurb: 'Take a client brief in the morning and deliver finished posts by evening.',
    steps: [
      { tool: 'chatgpt', what: 'Draft client replies and post captions' },
      { tool: 'canva', what: 'Design the posts and brand kit' },
      { tool: 'notion', what: 'Track clients, deadlines and invoices' },
      { tool: 'expressvpn', what: 'Work safely on public Wi-Fi' },
    ],
  },
  {
    title: 'Study smarter, not longer',
    role: 'Student',
    blurb: 'Understand a hard topic, practise daily, and keep notes in one place.',
    steps: [
      { tool: 'chatgpt', what: 'Explain any topic in simple words' },
      { tool: 'duolingo', what: 'Practise a language every day' },
      { tool: 'notion', what: 'Keep notes and a revision plan' },
      { tool: 'coursera', what: 'Finish a course with a certificate' },
    ],
  },
];
