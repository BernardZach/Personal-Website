import { marked } from 'marked';
import Starfield from './Starfield';
import { profile } from './content';
import { formatDate, posts, readingMinutes } from './posts';

export default function PostPage({ slug }: { slug: string }) {
  const post = posts.find((p) => p.slug === slug);
  if (!post) return <p className="wrap">Not found.</p>;
  // Markdown is our own, checked into the repo -- not user input.
  const html = marked.parse(post.body, { async: false }) as string;

  return (
    <>
      <Starfield />
      <header className="topbar">
        <div className="wrap topbar-inner topbar-post">
          <a href="/" className="back">← {profile.name}</a>
          <nav aria-label="Sections">
            <a href="/#writing">Writing</a>
            <a href="/#contact">Contact</a>
          </nav>
        </div>
      </header>
      <main className="wrap post">
        <p className="kicker">Writing · {formatDate(post.date)} · {readingMinutes(post.body)} min read</p>
        <h1 className="post-title">{post.title}</h1>
        <article className="prose" dangerouslySetInnerHTML={{ __html: html }} />
        <p className="post-end">
          Thanks for reading. Questions or comments: <a href={`mailto:${profile.email}`}>{profile.email}</a> or{' '}
          <a href={profile.links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>.
        </p>
      </main>
      <footer className="wrap footer">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <a href="/">Home</a>
      </footer>
    </>
  );
}
