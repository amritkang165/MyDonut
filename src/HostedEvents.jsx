import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ArrowLeft, ArrowRight, X } from "lucide-react";
import { photos } from "./portfolioContent.js";

function Photo({ index, onOpen, caption, className = "" }) {
  const photo = photos[index];
  return (
    <figure className={"event-frame " + className}>
      <button
        className="event-photo"
        onClick={() => onOpen(index)}
        aria-label={"Enlarge photo: " + photo.caption}
      >
        <img
          src={"/images/events/" + photo.src}
          alt={photo.alt}
          loading="lazy"
          decoding="async"
          width={index === 1 ? 718 : 1280}
          height={index === 1 ? 1280 : index === 0 ? 720 : 960}
        />
        <span className="event-photo-open" aria-hidden="true">
          <ArrowUpRight size={20} />
        </span>
      </button>
      <figcaption>
        <span>{caption || photo.caption}</span>
        <span>0{index + 1}</span>
      </figcaption>
    </figure>
  );
}

export default function HostedEvents() {
  const [activePhoto, setActivePhoto] = useState(null);
  const dialog = useRef(null);
  const opener = useRef(null);
  const isOpen = activePhoto !== null;
  useEffect(() => {
    if (!isOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.current.showModal();
    return () => {
      document.body.style.overflow = previous;
    };
  }, [isOpen]);
  const openPhoto = (index) => {
    opener.current = document.activeElement;
    setActivePhoto(index);
  };
  const closePhoto = () => {
    dialog.current.close();
    setActivePhoto(null);
    opener.current?.focus({ preventScroll: true });
  };
  const stepPhoto = (direction) =>
    setActivePhoto(
      (index) => (index + direction + photos.length) % photos.length,
    );
  const photo = isOpen ? photos[activePhoto] : null;
  return (
    <section
      className="studio-shell studio-events"
      id="hosted-events"
      aria-labelledby="events-heading"
    >
      <header className="studio-section-heading">
        <div>
          <span className="studio-kicker">02 / HOSTING & COMMUNITY</span>
          <h2 id="events-heading" tabIndex={-1}>
            Beyond <em>the screen.</em>
          </h2>
        </div>
        <p>
          Getting people into a room.
          <br />
          And looking after what happens next.
        </p>
      </header>
      <article
        className="event-feature-story sunbeam-story"
        aria-labelledby="sunbeam-heading"
      >
        <header className="event-lead">
          <div>
            <span className="studio-kicker">
              HACKCLUB / ALL-GIRLS HACKATHON
            </span>
            <h3 id="sunbeam-heading">
              Sunbeam<span className="event-title-dot">.</span>
            </h3>
            <p className="event-byline">Main organizer · Bengaluru</p>
          </div>
          <div className="event-lead-summary">
            <p className="event-stat">
              <strong>40</strong>
              <span>
                cities <br />
                worldwide
              </span>
            </p>
            <p>
              I led the Bengaluru edition at Scaler. One city in a worldwide
              hackathon bringing girls together to build.
            </p>
          </div>
        </header>
        <Photo
          index={0}
          onOpen={openPhoto}
          caption="The Bengaluru edition · Scaler"
          className="event-hero-photo"
        />
        <div className="event-pair">
          <div>
            <h4>From a first line of code to a demo</h4>
            <p>
              We planned the day so someone could arrive without a project or a
              team. The agenda started with a beginner coding session and time
              to find collaborators. During the build, participants could ask
              mentors about a bug or get feedback on an idea. We set aside time
              at the end for teams to show what they had made.
            </p>
          </div>
          <Photo index={6} onOpen={openPhoto} />
        </div>
        <div className="sunbeam-notes">
          <Photo index={1} onOpen={openPhoto} caption="On hosting duty." />
          <aside
            className="sunbeam-memory event-note"
            aria-label="Amrit’s Sunbeam memory"
          >
            <span className="studio-kicker">A NOTE FROM THE DAY</span>
            <h4>
              A month and a half
              <br />
              of hard work.
            </h4>
            <blockquote>
              “When people started coming, the anxiety and everything hit all at
              once.”
            </blockquote>
            <p>After 1.5 months of preparation, it was finally happening.</p>
            <span className="event-signature">— Amrit</span>
          </aside>
          <Photo
            index={2}
            onOpen={openPhoto}
            caption="The people who made it happen."
          />
        </div>
      </article>
      <article
        className="event-feature-story tinyfish-story"
        aria-labelledby="tinyfish-heading"
      >
        <header className="event-lead">
          <div>
            <span className="studio-kicker">TINYFISH × IGNITE ROOM</span>
            <h3 id="tinyfish-heading">
              TinyFish<span className="event-title-dot">.</span>
            </h3>
            <p className="event-byline">EVENT LEAD · IGNITE ROOM</p>
          </div>
          <div className="event-lead-summary">
            <p className="event-stat">
              <strong>03</strong>
              <span>
                back-to-back <br />
                hackathons
              </span>
            </p>
            <p>
              Three Bengaluru hackathons. I was the Event Lead from Ignite Room.
              Here are moments from Quad AI and Scaler.
            </p>
          </div>
        </header>
        <div className="event-pair">
          <Photo index={3} onOpen={openPhoto} caption="Quad AI · Bengaluru" />
          <Photo index={4} onOpen={openPhoto} caption="Scaler · Bengaluru" />
        </div>
        <div className="event-pair">
          <Photo index={7} onOpen={openPhoto} />
          <div>
            <h4>Events and operations at Ignite Room</h4>
            <p>
              My work with the Bengaluru chapter included coordinating venues,
              volunteers, speakers, and partners. During TinyFish, I was also
              the person participants could come to with questions. The team
              photos here are from two stops in the series: Quad AI and Scaler.
            </p>
          </div>
        </div>
        <div className="tinyfish-notes">
          <Photo
            index={5}
            onOpen={openPhoto}
            caption="Event Lead, Ignite Room."
          />
          <aside
            className="tinyfish-memory event-note"
            aria-label="Amrit’s TinyFish memory"
          >
            <span className="studio-kicker">BETWEEN THE BIG MOMENTS</span>
            <blockquote>
              “Resolving people’s doubts. Making sure everything was going
              smoothly.”
            </blockquote>
            <span className="event-signature">— what my day looked like</span>
          </aside>
        </div>
      </article>
      <div className="studio-section-end">
        <span>Good things happen when people show up.</span>
        <a href="/projects/">
          Explore the projects <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </div>
      <dialog
        className="photo-dialog"
        ref={dialog}
        aria-label="Event photo gallery"
        onCancel={(event) => {
          event.preventDefault();
          closePhoto();
        }}
        onClick={(event) => {
          if (event.target === dialog.current) closePhoto();
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") {
            event.preventDefault();
            stepPhoto(1);
          }
          if (event.key === "ArrowLeft") {
            event.preventDefault();
            stepPhoto(-1);
          }
        }}
      >
        {photo && (
          <div className="photo-dialog-content">
            <button
              className="gallery-close"
              onClick={closePhoto}
              aria-label="Close photo gallery"
              autoFocus
            >
              <X size={22} />
            </button>
            <img
              className="gallery-image"
              src={"/images/events/" + photo.src}
              alt={photo.alt}
            />
            <div className="gallery-controls">
              <button onClick={() => stepPhoto(-1)} aria-label="Previous photo">
                <ArrowLeft size={20} />
              </button>
              <p aria-live="polite">
                {photo.caption}
                <small>
                  {activePhoto + 1} / {photos.length}
                </small>
              </p>
              <button onClick={() => stepPhoto(1)} aria-label="Next photo">
                <ArrowRight size={20} />
              </button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
