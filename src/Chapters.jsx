import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import ProjectWorkspace from "./ProjectWorkspace.jsx";
import HostedEvents from "./HostedEvents.jsx";
import { projects } from "./portfolioContent.js";
import "./studio.css";

const github = "https://github.com/amritkang165";

function Contact() {
  const email = "amritkang2805@icloud.com";
  const [status, setStatus] = useState("");
  const timer = useRef(null);
  useEffect(() => () => clearTimeout(timer.current), []);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("Email copied.");
    } catch {
      setStatus("You can select the email to copy it, or open the email link.");
    }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setStatus(""), 4000);
  };
  return (
    <footer className="contact-footer chapter-shell" id="contact">
      <div className="contact-heading">
        <span className="editorial-label">GET IN TOUCH</span>
        <h2>Say hello.</h2>
      </div>
      <div className="contact-address">
        <a href={"mailto:" + email}>
          {email}
          <ArrowUpRight size={22} aria-hidden="true" />
        </a>
        <div className="contact-actions">
          <a href={github} target="_blank" rel="noreferrer">
            GitHub ↗
          </a>
          <button onClick={copy} aria-label="Copy email address">
            {status === "Email copied." ? (
              <Check size={14} />
            ) : (
              <Copy size={14} />
            )}{" "}
            Copy email
          </button>
        </div>
        <p role="status">{status}</p>
      </div>
      <div className="footer-colophon">
        <span>Amrit Kang</span>
        <span>Bengaluru, India</span>
      </div>
    </footer>
  );
}

export default function Chapters() {
  const [destination, setDestination] = useState(() =>
    window.location.hash.slice(1),
  );
  const showEvents = destination === "hosted-events";
  useEffect(() => {
    const navigate = () => {
      const next = window.location.hash.slice(1);
      if (["chapters", "projects", "hosted-events"].includes(next)) {
        setDestination(next);
      }
    };
    window.addEventListener("hashchange", navigate);
    return () => window.removeEventListener("hashchange", navigate);
  }, []);
  useEffect(() => {
    if (!["chapters", "projects", "hosted-events"].includes(destination))
      return;
    let cancelled = false;
    let frame;
    document.fonts.ready.then(() => {
      if (cancelled) return;
      frame = requestAnimationFrame(() => {
        document
          .getElementById(destination)
          ?.scrollIntoView({ behavior: "instant", block: "start" });
        const heading =
          destination === "chapters"
            ? "choices-heading"
            : destination === "projects"
              ? "projects-heading"
              : "events-heading";
        document.getElementById(heading)?.focus({ preventScroll: true });
      });
    });
    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
    };
  }, [destination]);

  return (
    <div className="portfolio-studio">
      <div className="studio-shell studio-intro" id="chapters">
        <span className="studio-kicker">THE PORTFOLIO / AMRIT KANG</span>
        <h2 id="choices-heading" tabIndex={-1}>
          Things I build.
          <br />
          <em>People I bring together.</em>
        </h2>
        <div className="studio-intro-bottom">
          <p>Two parts of my world. Take a look around.</p>
          <span className="studio-location">
            Bengaluru, India <span aria-hidden="true">↗</span>
          </span>
        </div>
      </div>
      <nav className="studio-nav" aria-label="Choose a portfolio chapter">
        <div className="studio-shell studio-nav-inner">
          <a
            href="#projects"
            aria-current={!showEvents ? "location" : undefined}
          >
            Projects <sup>{String(projects.length).padStart(2, "0")}</sup>
          </a>
          <a
            href="#hosted-events"
            aria-current={showEvents ? "location" : undefined}
          >
            Events I hosted <sup>02</sup>
          </a>
          <a className="studio-nav-contact" href="#contact">
            Get in touch <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>
      </nav>
      {showEvents ? (
        <HostedEvents />
      ) : (
        <section
          className="studio-shell studio-projects"
          id="projects"
          aria-labelledby="projects-heading"
        >
          <header className="studio-section-heading">
            <div>
              <span className="studio-kicker">01 / SELECTED WORK</span>
              <h2 id="projects-heading" tabIndex={-1}>
                From idea <em>to everyday.</em>
              </h2>
            </div>
            <p>
              Web, native apps, and the systems behind them.
              <br />A few things I wanted to make work better.
            </p>
          </header>
          <ProjectWorkspace projects={projects} />
          <div className="studio-section-end">
            <a href={github} target="_blank" rel="noreferrer">
              More on GitHub <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <a href="#hosted-events">
              Meet the communities <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        </section>
      )}
      <Contact />
    </div>
  );
}
