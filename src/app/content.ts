// All site copy lives here so updates don't require touching layout code.
// Keep this in sync with LinkedIn and the resume.

import photo from '../../static/wedding-pic.jpg';

export const profile = {
  name: 'Zach Bernard',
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
    dates: 'Nov 2025 – Present',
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
      { text: 'Sole developer on 8+ client websites for a Lexington marketing agency, owning each project from client spec to delivery.' },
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

export type Project = { name: string; blurb: string; tags: string[]; href?: string };

export const projects: Project[] = [
  {
    name: 'Scout',
    blurb: 'A self-hosted data pipeline that pulls thousands of listings nightly from four public APIs, filters them with rules, and ranks what’s left with Claude — with per-run cost tracking and an audit trail for every decision.',
    tags: ['FastAPI', 'React', 'TypeScript', 'Claude API', 'SQLite', 'Docker'],
  },
  {
    name: 'Self-hosted infrastructure',
    blurb: 'A Proxmox home server running a dozen containerized services, with a Prometheus, Grafana, and Alertmanager monitoring stack and secure remote access over Tailscale.',
    tags: ['Proxmox', 'Docker Compose', 'Prometheus', 'Grafana'],
  },
  {
    name: 'Temi robot revival',
    blurb: 'Turned an idle office robot into a demo of hospital rounds: Android navigation app, live video to a lobby display, and real-time fall detection with pose estimation and YOLO.',
    tags: ['Android', 'Computer vision', 'YOLO', 'OpenCV'],
  },
  {
    name: 'Client websites',
    blurb: 'Eight-plus production sites for small businesses — built, launched, and handed off solo.',
    tags: ['React', 'TypeScript', 'Tailwind', 'Vercel'],
  },
];

export const writing = [
  { title: 'McMaster-Carr: A Masterclass in Web Performance', href: '/blog-post1' },
];

export const education = {
  school: 'University of Kentucky',
  degree: 'B.S. Computer Science',
  year: '2024',
};
