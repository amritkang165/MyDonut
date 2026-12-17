import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ArrowLeft, ArrowRight, X, Expand } from "lucide-react";

export default function ProjectWorkspace({ projects }) {
  const [active, setActive] = useState(0);
  const [inspecting, setInspecting] = useState(false);
  const tabs = useRef([]);
  const dialog = useRef(null);
  const opener = useRef(null);
  const project = projects[active];
  const imageSource = "/images/projects/" + project.image;
  const isPhone = project.id === "Pocki";
  useEffect(() => {
    if (!inspecting) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.current.showModal();
    return () => {
      document.body.style.overflow = previous;
    };
  }, [inspecting]);
  const closePreview = () => {
    dialog.current.close();
    setInspecting(false);
    opener.current?.focus({ preventScroll: true });
  };
  const selectWithKeys = (event, index) => {
    let next;
    if (["ArrowRight", "ArrowDown"].includes(event.key))
      next = (index + 1) % projects.length;
    if (["ArrowLeft", "ArrowUp"].includes(event.key))
      next = (index + projects.length - 1) % projects.length;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = projects.length - 1;
    if (next === undefined) return;
    event.preventDefault();
    setActive(next);
    tabs.current[next]?.focus({ preventScroll: true });
    tabs.current[next]?.scrollIntoView({
      block: "nearest",
      inline: "nearest",
      behavior: "instant",
    });
  };
  return (
    <div className="project-workspace studio-workspace">
      <aside className="studio-project-index">
        <div className="studio-index-heading">
          <span className="studio-kicker">THE INDEX</span>
          <span>{String(projects.length).padStart(2, "0")} BUILDS</span>
        </div>
        <div
          className="studio-project-tabs"
          role="tablist"
          aria-label="Choose a project"
          aria-orientation="vertical"
        >
          {projects.map((item, index) => (
            <button
              key={item.id}
              ref={(node) => {
                tabs.current[index] = node;
              }}
              id={`project-tab-${index}`}
              role="tab"
              type="button"
              aria-label={item.name}
              aria-selected={active === index}
              aria-controls="project-workspace-panel"
              tabIndex={active === index ? 0 : -1}
              onClick={() => setActive(index)}
              onKeyDown={(event) => selectWithKeys(event, index)}
            >
              <span className="studio-project-number">0{index + 1}</span>
              <span className="studio-index-title">
                {item.name}
                <small>{item.kind.split(" · ")[0]}</small>
              </span>
              <ArrowUpRight size={20} aria-hidden="true" />
            </button>
          ))}
        </div>
        <p className="studio-index-note">
          From useful little tools
          <br />
          to bigger questions.
        </p>
      </aside>
      <article
        className="studio-project-panel"
        role="tabpanel"
        id="project-workspace-panel"
        aria-labelledby={`project-tab-${active}`}
        tabIndex={0}
      >
        <div className="studio-project-page" key={project.id}>
          <div className="studio-preview-top">
            <span>{project.previewLabel}</span>
            <span>
              0{active + 1} / {String(projects.length).padStart(2, "0")}
            </span>
          </div>
          <figure
            className={`workspace-screenshot studio-project-visual ${isPhone ? "studio-phone" : ""}`}
          >
            <button
              ref={opener}
              className="project-screen-open"
              aria-label={`Enlarge ${project.name} screenshot`}
              onClick={() => setInspecting(true)}
            >
              <img
                src={imageSource}
                width={project.imageWidth ?? (isPhone ? 1206 : 1440)}
                height={project.imageHeight ?? (isPhone ? 2622 : 1000)}
                alt={project.imageAlt}
              />
              <span className="studio-image-zoom" aria-hidden="true">
                <Expand size={16} /> View full screen
              </span>
            </button>
            <figcaption>
              {project.previewType ?? "ACTUAL APP SCREENSHOT"}
            </figcaption>
          </figure>
          <div className="studio-project-description">
            <div>
              <h3>{project.name}</h3>
              <p>{project.description}</p>
            </div>
            <dl>
              <div>
                <dt>My role</dt>
                <dd>{project.role}</dd>
              </div>
              <div>
                <dt>Built with</dt>
                <dd>{project.stack.join(" · ")}</dd>
              </div>
            </dl>
          </div>
          <details className="project-story studio-project-story">
            <summary>
              About the project <span aria-hidden="true">+</span>
            </summary>
            <div>
              <h4>My part</h4>
              <p>{project.contribution}</p>
              <p>{project.detail}</p>
            </div>
          </details>
          <a
            className="studio-repository"
            href={`https://github.com/amritkang165/${project.id}`}
            target="_blank"
            rel="noreferrer"
            aria-label={`${project.name} on GitHub (opens in a new tab)`}
          >
            View repository <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>
      </article>
      <dialog
        ref={dialog}
        className="project-image-dialog"
        aria-label="Project screenshot gallery"
        onCancel={(event) => {
          event.preventDefault();
          closePreview();
        }}
        onClick={(event) => {
          if (event.target === dialog.current) closePreview();
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            setActive(
              (index) =>
                (index +
                  (event.key === "ArrowRight" ? 1 : -1) +
                  projects.length) %
                projects.length,
            );
          }
        }}
      >
        {inspecting && (
          <div className="project-image-content">
            <button
              className="project-image-close"
              onClick={closePreview}
              aria-label="Close project screenshot"
              autoFocus
            >
              <X size={22} />
            </button>
            <img
              className="project-full-image"
              src={imageSource}
              alt={project.imageAlt}
            />
            <div className="project-image-controls">
              <button
                onClick={() =>
                  setActive(
                    (index) => (index + projects.length - 1) % projects.length,
                  )
                }
                aria-label="Previous project screenshot"
              >
                <ArrowLeft size={20} />
              </button>
              <p aria-live="polite">
                {project.name}
                <small>
                  {project.previewLabel} · {active + 1} / {projects.length}
                </small>
              </p>
              <button
                onClick={() =>
                  setActive((index) => (index + 1) % projects.length)
                }
                aria-label="Next project screenshot"
              >
                <ArrowRight size={20} />
              </button>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
