import { Link } from "react-router-dom";
import { Github, Linkedin, Mail, FileText } from "lucide-react";
import ProjectMedia from "../components/ProjectMedia";
import { featured, others, skills } from "../data/projects";
import { about, experience, links } from "../data/profile";

const LINKEDIN = links.linkedin;
const GITHUB = links.github;
const EMAIL = `mailto:${links.email}`;
const RESUME_REQUEST = `mailto:${links.email}?subject=${encodeURIComponent("Resume request")}`;

// ── Project card ──────────────────────────────────
// The whole card opens the project page. Featured cards lay out side by side.
function ProjectCard({ project, wide = false }) {
  const p = project;
  // The title link stretches over the whole card (see .pcard-link::after in
  // App.css), so clicking anywhere opens the project page. The Live Demo
  // button sits above that layer so it opens the demo instead.
  return (
    <article className={`pcard ${wide ? "pcard--wide" : ""}`}>
      <ProjectMedia project={p} large={wide} />
      <div className="pcard-body">
        <div className="title-row">
          <h3>
            <Link to={`/projects/${p.id}`} className="pcard-link">{p.title}</Link>
          </h3>
          {p.status && <span className="badge">{p.status}</span>}
        </div>
        <p className="pcard-desc">{p.description}</p>
        {wide && p.highlights && (
          <ul className="pcard-highlights">
            {p.highlights.map((h) => <li key={h}>{h}</li>)}
          </ul>
        )}
        <p className="pcard-tech">{p.tech}</p>
        <div className="pcard-actions">
          <span className="pcard-cta" aria-hidden="true">View project</span>
          {p.liveDemo && (
            <a className="pcard-demo" href={p.liveDemo} target="_blank" rel="noreferrer">
              Live Demo ↗
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

// ── Home Page ─────────────────────────────────────
export default function Home() {
  return (
    <main>
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-text">
            <h1>Hi, I&apos;m Anula</h1>
            <h2>Computer Science Student | AI Engineering • LLMs • Software</h2>
            <p>
              I&apos;m a senior studying Computer Science at Arizona State University, graduating in May 2027. I build
              AI applications with LLMs, RAG, and evaluation, and I&apos;m most interested in how AI systems are
              designed, tested, and turned into real products. I like working on problems end to end, from figuring
              out what users actually need to writing the code and measuring the results.
            </p>
            <div className="hero-actions">
              <a className="btn btn--primary" href="#projects">View Projects</a>
              <a className="icon-btn" href={GITHUB} target="_blank" rel="noreferrer" aria-label="GitHub">
                <Github size={20} aria-hidden="true" />
              </a>
              <a className="icon-btn" href={LINKEDIN} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <Linkedin size={20} aria-hidden="true" />
              </a>
              <a className="icon-btn" href={EMAIL} aria-label="Email">
                <Mail size={20} aria-hidden="true" />
              </a>
            </div>
          </div>
          <img src="/anula-headshot.jpg" alt="Anula Dinesh" className="hero-photo" />
        </div>
      </section>

      <section className="section" id="about">
        <div className="container about">
          <h2 className="section-title">About Me</h2>
          <div className="about-text">
            {about.map((para) => <p key={para.slice(0, 24)}>{para}</p>)}
          </div>
        </div>
      </section>

      <section className="section" id="experience">
        <div className="container">
          <h2 className="section-title center">Experience</h2>
          <ol className="timeline">
            {experience.map((job) => (
              <li key={job.role + job.dates} className="job">
                <div className="job-head">
                  <div>
                    <h3>{job.role}</h3>
                    <p className="job-org">{job.org}</p>
                  </div>
                  <p className="job-dates">{job.dates}</p>
                </div>
                <ul className="job-points">
                  {job.points.map((pt) => <li key={pt}>{pt}</li>)}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section" id="projects">
        <div className="container">
          <h2 className="section-title center">Featured Projects</h2>
          <p className="section-sub center">
            Here are some of the projects I&apos;ve built, from AI and LLM applications
            to web apps and tools.
          </p>
          <div className="featured">
            {featured.map((p) => <ProjectCard key={p.id} project={p} wide />)}
          </div>

          <h2 className="section-title center other-title" id="other-projects">Other Projects</h2>
          <div className="pgrid pgrid--three">
            {others.map((p) => <ProjectCard key={p.id} project={p} />)}
          </div>
        </div>
      </section>

      <section className="section" id="ts">
        <div className="container">
          <h2 className="section-title center">My Skills</h2>
          <p className="section-sub center">
            My AI stack, from the languages at the base to the LLM apps on top.
          </p>
          {/* Layers are listed top to bottom; --level drives how pink each one glows */}
          <div className="stack">
            {skills.map((layer, i) => (
              <div
                key={layer.label}
                className="layer"
                style={{ "--level": skills.length - i }}
              >
                <div className="layer-label">{layer.label}</div>
                <ul className="layer-skills">
                  {layer.items.map((s) => (
                    <li key={s} className="skill-tile">{s}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section contact" id="cm">
        <div className="container">
          <h2 className="section-title center">Let&apos;s Connect!</h2>
          <p className="section-sub center">
            You can reach me through LinkedIn or email, or grab my resume.
          </p>
          <div className="contact-links">
            {links.resume ? (
              <a className="btn btn--primary" href={links.resume} download>
                <FileText size={18} aria-hidden="true" /> Download Resume
              </a>
            ) : (
              <a className="btn btn--primary" href={RESUME_REQUEST}>
                <FileText size={18} aria-hidden="true" /> Request Resume
              </a>
            )}
            <a className="btn btn--ghost" href={EMAIL}>
              <Mail size={18} aria-hidden="true" /> {links.email}
            </a>
            <a className="btn btn--ghost" href={LINKEDIN} target="_blank" rel="noreferrer">
              <Linkedin size={18} aria-hidden="true" /> LinkedIn
            </a>
            <a className="btn btn--ghost" href={GITHUB} target="_blank" rel="noreferrer">
              <Github size={18} aria-hidden="true" /> GitHub
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
