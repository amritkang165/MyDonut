import { useEffect, useRef } from "react";

// The same continuous line forms both the opening knot and the thread across the page.
function drawThread(canvas, progress, pointer) {
  const { width, height } = canvas.getBoundingClientRect();
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  const w = Math.round(width * ratio);
  const h = Math.round(height * ratio);
  if (canvas.width !== w || canvas.height !== h) {
    canvas.width = w;
    canvas.height = h;
  }
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  ctx.clearRect(0, 0, width, height);
  const radius = Math.min(width * 0.22, height * 0.31, 225);
  ctx.strokeStyle = "#131210";
  ctx.lineWidth = 1.65;
  ctx.lineJoin = "round";
  ctx.beginPath();
  for (let i = 0; i <= 2100; i++) {
    const t = i / 2100;
    const angle = t * 116;
    const x =
      radius *
      (0.66 * Math.sin(angle) + 0.34 * Math.sin(angle * 2.23 + pointer * 0.13));
    const y =
      radius *
      (0.61 * Math.cos(angle * 1.37) +
        0.36 * Math.sin(angle * 0.61 + pointer * 0.09));
    const spread = t * width * 1.2 - width * 0.1;
    const knotX = width * 0.53 + x;
    const knotY = height * 0.34 + y;
    const lineY = height * 0.67 + Math.sin(t * 8) * height * 0.04;
    const px = knotX + (spread - knotX) * progress;
    const py = knotY + (lineY - knotY) * progress;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.stroke();
}

export default function ThreadStory() {
  const story = useRef(null);
  const canvas = useRef(null);
  useEffect(() => {
    const section = story.current;
    const graphic = canvas.current;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let pointer = 0;
    function paint() {
      frame = 0;
      const distance = section.offsetHeight - graphic.clientHeight;
      const travelled =
        -section.getBoundingClientRect().top + graphic.offsetTop;
      const progress = motion.matches
        ? 0
        : Math.min(1, Math.max(0, travelled / Math.max(1, distance)));
      drawThread(graphic, progress, motion.matches ? 0 : pointer);
      section.style.setProperty("--unwind", progress);
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(paint);
    }
    function move(event) {
      pointer = event.clientX / innerWidth - 0.5;
      schedule();
    }
    const observer = new ResizeObserver(schedule);
    observer.observe(graphic);
    addEventListener("scroll", schedule, { passive: true });
    section.addEventListener("pointermove", move);
    motion.addEventListener("change", schedule);
    paint();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      removeEventListener("scroll", schedule);
      section.removeEventListener("pointermove", move);
      motion.removeEventListener("change", schedule);
    };
  }, []);
  return (
    <section className="thread-story" id="top" ref={story}>
      <div className="thread-stage">
        <canvas ref={canvas} aria-hidden="true" />
        <p className="thread-note">↙ &nbsp; scroll to untangle the thread.</p>
        <div className="thread-caption">
          <h1>
            from a thought
            <br />
            to an app, or a room
            <br />
            <em>full of builders.</em>
          </h1>
          <div className="thread-id">
            Amrit Kang / @amritkang165 · Bengaluru, India
            <div>
              <a href="#work">view work</a>
              <a href="#contact">let’s talk</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
