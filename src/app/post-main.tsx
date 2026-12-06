import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import PostPage from './Post';
import { posts } from './posts';
import './app.css';

const root = document.getElementById('root')!;
const slug = root.dataset.slug ?? '';
const post = posts.find((p) => p.slug === slug);
if (post) document.title = `${post.title} — Zach Bernard`;

createRoot(root).render(
  <StrictMode>
    <PostPage slug={slug} />
  </StrictMode>,
);
