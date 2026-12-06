import { about, education, experience, profile, projects, writing } from './content';

const nav = [
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#writing', label: 'Writing' },
  { href: '#contact', label: 'Contact' },
];

export default function App() {
  return (
    <>
      <header className="topbar">
        <div className="wrap topbar-inner">
          <a href="#top" className="brand">ZB</a>
          <nav aria-label="Sections">
            {nav.map((n) => (
              <a key={n.href} href={n.href}>{n.label}</a>
            ))}
          </nav>
        </div>
      </header>

      <main id="top" className="wrap">
        <section className="hero">
          <img className="avatar" src={profile.photo} alt={`Photo of ${profile.name}`} width={112} height={112} />
          <div>
            <h1>{profile.name}</h1>
            <p className="headline">{profile.headline}</p>
            <p className="stack">{profile.stack.join(' · ')}</p>
            <div className="cta">
              <a className="btn primary" href={profile.links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
              <a className="btn" href={profile.links.github} target="_blank" rel="noreferrer">GitHub</a>
              <a className="btn" href={`mailto:${profile.email}`}>Email</a>
            </div>
          </div>
        </section>

        <section id="about">
          <h2>About</h2>
          {about.map((p) => <p key={p}>{p}</p>)}
        </section>

        <section id="experience">
          <h2>Experience</h2>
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
                      {pt.link && (
                        <> <a href={pt.link.href} target="_blank" rel="noreferrer">{pt.link.label} ↗</a></>
                      )}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
          <p className="edu">
            <strong>{education.degree}</strong>, {education.school} · {education.year}
          </p>
        </section>

        <section id="projects">
          <h2>Projects</h2>
          <div className="cards">
            {projects.map((p) => (
              <article key={p.name} className="card">
                <h3>{p.href ? <a href={p.href}>{p.name}</a> : p.name}</h3>
                <p>{p.blurb}</p>
                <ul className="tags" aria-label="Technologies">
                  {p.tags.map((t) => <li key={t}>{t}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section id="writing">
          <h2>Writing</h2>
          <ul className="writing">
            {writing.map((w) => (
              <li key={w.href}><a href={w.href}>{w.title}</a></li>
            ))}
          </ul>
        </section>

        <section id="contact">
          <h2>Contact</h2>
          <p>
            The best way to reach me is <a href={`mailto:${profile.email}`}>{profile.email}</a> or{' '}
            <a href={profile.links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>.
          </p>
        </section>
      </main>

      <footer className="wrap footer">© {new Date().getFullYear()} {profile.name}</footer>
    </>
  );
}
