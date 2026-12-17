import { useMemo, useState } from "react";
import ThreadStory from "./ThreadStory.jsx";
import { ArrowRight, ArrowUpRight, Github, Menu, X } from "lucide-react";
import { projects } from "./portfolioContent.js";
import "./reframe.css";

const github = "https://github.com/amritkang165";
const contributions = [
  {
    project: "flisk-sh / flisk",
    title: "A friendlier developer experience",
    detail: "Added a JSON Schema for service.json configuration.",
    number: "#416",
    url: "https://github.com/flisk-sh/flisk/pull/416",
  },
  {
    project: "muneer406 / Sudoku-Solver-Python",
    title: "One less bug in the puzzle",
    detail: "Fixed fillGrid() discarding grid corrections on retry.",
    number: "#4",
    url: "https://github.com/muneer406/Sudoku-Solver-Python/pull/4",
  },
  {
    project: "Muneer320 / ReGit",
    title: "Making the docs a little clearer",
    detail: "Corrected the README explanation of agent editing branches.",
    number: "#16",
    url: "https://github.com/Muneer320/ReGit/pull/16",
  },
];

const categories = ["All", "Web & AI", "Apps", "Systems"];
const categoryFor = (project) => {
  if (/Pocki|Clippit/i.test(project.name)) return "Apps";
  if (/ReGit|Scheduler/i.test(project.name)) return "Systems";
  return "Web & AI";
};

function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <header className="rf-header">
      <a
        className="rf-wordmark"
        href="#top"
        onClick={close}
        aria-label="Amrit Kang, home"
      >
        Amrit
      </a>
      <button
        className="rf-menu-button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-label={open ? "Close navigation" : "Open navigation"}
      >
        {open ? <X size={20} /> : <Menu size={20} />}
      </button>
      <nav
        className={open ? "rf-nav is-open" : "rf-nav"}
        aria-label="Main navigation"
      >
        <a href="#about" onClick={close}>
          about
        </a>
        <a href="#journey" onClick={close}>
          the journey
        </a>
        <a href="#work" onClick={close}>
          work
        </a>
        <a href="#community" onClick={close}>
          community
        </a>
        <a href="#open-source" onClick={close}>
          open source
        </a>
        <a className="rf-nav-contact" href="#contact" onClick={close}>
          say hello <ArrowUpRight size={14} />
        </a>
      </nav>
    </header>
  );
}

function About() {
  return (
    <section className="rf-about rf-wrap" id="about">
      <div className="rf-section-label">
        <span>01</span> A LITTLE ABOUT ME
      </div>
      <div className="rf-about-main">
        <h2>
          Curious by nature.
          <br />
          <em>Practical by choice.</em>
        </h2>
        <div className="rf-about-copy">
          <p>
            I’m Amrit, studying Computer Science at BITS Pilani. I like taking
            an idea from “could this work?” to something people can actually
            use—across web, iOS, and the systems underneath.
          </p>
          <p>
            Outside the editor, I organize events and help people find their
            place in a room full of new ideas. I played chess in school and
            learned Kathak for two years. When I was little, I wanted to become
            an IAS officer.
          </p>
          <a
            className="rf-under-link"
            href="/Amrit-Kang-Resume.pdf"
            target="_blank"
            rel="noreferrer"
          >
            A little more on my résumé <ArrowUpRight size={14} />
          </a>
        </div>
      </div>
      <div className="rf-about-facts">
        <div>
          <span>STUDYING</span>
          <strong>BITS Pilani</strong>
          <small>B.Sc. Computer Science · 2025—2029</small>
        </div>
        <div>
          <span>WORKING WITH</span>
          <strong>Python · React · Swift</strong>
          <small>Go · AWS · backend systems</small>
        </div>
        <div>
          <span>ALSO INTO</span>
          <strong>People & good ideas</strong>
          <small>Community, events, and learning together</small>
        </div>
      </div>
    </section>
  );
}

const milestones = [
  {
    year: "A QUESTION",
    title: "Start by wondering",
    text: "I’m drawn to the moment when an everyday friction turns into a problem worth solving.",
  },
  {
    year: "BITS PILANI",
    title: "Learn by building",
    text: "Computer Science gives me new tools; projects give me somewhere real to try them.",
  },
  {
    year: "FIRST COMMIT · BHARAT BUILDS TOUR",
    title: "Build for your neighbours",
    text: "With the MeraWard team, I led the frontend and ward data for a civic reporting project.",
  },
  {
    year: "GRADIENT RUSH",
    title: "Make research easier to move",
    text: "I co-built ReGit with a team, exploring how research work can keep its history and move forward together.",
  },
  {
    year: "BENGALURU",
    title: "Make room for people",
    text: "From Sunbeam to TinyFish, I’ve helped organize events where people can meet, build, and share what they know.",
  },
];

function Journey() {
  return (
    <section className="rf-journey" id="journey">
      <div className="rf-wrap">
        <div className="rf-section-label">
          <span>02</span> A FEW TURNING POINTS
        </div>
        <div className="rf-journey-heading">
          <h2>
            Different rooms.
            <br />
            <em>Same curiosity.</em>
          </h2>
          <p>
            School, college, projects, community—each one has taught me a
            different way to make an idea real.
          </p>
        </div>
        <ol className="rf-timeline">
          {milestones.map((item, index) => (
            <li key={item.year}>
              <span className="rf-timeline-number">0{index + 1}</span>
              <div className="rf-timeline-copy">
                <span>{item.year}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
              <span className="rf-timeline-dot" aria-hidden="true">
                ↗
              </span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Work() {
  const [filter, setFilter] = useState("All");
  const visibleProjects = useMemo(
    () =>
      projects.filter(
        (project) => filter === "All" || categoryFor(project) === filter,
      ),
    [filter],
  );
  return (
    <section className="rf-work rf-wrap" id="work">
      <div className="rf-section-label">
        <span>03</span> SELECTED WORK
      </div>
      <div className="rf-work-heading">
        <div>
          <h2>
            Ideas that made it
            <br />
            <em>off the page.</em>
          </h2>
        </div>
        <p>
          Personal experiments and team builds. Each one started with something
          I wanted to understand or make easier.
        </p>
      </div>
      <div className="rf-filters" role="group" aria-label="Filter projects">
        {categories.map((category) => (
          <button
            key={category}
            className={filter === category ? "active" : ""}
            aria-pressed={filter === category}
            onClick={() => setFilter(category)}
          >
            {category}
          </button>
        ))}
      </div>
      <div className="rf-project-grid">
        {visibleProjects.map((project, index) => (
          <article className="rf-project" key={project.id}>
            <a
              className={`rf-project-image rf-${project.color || "mint"}`}
              href={`${github}/${project.id}`}
              target="_blank"
              rel="noreferrer"
              aria-label={`Open ${project.name} on GitHub`}
            >
              <img
                src={`/images/projects/${project.image}`}
                alt={project.imageAlt}
                loading="lazy"
              />
              <span className="rf-project-open">
                <ArrowUpRight size={17} />
              </span>
            </a>
            <div className="rf-project-meta">
              <span>
                {String(index + 1).padStart(2, "0")} /{" "}
                {categoryFor(project).toUpperCase()}
              </span>
              <span>{project.kind.split(" · ")[0]}</span>
            </div>
            <h3>
              <a
                href={`${github}/${project.id}`}
                target="_blank"
                rel="noreferrer"
              >
                {project.name}
                <ArrowUpRight size={17} />
              </a>
            </h3>
            <p>{project.description}</p>
            <details className="rf-details">
              <summary>My contribution</summary>
              <p>{project.contribution}</p>
              <p>{project.detail}</p>
            </details>
            <div className="rf-tags">
              {project.stack.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
      <a className="rf-all-work" href={github} target="_blank" rel="noreferrer">
        More projects on GitHub <ArrowRight size={16} />
      </a>
    </section>
  );
}

function Community() {
  return (
    <section className="rf-community" id="community">
      <div className="rf-wrap">
        <div className="rf-section-label">
          <span>04</span> PEOPLE MAKE THE MOMENT
        </div>
        <div className="rf-community-heading">
          <h2>
            Some things are
            <br />
            <em>better together.</em>
          </h2>
          <p>
            I care about the energy in a room as much as what gets built in it.
            Organizing gives me a chance to help people feel welcome enough to
            try.
          </p>
        </div>
        <div className="rf-event-grid">
          <article className="rf-event-card">
            <img
              src="/images/events/sunbeam-community.jpeg"
              alt="Participants gathered at Sunbeam Bengaluru"
              loading="lazy"
            />
            <div className="rf-event-info">
              <span>HACKATHON · BENGALURU</span>
              <h3>Sunbeam</h3>
              <p>
                Main organizer for the Bengaluru edition of an all-girls
                hackathon spanning 40 cities worldwide, hosted at Scaler.
              </p>
              <a href="/images/events/sunbeam-team.jpeg">
                View the Sunbeam team photo ↗
              </a>
            </div>
          </article>
          <article className="rf-event-card">
            <img
              src="/images/events/tinyfish-quad.jpeg"
              alt="TinyFish event team at Quad AI in Bengaluru"
              loading="lazy"
            />
            <div className="rf-event-info">
              <span>THREE HACKATHONS · BENGALURU</span>
              <h3>TinyFish</h3>
              <p>
                Event Lead with Ignite Room, helping keep three back-to-back
                hackathons moving and making sure people had someone to turn to.
              </p>
              <a href="/images/events/tinyfish-scaler.jpeg">
                View the Scaler event photo ↗
              </a>
            </div>
          </article>
        </div>
        <div className="rf-event-strip">
          <img
            src="/images/events/sunbeam-amrit.jpeg"
            alt="Amrit holding a microphone at Sunbeam"
            loading="lazy"
          />
          <img
            src="/images/events/tinyfish-amrit.jpeg"
            alt="Amrit at a TinyFish and Ignite Room event"
            loading="lazy"
          />
          <span>
            good people, ambitious ideas, and a little controlled chaos.
          </span>
        </div>
      </div>
    </section>
  );
}

function OpenSource() {
  return (
    <section className="rf-open-source rf-wrap" id="open-source">
      <div className="rf-section-label">
        <span>05</span> WORK THAT TRAVELS
      </div>
      <div className="rf-open-heading">
        <h2>
          Some fixes go
          <br />
          <em>further upstream.</em>
        </h2>
        <p>
          I build things of my own, and I like helping the tools around me get a
          little better too.
        </p>
      </div>
      <div className="rf-contributions">
        {contributions.map((item) => (
          <a
            className="rf-contribution"
            key={item.url}
            href={item.url}
            target="_blank"
            rel="noreferrer"
          >
            <div>
              <span>{item.project}</span>
              <h3>{item.title}</h3>
              <p>{item.detail}</p>
            </div>
            <span className="rf-pr-number">
              {item.number} <ArrowUpRight size={14} />
            </span>
          </a>
        ))}
      </div>
      <a className="rf-all-work" href={github} target="_blank" rel="noreferrer">
        Find me on GitHub <Github size={16} />
      </a>
    </section>
  );
}

function Footer() {
  return (
    <footer className="rf-footer" id="contact">
      <div className="rf-wrap">
        <div className="rf-footer-top">
          <img
            className="closing-portrait"
            src="/images/amrit-profile.jpg"
            alt="Amrit Kang"
            loading="lazy"
          />
          <span className="rf-section-label">
            <span>06</span> THE NEXT GOOD QUESTION
          </span>
          <p>Have a problem worth figuring out?</p>
          <h2>
            Let’s make
            <br />
            <em>something useful.</em>
          </h2>
          <a className="rf-email" href="mailto:amritkang2805@icloud.com">
            amritkang2805@icloud.com <ArrowUpRight size={17} />
          </a>
        </div>
        <div className="rf-footer-bottom">
          <a className="rf-wordmark" href="#top">
            Amrit
          </a>
          <span>Amrit Kang · Bengaluru, India</span>
          <div>
            <a href={github} target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a href="/Amrit-Kang-Resume.pdf" target="_blank" rel="noreferrer">
              Résumé
            </a>
          </div>
          <a className="rf-back-top" href="#top">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}

export default function PortfolioReframe() {
  return (
    <main className="rf-site">
      <Header />
      <ThreadStory />
      <About />
      <Journey />
      <Work />
      <Community />
      <OpenSource />
      <Footer />
    </main>
  );
}
