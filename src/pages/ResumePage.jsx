import { Link } from "react-router-dom";
import { Download, ExternalLink } from "lucide-react";
import { links } from "../data/profile";

// View first, then download. The resume shows as an image so it works on
// every phone (most mobile browsers can't display a PDF inside a page);
// "Open PDF" gives the real file with working links.
export default function ResumePage() {
  return (
    <main className="container page resume-page">
      <Link to="/" className="back-link">← Back to home</Link>

      <header className="resume-head">
        <h1 className="page-title">Resume</h1>
        <div className="page-links">
          <a className="btn btn--primary" href={links.resume} download="Anula_Dinesh_Resume.pdf">
            <Download size={18} aria-hidden="true" /> Download PDF
          </a>
          <a className="btn btn--ghost" href={links.resume} target="_blank" rel="noreferrer">
            <ExternalLink size={18} aria-hidden="true" /> Open PDF
          </a>
        </div>
      </header>

      <a href={links.resume} target="_blank" rel="noreferrer" className="resume-sheet">
        <img
          src={links.resumePreview}
          alt="Resume of Anula Dinesh: AI/LLM Lead on an industry-sponsored capstone, Programming Intern at HEXR, and projects including Meeting Intelligence Tracker and Intent-Aware Product Discovery Engine"
          width="1700"
          height="2200"
        />
      </a>
    </main>
  );
}
