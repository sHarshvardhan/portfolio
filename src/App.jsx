import { Fragment, useEffect, useRef, useState } from "react";
import { ME } from "./data.js";
import { pointer } from "./pointer.js";
import Liquid from "./Liquid.jsx";

/* Headline letters swell toward the pointer */
function FluidName({ name }) {
  const ref = useRef(null);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const letters = [...ref.current.querySelectorAll(".ch")];
    let raf;
    const loop = () => {
      const r = Math.max(120, innerWidth * 0.16);
      letters.forEach((el) => {
        const b = el.getBoundingClientRect();
        const d = Math.hypot(pointer.x - (b.left + b.width / 2), pointer.y - (b.top + b.height / 2));
        const k = pointer.active ? Math.max(0, 1 - d / r) : 0;
        el.style.fontVariationSettings = `"wght" ${Math.round(300 + 500 * k)}, "wdth" ${Math.round(90 + 10 * k)}`;
      });
      raf = requestAnimationFrame(loop);
    };
    loop();
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <h1 ref={ref} aria-label={name}>
      {name.split(" ").map((word, i) => (
        <Fragment key={i}>
          {i > 0 && " "}
          <span className="word" aria-hidden="true">
            {[...word].map((c, j) => <span className="ch" key={j}>{c}</span>)}
          </span>
        </Fragment>
      ))}
    </h1>
  );
}

function Projects() {
  const [open, setOpen] = useState(null);
  return (
    <section id="work" aria-labelledby="work-h">
      <h2 id="work-h">Selected projects</h2>
      {ME.projects.map((p, i) => {
        const isOpen = open === i;
        return (
          <article className="project" data-open={isOpen} key={p.name}>
            <button aria-expanded={isOpen} aria-controls={`p${i}`} onClick={() => setOpen(isOpen ? null : i)}>
              <span className="name">{p.name}</span>
              <span className="year">{p.year}</span>
            </button>
            <div className="panel" id={`p${i}`} role="region" aria-label={`${p.name} details`}>
              <div>
                <div className="inner">
                  <p>{p.text}</p>
                  <ul className="tags">{p.tags.map((t) => <li key={t}>{t}</li>)}</ul>
                  {p.url && <a href={p.url} target="_blank" rel="noopener noreferrer">{p.cta}</a>}
                </div>
              </div>
            </div>
          </article>
        );
      })}
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" aria-labelledby="exp-h">
      <h2 id="exp-h">Experience</h2>
      <div className="jobs">
        {ME.jobs.map((j) => (
          <div className="job" key={j.role + j.org}>
            <h3>{j.role}, {j.org}</h3>
            <p className="when">{j.when}</p>
            <ul>{j.points.map((p) => <li key={p}>{p}</li>)}</ul>
          </div>
        ))}
      </div>
    </section>
  );
}

function Background() {
  return (
    <section id="background" aria-labelledby="bg-h">
      <h2 id="bg-h">Skills and education</h2>
      <div className="bg">
        <div>
          <h3>Skills</h3>
          {ME.skills.map((g) => (
            <Fragment key={g.group}>
              <h4>{g.group}</h4>
              <ul className="tags">{g.items.map((i) => <li key={i}>{i}</li>)}</ul>
            </Fragment>
          ))}
        </div>
        <div>
          <h3>Education</h3>
          <dl>
            {ME.education.map((e) => (
              <div key={e.title + e.when}>
                <dt>{e.title}</dt>
                <dd>{e.where}<br />{e.when}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div>
          <h3>Certifications</h3>
          <ul className="plain">{ME.certs.map((c) => <li key={c}>{c}</li>)}</ul>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="contact" aria-labelledby="contact-h">
      <h2 id="contact-h">Let’s build something</h2>
      <a className="mail" href={`mailto:${ME.email}`}>{ME.email}</a>
      <div className="contact-links">
        {ME.contacts.map((c) => (
          <a key={c.label} href={c.href} {...(c.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
            <small>{c.label}</small>
            <span>{c.text}</span>
          </a>
        ))}
      </div>
    </section>
  );
}

export default function App() {
  return (
    <>
      <Liquid />
      <header>
        <a href="#top">{ME.name}</a>
        <nav aria-label="Sections">
          <a href="#work">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#background">Skills</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>
      <main id="top">
        <div className="hero">
          <FluidName name={ME.name} />
          <p>{ME.intro}</p>
          <p className="role">{ME.role}</p>
        </div>
        <Projects />
        <Experience />
        <Background />
        <Contact />
      </main>
      <footer>© {new Date().getFullYear()} {ME.name}</footer>
    </>
  );
}
