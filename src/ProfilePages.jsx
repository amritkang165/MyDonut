import React from "react";
import { projects } from "./portfolioContent.js";
import {
  chapters,
  identity,
  layout,
  achievements,
  winterRoles,
} from "./storyProfile.js";

import HostedEvents from "./HostedEvents.jsx";
import "./event-journal.css";

function Grabware() {
  return (
    <section>
      <h2>Software engineering at Grabware</h2>
      <p>
        In May 2026, I started as a software development and forward deployed
        engineering intern. I managed hosting and deployment for more than 15
        production PHP websites and helped migrate some of them to MongoDB,
        Express, React, and Node.js.
      </p>
      <p>
        The old and new services had to agree on their data while the sites
        stayed live. I coordinated those data flows and designed tests that
        caught integration regressions before release.
      </p>
    </section>
  );
}

const pages = {
  about: [
    "About",
    "A little about me.",
    "I’m Amrit Kang, a developer and community organizer based in Bengaluru. I study at Scaler School of Technology and pursue a B.Sc. in Computer Science at BITS Pilani (2025–2029).",
  ],
  now: [
    "Now",
    "On my desk.",
    "I’m studying for a B.Sc. in Computer Science at BITS Pilani, 2025–2029.",
  ],
  experience: [
    "Experience",
    "A room full of builders.",
    "My work as an organizer at HackClub and Ignite Room, and as an engineering intern at Grabware.",
  ],
  projects: [
    "Project directory",
    "Things I’ve built.",
    "Five projects across native apps, research tools, voice interfaces, and civic software.",
  ],
  achievements: [
    "Milestones",
    "Learning by doing.",
    "From college projects to community events.",
  ],
  opensource: [
    "Open source",
    "Changes beyond my own repo.",
    "Contributions to software I use and build with others.",
  ],
  contact: [
    "Contact",
    "Let’s talk.",
    "You can reach me by email or explore my work on GitHub.",
  ],
  resume: [
    "Résumé",
    "Amrit Kang.",
    "Developer and community organizer in Bengaluru.",
  ],
};
export function ProfilePage({ route, patches }) {
  const [section, slug] = route.split("/");
  const project =
    section === "projects" && projects.find((p) => p.id.toLowerCase() === slug);
  const [label, title, intro] = project
    ? ["Selected work", project.name, project.description]
    : (pages[section] ?? pages.about);
  const links = layout.navigation.map(({ label, href }) => (
    <a
      key={href}
      aria-current={href === location.pathname ? "page" : undefined}
      href={href}
    >
      {label}
    </a>
  ));
  return (
    <>
      <header className="site-header">
        <a href="/" className="wordmark">
          <span className="monogram">
            a<span>·</span>
          </span>
          <span>
            Amrit Kang
            <span className="wordmark-sub">
              Developer & community organizer
            </span>
          </span>
        </a>
        <nav className="desktop-nav">
          {links.slice(0, 4)}
          <details className="header-more">
            <summary>More</summary>
            <nav>{links.slice(4)}</nav>
          </details>
        </nav>
        <a className="header-contact" href="/contact/">
          Let’s talk ↗
        </a>
        <details className="mobile-menu">
          <summary>Menu +</summary>
          <nav>{links}</nav>
        </details>
      </header>
      <main>
        <div className="page-intro wrap">
          <p className="eyebrow">
            <a href="/">Amrit Kang</a> / {label}
          </p>
          <h1>{title}</h1>
          <p className="intro-copy">{intro}</p>
        </div>
        <div className="wrap page-content">
          <div className={section === "experience" ? "event-page" : "prose"}>
            {project ? (
              <>
                <img
                  src={"/images/projects/" + project.image}
                  alt={project.imageAlt}
                />
                <h2>My contribution</h2>
                <p>{project.contribution}</p>
                <p>{project.detail}</p>
                <p>{project.stack.join(" · ")}</p>
                <a href={identity.github + "/" + project.id}>
                  View repository ↗
                </a>
              </>
            ) : (
              <>
                {section === "about" && (
                  <>
                    <h2>What I’m working on</h2>
                    <p>
                      I build web apps and native tools for Apple devices,
                      contribute to open source, and bring people together to
                      build at hackathons. My work spans React, Python, Swift,
                      and AWS, with projects ranging from everyday utilities
                      to civic software and research tools.
                    </p>
                    <h2>Open source and community</h2>
                    <p>
                      I’m a core member of the Open Source Club at Scaler School
                      of Technology, where I’m involved in open-source development
                      and event planning. I’m also a contributor to Elite Coders
                      Winter of Code (ECWoC ’27) and Winter of Code Social.
                    </p>
                    <p>
                      As a campus representative for Winter of Code in Bengaluru,
                      I focus on event planning and student recruiting. These roles
                      sit alongside my own contributions to projects including
                      Swift Collections, Swiftly, Flisk, OneBusAway, Highlight.js,
                      Jenkins, and PMD.
                    </p>
                    <p>
                      <a href="/opensource/">Explore my merged contributions ↗</a>
                    </p>
                    <h2>Building things I want to use</h2>
                    <p>
                      I built <a href="/projects/pocki/">Pocki</a>, an iOS
                      finance tracker that turns UPI screenshots into expenses,
                      and <a href="/projects/clippit/">Clippit</a>, a macOS
                      clipboard manager with searchable history and on-device
                      text recognition. I also built{" "}
                      <a href="/projects/khata-ledger/">Khata Ledger</a>, a
                      voice-first credit ledger for small shops.
                    </p>
                    <p>
                      Working in teams, I led <a href="/projects/meraward/">MeraWard</a>
                      {" "}at First Commit · Bharat Builds Tour and co-built{" "}
                      <a href="/projects/regit/">ReGit</a> with Muneer Alam at
                      Gradient Rush, where we placed in the Top 6. At ProdX,
                      our team finished in the Top 7 with iffy.ai; I built the
                      frontend for exploring branching what-if scenarios.
                    </p>
                    <Grabware />
                    <h2>Making room for people to build</h2>
                    <figure>
                      <img
                        loading="eager"
                        src="/images/events/sunbeam-amrit.jpeg"
                        alt="Amrit holding a microphone at Sunbeam"
                        style={{ maxHeight: 400, width: "auto", maxWidth: "100%" }}
                      />
                      <figcaption>Hosting Sunbeam at Scaler, Bengaluru.</figcaption>
                    </figure>
                    <p>
                      I’m Events Lead at Ignite Room, where I helped run three
                      TinyFish hackathons back to back in Bengaluru. My work
                      included coordinating venues, volunteers, speakers, and
                      partners.
                    </p>
                    <p>
                      With Hack Club, I organized Bengaluru’s edition of Sunbeam,
                      a 12-hour hackathon for girls aged 13–18. I worked on
                      planning, outreach, logistics, and the learning experience
                      that helped participants start building.
                    </p>
                    <p>
                      I also volunteered as a hospitality coordinator at the
                      Meta AI hackathon at Scaler, helping with check-ins,
                      participant queries, schedules, and on-ground coordination.
                      Earlier, I contributed as a content developer for Yugaantar ’25.
                    </p>
                    <p>
                      <a href="/experience/">Read the event stories and see the photos ↗</a>
                    </p>
                    <h2>A little beyond code</h2>
                    <p>
                      I played chess at school and learned Kathak for two years.
                      As a child, I wanted to become an IAS officer. These days,
                      you’ll find me moving between an editor, an open-source
                      issue, and the next event I’m helping put together.
                    </p>
                    <p>
                      <a href={identity.linkedin}>Find me on LinkedIn ↗</a>
                      {" · "}<a href="/resume/">View my résumé ↗</a>
                    </p>
                  </>
                )}
                {section === "now" && (
                  <>
                    <h2>Computer science</h2>
                    <p>My work spans Python, React, Swift, Go, and AWS.</p>
                    <h2>On my Mac and iPhone</h2>
                    <p>
                      <a href="/projects/clippit/">Clippit</a> lets me search
                      and pin things I’ve copied on my Mac.{" "}
                      <a href="/projects/pocki/">Pocki</a> turns a UPI
                      screenshot into an expense on the phone. Both keep their
                      records on the device.
                    </p>
                    <h2>Working upstream</h2>
                    <p>
                      In Swift Collections I fixed how a zip operation tracks
                      its indices when it exits early. In Swiftly I changed how
                      the tool writes configuration keys so the same settings
                      produce a stable file.
                    </p>
                    <a href="/opensource/">See the merged pull requests ↗</a>
                  </>
                )}
                {section === "experience" && (
                  <>
                    <HostedEvents />
                    <section>
                      <h2>Winter of Code</h2>
                      {winterRoles.map((role) => (
                        <article key={role.title}>
                          <h3 style={{ fontSize: "1.5rem" }}>{role.title}</h3>
                          <p>{role.line}</p>
                        </article>
                      ))}
                    </section>
                    <Grabware />
                  </>
                )}
                {section === "projects" &&
                  projects.map((p) => (
                    <article key={p.id}>
                      <a href={"/projects/" + p.id.toLowerCase() + "/"}>
                        <img
                          loading="lazy"
                          src={"/images/projects/" + p.image}
                          alt={p.imageAlt}
                          style={{ maxHeight: 300, objectFit: "contain" }}
                        />
                      </a>
                      <h2>
                        <a href={"/projects/" + p.id.toLowerCase() + "/"}>
                          {p.name} ↗
                        </a>
                      </h2>
                      <p>{p.description}</p>
                      <p>
                        {p.role} · {p.stack.join(", ")}
                      </p>
                    </article>
                  ))}
                {section === "achievements" &&
                  [
                    ...achievements.map((a) => ({
                      year: a.title,
                      line: a.line,
                      image: a.image,
                      caption: a.caption,
                    })),
                    ...chapters.timeline.filter(
                      (m) =>
                        ![
                          "Gradient Rush",
                          "Sunbeam",
                          "Bharat Builds Tour",
                        ].includes(m.year),
                    ),
                    {
                      year: "RIFT Hackathon · LaunderLens",
                      line: "At the 24-hour hackathon at PW ION College, I worked on a graph-based tool to identify suspicious patterns in transaction networks.",
                    },
                    {
                      year: "Replit Hackathon",
                      line: "I built Oratio, a voice-enabled debate platform with live transcription and automated judging.",
                    },
                  ].map((m) => (
                    <article key={m.year}>
                      <h2>{m.year}</h2>
                      {m.image && (
                        <figure>
                          <img
                            src={m.image}
                            alt={m.caption}
                            loading="lazy"
                            style={{
                              width: "100%",
                              maxHeight: 360,
                              objectFit: "contain",
                            }}
                          />
                          <figcaption>{m.caption}</figcaption>
                        </figure>
                      )}
                      {m.line && <p>{m.line}</p>}
                    </article>
                  ))}
                {section === "opensource" &&
                  patches.map((p) => (
                    <article key={p.href}>
                      <h2>
                        {p.organization} / {p.project}
                      </h2>
                      <a href={p.href}>{p.title} ↗</a>
                    </article>
                  ))}
                {section === "resume" && (
                  <>
                    <h2>Education</h2>
                    <p>B.Sc. Computer Science · BITS Pilani · 2025–2029</p>
                    <p>CGPA recorded on my résumé: 9.27 / 10.</p>
                    <Grabware />
                    <h2>Hackathons</h2>
                    <p>
                      Top 6 at Gradient Rush with ReGit, a research
                      version-control project I co-built with Muneer Alam. Top 7
                      finalist at ProdX, where I built the frontend for iffy.ai.
                    </p>
                    <a href="/Amrit-Kang-Resume.pdf">
                      Read or download my résumé (PDF) ↗
                    </a>
                  </>
                )}
                {section === "contact" && (
                  <p>
                    <a href={"mailto:" + identity.email}>{identity.email}</a> ·{" "}
                    <a href={identity.github}>GitHub ↗</a>
                  </p>
                )}
              </>
            )}
          </div>
        </div>
      </main>
    </>
  );
}
