// Writing: each post is a markdown file in this folder plus an entry here,
// and an HTML entry at writing/<slug>/index.html (see vite.config.js).
import buildingScout from './building-scout.md?raw';

export type Post = {
  slug: string;
  title: string;
  date: string; // ISO yyyy-mm-dd
  summary: string;
  body: string; // markdown
};

export const posts: Post[] = [
  {
    slug: 'building-scout',
    title: 'Building Scout: what a nightly job-search pipeline taught me about LLM costs and silent failures',
    date: '2026-12-06',
    summary: 'A two-tier pipeline that reads ~260,000 open listings so I don’t have to — and the four lessons that mattered more than the model call.',
    body: buildingScout,
  },
];

export const formatDate = (iso: string) =>
  new Date(`${iso}T12:00:00`).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });

export const readingMinutes = (md: string) => Math.max(1, Math.round(md.split(/\s+/).length / 230));
