import { useEffect } from 'react';
import {
  about, education, experience, featured, offTheClock, profile, projects, writing, type Project,
} from './content';

const nav = [
  { href: '#about', label: 'About' },
  { href: '#work', label: 'Work' },
  { href: '#projects', label: 'Projects' },
  { href: '#contact', label: 'Contact' },
];

// ↑↑↓↓←→←→BA leads somewhere weirder.
const KONAMI = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
const SECRET_URL = 'https://archypelago.zachbernard.com/';

function useKonami(onUnlock: () => void) {
  useEffect(() => {
    let i = 0;
    const onKey = (e: KeyboardEvent) => {
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      i = key === KONAMI[i] ? i + 1 : key === KONAMI[0] ? 1 : 0;
      if (i === KONAMI.length) { i = 0; onUnlock(); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onUnlock]);
}

function SectionTitle({ n, children }: { n: string; children: string }) {
  return (
    <h2 className="section-title"><span className="num">{n}</span>{children}</h2>
  );
}

function Tags({ tags }: { tags: string[] }) {
  return (
    <ul className="tags" aria-label="Technologies">
      {tags.map((t) => <li key={t}>{t}</li>)}
    </ul>
  );
}

function Featured({ p }: { p: Project }) {
  return (
    <article className="featured">
      <p className="kicker">{p.kicker}</p>
      <h3>
        {p.href ? <a href={p.href} target="_blank" rel="noreferrer">{p.name} ↗</a> : p.name}
      </h3>
      {p.blurb.map((b) => <p key={b}>{b}</p>)}
      {p.highlights && (
        <ul className="highlights">
          {p.highlights.map((h) => <li key={h}>{h}</li>)}
        </ul>
      )}
      <Tags tags={p.tags} />
    </article>
  );
}

const goSecret = () => { window.location.href = SECRET_URL; };

export default function App() {
  useKonami(goSecret);

  return (
    <>
      <header className="topbar">
        <div className="wrap topbar-inner">
          <a href="#top" className="brand" aria-label="Back to top">zb<span className="cursor">_</span></a>
          <nav aria-label="Sections">
            {nav.map((n) => <a key={n.href} href={n.href}>{n.label}</a>)}
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="wrap hero-inner">
            <img className="avatar" src={profile.photo} alt={`Photo of ${profile.name}`} width={120} height={120} />
            <div>
              <p className="status"><span className="dot" aria-hidden="true" />Currently: {profile.currently}</p>
              <h1>
                Hi, I’m <span className="name">{profile.name.split(' ')[0]}</span>.
              </h1>
              <p className="headline">{profile.headline}.</p>
              <p className="stack">{profile.stack.join(' · ')}</p>
              <div className="cta">
                <a className="btn primary" href={profile.links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
                <a className="btn" href={profile.links.github} target="_blank" rel="noreferrer">GitHub</a>
                <a className="btn" href={`mailto:${profile.email}`}>Email</a>
              </div>
            </div>
          </div>
        </section>

        <div className="wrap">
          <section id="about">
            <SectionTitle n="01">About</SectionTitle>
            {about.map((p) => <p key={p}>{p}</p>)}
          </section>

          <section id="work">
            <SectionTitle n="02">Work</SectionTitle>
            <ol className="jobs">
              {experience.map((job) => (
                <li key={job.org} className="job">
                  <div className="job-head">
                    <h3>{job.title} <span className="org">· {job.org}</span></h3>
                    <span className="dates">{job.dates}</span>
                  </div>
                  <ul>
                    {job.points.map((pt) => (
                      <li key={pt.text}>
                        {pt.text}
                        {pt.link && <> <a href={pt.link.href} target="_blank" rel="noreferrer">{pt.link.label} ↗</a></>}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
            <p className="edu"><strong>{education.degree}</strong>, {education.school} · {education.year}</p>
          </section>

          <section id="projects">
            <SectionTitle n="03">Projects</SectionTitle>
            <div className="featured-list">
              {featured.map((p) => <Featured key={p.name} p={p} />)}
            </div>
            <div className="cards">
              {projects.map((p) => (
                <article key={p.name} className="card">
                  <p className="kicker">{p.kicker}</p>
                  <h3>{p.name}</h3>
                  {p.blurb.map((b) => <p key={b}>{b}</p>)}
                  <Tags tags={p.tags} />
                </article>
              ))}
            </div>
          </section>

          <section id="off-the-clock">
            <SectionTitle n="04">Off the clock</SectionTitle>
            <ul className="facts">
              {offTheClock.map((f) => <li key={f}>{f}</li>)}
            </ul>
          </section>

          <section id="writing">
            <SectionTitle n="05">Writing</SectionTitle>
            <ul className="writing">
              {writing.map((w) => <li key={w.href}><a href={w.href}>{w.title}</a></li>)}
            </ul>
          </section>

          <section id="contact">
            <SectionTitle n="06">Contact</SectionTitle>
            <p className="contact-line">
              Say hi at <a href={`mailto:${profile.email}`}>{profile.email}</a> or on{' '}
              <a href={profile.links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>.
            </p>
          </section>
        </div>
      </main>

      <footer className="wrap footer">
        <span>© {new Date().getFullYear()} {profile.name} · Built with React + TypeScript</span>
        <span className="egg" title="There’s a weirder version of this site.">↑↑↓↓←→←→BA</span>
      </footer>
    </>
  );
}
