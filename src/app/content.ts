// All site copy lives here so updates don't require touching layout code.
// Keep this in sync with LinkedIn and the resume.

import photo from '../../static/profile-480.jpg';

export const profile = {
  name: 'Zach Bernard',
  currently: 'Leading AI agent work at CSI',
  headline: 'Software engineer building AI agents in production',
  stack: ['Python', 'TypeScript', 'React'],
  photo,
  email: 'bernardzach00@gmail.com',
  links: {
    linkedin: 'https://www.linkedin.com/in/zachbcs/',
    github: 'https://github.com/BernardZach',
  },
};

export const about = [
  "I build software that people actually use — lately, AI agents.",
  "At CSI I lead our internal AI agent work for customer support, and I maintain internal C#/SQL systems that ship through gated release pipelines. Outside of work I build full-stack apps end to end, from data pipelines to the React front ends people click on.",
  "I'm most interested in where LLMs meet real products: making agents measurable, dependable, and cheap enough to run at scale.",
];

export type Job = {
  title: string;
  org: string;
  dates: string;
  points: { text: string; link?: { label: string; href: string } }[];
};

export const experience: Job[] = [
  {
    title: 'Business Solutions Developer',
    org: 'CSI',
    dates: 'Dec 2025 – Present',
    points: [
      { text: 'Lead AI agent development for customer support. Built two production agents in Microsoft Copilot Studio — one handles 1,000–2,000 support cases a day, the other serves a specialized support channel — and support several more.' },
      { text: 'Wrote JavaScript/HTML web resources in Dynamics 365 that bring the agent into support staff’s day-to-day workflow.' },
      { text: 'Maintain three internal C#/SQL web systems, shipping through Azure DevOps PR review and multi-stage release pipelines, with production error alerting and monitoring.' },
    ],
  },
  {
    title: 'Web Developer (Contract)',
    org: 'Boyle Digital',
    dates: 'Aug 2024 – Feb 2026',
    points: [
      { text: 'Built 8+ client websites for a Lexington marketing agency, as the only developer on most of them, owning each project from client spec to delivery.' },
      { text: 'React, TypeScript, and Tailwind on Vercel — including a JSON-driven job-listing system and a multi-page site with client-editable content for a regional gas-station chain.' },
    ],
  },
  {
    title: 'Software Engineer Intern',
    org: 'University of Kentucky — Center for Applied AI',
    dates: 'Nov 2024 – May 2025',
    points: [
      { text: 'Built a real-time Flask server ingesting live video and 64-channel sensor data, with dimensionality reduction and research dashboards (later moved to React/TypeScript).' },
      { text: 'Brought an idle office robot back to life: navigation app, live camera streaming, and real-time pose estimation and YOLO fall detection.' },
      {
        text: 'Co-authored the DINOv2-with-registers model addition to Hugging Face Transformers.',
        link: { label: 'Merged commit', href: 'https://github.com/huggingface/transformers/commit/6e0515e99c39444caae39472ee1b2fd76ece32f1' },
      },
    ],
  },
];

export type Project = {
  name: string;
  kicker: string;
  blurb: string[];
  highlights?: string[];
  tags: string[];
  href?: string;
};

// Featured projects get the long-form treatment.
export const featured: Project[] = [
  {
    name: 'FlyByTheBook',
    kicker: 'Cofounder · Frontend engineer · Live SaaS',
    href: 'https://www.flybythebook.com',
    blurb: [
      'It started when an aircraft owner came to us frustrated with a flight-logging tool that was no longer supported. Owners who use a plane for business have to back that use up for the IRS (Section 280F), and the records behind it are tedious to keep.',
      'FlyByTheBook tracks aircraft, passengers (business vs. personal), and every flight’s route, distance, IFR/VFR status, and Hobbs time, then turns it into the documentation an accountant needs. I own the React/TypeScript frontend end to end, built with a deliberately retro, golden-age-of-aviation look. My cofounder built the AWS serverless backend.',
    ],
    highlights: [
      'Live with paying customers',
      'Delegated access: owners invite pilots as free, logging-only accounts — the feature that drove early adoption',
      'Tiered pricing: owner subscriptions, free invited pilots, and a standalone pilot logbook',
    ],
    tags: ['React', 'TypeScript', 'Product design'],
  },
  {
    name: 'Scout',
    kicker: 'Solo project · Full stack + LLM',
    blurb: [
      'I built Scout to run my own job search like an engineering problem. Every night it pulls listings from Greenhouse, Lever, Ashby, and SmartRecruiters for a watchlist of thousands of companies, then normalizes and dedupes them.',
      'Listings go through two tiers: a free rule-based prefilter (stack, title, seniority, location), then Claude scoring of the survivors against my profile, with structured output and a written rationale for every score. Every decision is stored with its reasons, every run tracks token cost, and a hard per-run cap keeps a big backlog from becoming a big bill. Nothing auto-applies — it’s a tool for a human to review, not a bot.',
    ],
    highlights: [
      'Title gates cut a 37,000-listing backlog to the ~5,600 actually worth scoring — about $13 to score all of it',
      'Caught a silent failure: an invalid API key had been failing quietly for months, so runs now fail loudly instead of reporting success',
      'React dashboard with live run progress; Docker Compose deploy on my home server',
    ],
    tags: ['FastAPI', 'React', 'TypeScript', 'Claude API', 'SQLAlchemy', 'Docker'],
  },
];

export const projects: Project[] = [
  {
    name: 'Self-hosted infrastructure',
    kicker: 'Homelab',
    blurb: ['A Proxmox home server running a dozen containerized services — photos, media, a Minecraft server — with a Prometheus, Grafana, and Alertmanager monitoring stack and remote access over Tailscale.'],
    tags: ['Proxmox', 'Docker Compose', 'Prometheus', 'Grafana'],
  },
  {
    name: 'Temi robot revival',
    kicker: 'UK Center for Applied AI',
    blurb: ['Turned an idle office robot into a demo of hospital rounds: an Android navigation app, live video to a lobby display, and real-time fall detection with pose estimation and YOLO.'],
    tags: ['Android', 'Computer vision', 'YOLO', 'OpenCV'],
  },
  {
    name: 'Client websites',
    kicker: 'Boyle Digital',
    blurb: ['Eight-plus production sites for small businesses, most of them solo — scoped, built, launched, and handed off.'],
    tags: ['React', 'TypeScript', 'Tailwind', 'Vercel'],
  },
];

export const offTheClock = [
  'I started college as a mechanical engineering and music major on a saxophone scholarship. A required Arduino class in intro engineering is what pulled me into CS.',
  'I bartended through school and after. It’s still the best training I’ve had for running a meeting.',
  'I built a computer-vision model to identify Disney pins.',
  'My homelab is almost certainly over-engineered for one household. That’s the point.',
];

export const writing = [
  { title: 'McMaster-Carr: A Masterclass in Web Performance', href: '/blog-post1' },
];

export const education = {
  school: 'University of Kentucky',
  degree: 'B.S. Computer Science',
  year: '2024',
};
