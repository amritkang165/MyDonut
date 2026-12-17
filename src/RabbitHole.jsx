import * as l from "react";
import * as u from "react/jsx-runtime";
const Ue = (...args) => args.filter(Boolean).join(" ");
var We =
    () =>
    ({ to: e, hash: t }) => {
      window.location.assign(e + (t ? `#` + t : ``));
    },
  Ge = `/images/story/amrit-chess.webp`,
  Ke = `/images/story/rabbit-hole/camera.webp`,
  qe = `/images/story/rabbit-hole/code.webp`,
  Je = `/images/story/rabbit-hole/console.webp`,
  Ye = `/images/story/rabbit-hole/folder.webp`,
  Xe = `/images/story/rabbit-hole/headphones.webp`,
  Ze = `/images/story/amrit-mic.webp`,
  Qe = `/images/story/rabbit-hole/phone.webp`,
  $e = `/images/story/rabbit-hole/swirl.webp`,
  et = `fell-down-the-rabbit-hole`,
  tt = `climbed-out-of-the-rabbit-hole`,
  nt = [
    { src: Ge, x: 0.18, y: 0.2, size: 150 },
    { src: Ze, x: 0.78, y: 0.16, size: 170 },
    { src: Xe, x: 0.1, y: 0.62, size: 140 },
    { src: Je, x: 0.86, y: 0.52, size: 120 },
    { src: Ye, x: 0.32, y: 0.84, size: 130 },
    { src: qe, x: 0.7, y: 0.84, size: 160 },
    { src: Qe, x: 0.5, y: 0.1, size: 105 },
    { src: Ke, x: 0.92, y: 0.86, size: 130 },
  ],
  Q = (e) => (e < 0.5 ? 4 * e * e * e : 1 - (-2 * e + 2) ** 3 / 2),
  rt = (e) => Math.min(1, Math.max(0, e)),
  $ = (e, t, n) => rt((e - t) / (n - t)),
  it = (e) => {
    try {
      sessionStorage.setItem(e, `1`);
    } catch {}
  },
  at = (e) => {
    try {
      let t = sessionStorage.getItem(e) === `1`;
      return (sessionStorage.removeItem(e), t);
    } catch {
      return !1;
    }
  };
function ot() {
  let e = We(),
    t = (0, l.useRef)(null),
    [n, r] = (0, l.useState)(!1),
    [i, a] = (0, l.useState)(null);
  return (0, u.jsxs)(u.Fragment, {
    children: [
      (0, u.jsxs)(`button`, {
        ref: t,
        "aria-label": `${i ? `okay…` : n ? `you sure?` : `more rabbit holes`} → explore all work`,
        onClick: () => {
          let e = t.current;
          if (!e || i) return;
          let n = e.getBoundingClientRect();
          (a({ x: n.left + n.width / 2, y: n.top + n.height / 2 }), it(et));
        },
        onPointerEnter: () => r(!0),
        onPointerLeave: () => r(!1),
        "data-cursor": `careful, it's a deep one.`,
        className: Ue(
          `inline-flex min-w-[13.5rem] items-center justify-center gap-3 rounded-full border border-foreground px-6 py-3 text-lg transition-all duration-300`,
          i
            ? `bg-background`
            : n
              ? `-rotate-2 scale-105 bg-foreground text-background`
              : ``,
        ),
        children: [
          i ? `okay…` : n ? `you sure?` : `more rabbit holes`,
          (0, u.jsx)(`span`, {
            className: Ue(
              `transition-transform duration-300`,
              n && !i && `translate-x-1`,
            ),
            children: `→`,
          }),
        ],
      }),
      i &&
        (0, u.jsx)(dt, {
          origin: i,
          onDone: () => {
            let t = document.createElement(`div`);
            ((t.id = `rabbit-hole-curtain`),
              (t.style.cssText = `position:fixed;inset:0;z-index:300;background:#0b0b0d;pointer-events:none;transition:opacity 1s`),
              document.body.appendChild(t),
              e({ to: `/work/` }));
          },
        }),
    ],
  });
}
var st = [
    { x: 14, y: 22, r: -18, s: 1 },
    { x: 78, y: 18, r: 30, s: 0.8 },
    { x: 86, y: 70, r: -40, s: 1.1 },
    { x: 22, y: 76, r: 12, s: 0.9 },
    { x: 55, y: 86, r: 70, s: 0.7 },
  ],
  ct = `M0 20 C10 4 26 4 28 16 C30 28 14 30 14 20 C14 10 30 6 40 14 C48 20 52 10 60 8`,
  lt = Array.from({ length: 16 }, (e, t) => {
    let n = (e) => Math.abs((Math.sin(t * 91.7 + e * 47.3) * 43758.5453) % 1);
    return {
      x: n(1) * 100,
      y: n(2) * 100,
      s: 1 + n(3) * 2.4,
      d: n(4) * 1.2,
      p: 0.6 + n(5) * 1.1,
    };
  }),
  ut = 4500;
function dt({ origin: e, onDone: t }) {
  let n = (0, l.useRef)(null),
    r = (0, l.useRef)(null),
    i = (0, l.useRef)(null),
    a = (0, l.useRef)(null),
    o = (0, l.useRef)(null),
    s = (0, l.useRef)(null),
    c = (0, l.useRef)([]),
    d = (0, l.useRef)(t);
  ((d.current = t),
    (0, l.useEffect)(() => {
      let t = window.innerWidth,
        l = window.innerHeight,
        u = e.x,
        f = e.y,
        p = t < 768 ? 0.62 : 1,
        m = 0,
        h = performance.now(),
        g = (e) => {
          let _ = e - h;
          if (n.current) {
            let e = $(_, 0, 500);
            ((n.current.style.opacity = `${e * 0.6}`),
              (n.current.style.backdropFilter = `blur(${e * 3}px)`));
          }
          nt.forEach((e, n) => {
            let r = c.current[n];
            if (!r) return;
            let i = Q($(_, 60 * n, 600 + 60 * n)),
              a = $(_, 1e3 + 40 * n, 2300 + 40 * n),
              o = e.x * t,
              s = e.y * l,
              d = Math.hypot(o - u, s - f),
              m = Math.atan2(s - f, o - u),
              h = d * (1 - Q(a)),
              g = m + Q(a) * Math.PI * 2.4,
              v = Math.sin((_ + n * 300) / 380) * 8 * (1 - a),
              y = u + Math.cos(g) * h,
              b = f + Math.sin(g) * h + v,
              x = (0.6 + 0.4 * i) * (1 - 0.92 * Q(a)) * p;
            ((r.style.opacity = `${i * (1 - $(_, 2100, 2400))}`),
              (r.style.transform = `translate3d(${y - e.size / 2}px, ${b - e.size / 2}px, 0) rotate(${(n % 2 ? 1 : -1) * (8 + Q(a) * 540)}deg) scale(${x})`));
          });
          let v = Q($(_, 700, 2400)),
            y = Q($(_, 1900, 3e3)) ** 1.6,
            b = (0.5 + v * 3) * (1 + y * 14) * p,
            x = -_ / 4;
          if (
            (r.current &&
              ((r.current.style.opacity = `${$(_, 700, 1500) * (1 - $(_, 2850, 3150))}`),
              (r.current.style.transform = `translate(-63%, -47%) rotate(${x}deg) scale(${b})`)),
            i.current)
          ) {
            let e = (34 * b) / (0.72 * (Math.hypot(t, l) + 120));
            ((i.current.style.transform = `rotate(${x - 20}deg) scale(${e}, ${e * (0.74 + 0.26 * y)})`),
              (i.current.style.opacity = `${$(_, 900, 1400)}`));
          }
          (o.current &&
            (o.current.style.opacity = `${$(_, 2800, 3200) * (1 - $(_, 3800, 4150))}`),
            a.current &&
              (a.current.style.opacity = `${$(_, 3e3, 3300) * (1 - $(_, 3650, 3900))}`),
            s.current && (s.current.style.opacity = `${$(_, 3900, 4250)}`),
            _ >= ut ? d.current() : (m = requestAnimationFrame(g)));
        };
      return ((m = requestAnimationFrame(g)), () => cancelAnimationFrame(m));
    }, [e]));
  let f =
    typeof window > `u`
      ? 2e3
      : Math.hypot(window.innerWidth, window.innerHeight) + 120;
  return (0, u.jsxs)(`div`, {
    "aria-hidden": `true`,
    className: `pointer-events-auto fixed inset-0 z-[200] overflow-hidden`,
    children: [
      (0, u.jsx)(`div`, {
        ref: n,
        className: `absolute inset-0 bg-background opacity-0`,
      }),
      nt.map((e, t) =>
        (0, u.jsx)(
          `img`,
          {
            ref: (e) => {
              c.current[t] = e;
            },
            src: e.src,
            alt: ``,
            draggable: !1,
            className: `absolute left-0 top-0 max-w-none object-contain opacity-0 [filter:drop-shadow(0_18px_22px_rgb(0_0_0/0.25))]`,
            style: { width: e.size, height: e.size },
          },
          e.src,
        ),
      ),
      (0, u.jsx)(`div`, {
        ref: i,
        className: `absolute rounded-full opacity-0 [filter:blur(6px)]`,
        style: {
          left: e.x - f * 2,
          top: e.y - f * 2,
          width: f * 4,
          height: f * 4,
          transform: `scale(0)`,
          background: `radial-gradient(closest-side, #0b0b0d 0%, #0b0b0d 36%, rgb(22 22 25) 42%, rgb(40 40 43 / 0.82) 48%, rgb(78 76 73 / 0.5) 56%, rgb(130 126 120 / 0.24) 65%, rgb(170 166 160 / 0.08) 74%, transparent 84%)`,
        },
      }),
      (0, u.jsx)(`img`, {
        ref: r,
        src: $e,
        alt: ``,
        className: `absolute origin-[63%_47%] w-[360px] max-w-none opacity-0 [mask-image:radial-gradient(closest-side,black_55%,transparent_100%)]`,
        style: { left: e.x, top: e.y },
      }),
      (0, u.jsxs)(`div`, {
        ref: o,
        className: `absolute inset-0 opacity-0`,
        children: [
          st.map((e, t) =>
            (0, u.jsx)(
              `svg`,
              {
                viewBox: `-2 0 64 34`,
                className: `animate-star-flicker absolute w-16 text-white/50`,
                style: {
                  left: `${e.x}%`,
                  top: `${e.y}%`,
                  rotate: `${e.r}deg`,
                  scale: `${e.s}`,
                  animationDelay: `${t * 0.3}s`,
                  animationDuration: `1.8s`,
                },
                children: (0, u.jsx)(`path`, {
                  d: ct,
                  fill: `none`,
                  stroke: `currentColor`,
                  strokeWidth: `1.4`,
                  strokeLinecap: `round`,
                }),
              },
              `c${t}`,
            ),
          ),
          lt.map((e, t) =>
            (0, u.jsx)(
              `span`,
              {
                className: `animate-star-flicker absolute rounded-full bg-white`,
                style: {
                  left: `${e.x}%`,
                  top: `${e.y}%`,
                  width: e.s,
                  height: e.s,
                  animationDelay: `${e.d}s`,
                  animationDuration: `${e.p}s`,
                  boxShadow:
                    e.s > 2 ? `0 0 6px 1px rgba(255,255,255,0.6)` : void 0,
                },
              },
              t,
            ),
          ),
        ],
      }),
      (0, u.jsxs)(`p`, {
        ref: a,
        className: `absolute inset-x-0 top-1/2 -translate-y-1/2 text-center font-hand text-4xl leading-tight text-white opacity-0`,
        children: [`down`, (0, u.jsx)(`br`, {}), `\xA0\xA0we go.`],
      }),
      (0, u.jsxs)(`div`, {
        ref: s,
        className: `absolute inset-x-0 top-1/2 -translate-y-1/2 text-center text-white opacity-0`,
        children: [
          (0, u.jsx)(`p`, {
            className: `font-serif text-6xl`,
            children: `you fell in.`,
          }),
          (0, u.jsx)(`p`, {
            className: `mt-2 font-hand text-2xl tracking-wide text-white/80`,
            children: `here's the rest.`,
          }),
        ],
      }),
    ],
  });
}
function ft() {
  return (
    (0, l.useEffect)(() => {
      if (!at(`fell-down-the-rabbit-hole`)) return;
      let e = document.createElement(`div`);
      ((e.id = `rabbit-hole-curtain`),
        e.setAttribute(`aria-hidden`, `true`),
        (e.style.cssText = `position:fixed;inset:0;z-index:300;background:#0b0b0d;pointer-events:none;transition:opacity 1s`),
        document.body.appendChild(e),
        window.scrollTo(0, 0));
      let t = [80, 200, 380].map((e) =>
          window.setTimeout(() => window.scrollTo(0, 0), e),
        ),
        n = window.setTimeout(() => {
          (window.scrollTo(0, 0), (e.style.opacity = `0`));
        }, 480),
        r = window.setTimeout(() => e.remove(), 1600);
      return () => {
        (t.forEach((e) => window.clearTimeout(e)),
          window.clearTimeout(n),
          window.clearTimeout(r),
          e.remove());
      };
    }, []),
    null
  );
}
function pt({ className: e, children: t }) {
  let n = We(),
    r = (0, l.useRef)(null),
    [i, a] = (0, l.useState)(null);
  return (0, u.jsxs)(u.Fragment, {
    children: [
      (0, u.jsx)(`button`, {
        ref: r,
        className: e,
        onClick: () => {
          i ||
            (a({ x: window.innerWidth / 2, y: window.innerHeight / 2 }),
            it(tt));
        },
        children: t,
      }),
      i &&
        (0, u.jsx)(ht, {
          origin: i,
          onDone: () => void n({ to: `/`, hash: `work` }),
        }),
    ],
  });
}
var mt = 1900;
function ht({ origin: e, onDone: t }) {
  let n = (0, l.useRef)(null),
    r = (0, l.useRef)(null),
    i = (0, l.useRef)([]),
    a = (0, l.useRef)(t);
  ((a.current = t),
    (0, l.useEffect)(() => {
      let t = window.innerWidth,
        o = window.innerHeight,
        s = t < 768 ? 0.62 : 1,
        c = 0,
        l = performance.now(),
        u = (d) => {
          let f = d - l,
            p = Q($(f, 0, 1300)),
            m = Q($(f, 700, 1700)) ** 1.6,
            h = (1 + p * 3) * (1 + m * 14) * s,
            g = f / 4;
          if (
            (n.current &&
              ((n.current.style.opacity = `${$(f, 0, 300) * (1 - $(f, 1500, 1800)) * 0.6}`),
              (n.current.style.transform = `translate(-63%, -47%) rotate(${g}deg) scale(${h})`)),
            nt.forEach((n, r) => {
              let a = i.current[r];
              if (!a) return;
              let c = Q($(f, 100 + 30 * r, 1200 + 30 * r)),
                l = n.x * t,
                u = n.y * o,
                d = Math.hypot(l - e.x, u - e.y),
                p = Math.atan2(u - e.y, l - e.x),
                m = d * c,
                h = p - (1 - c) * Math.PI * 1.6,
                g = e.x + Math.cos(h) * m,
                _ = e.y + Math.sin(h) * m;
              ((a.style.opacity = `${$(f, 100, 300) * (1 - $(f, 1500, 1850))}`),
                (a.style.transform = `translate3d(${g - n.size / 2}px, ${_ - n.size / 2}px, 0) rotate(${(1 - c) * 360}deg) scale(${(0.1 + 0.9 * c) * s})`));
            }),
            r.current)
          ) {
            let e = (34 * h) / (0.72 * (Math.hypot(t, o) + 120));
            ((r.current.style.opacity = `${$(f, 250, 650)}`),
              (r.current.style.transform = `rotate(${g - 20}deg) scale(${e}, ${e * (0.74 + 0.26 * m)})`));
          }
          f >= mt ? a.current() : (c = requestAnimationFrame(u));
        };
      return ((c = requestAnimationFrame(u)), () => cancelAnimationFrame(c));
    }, [e]));
  let o =
    typeof window > `u`
      ? 2e3
      : Math.hypot(window.innerWidth, window.innerHeight) + 120;
  return (0, u.jsxs)(`div`, {
    "aria-hidden": `true`,
    className: `pointer-events-auto fixed inset-0 z-[200] overflow-hidden bg-[#0b0b0d]/0`,
    children: [
      (0, u.jsx)(`div`, {
        ref: r,
        className: `absolute rounded-full opacity-0 [filter:blur(6px)]`,
        style: {
          left: e.x - o * 2,
          top: e.y - o * 2,
          width: o * 4,
          height: o * 4,
          transform: `scale(0)`,
          background: `radial-gradient(closest-side, var(--background) 0%, var(--background) 36%, color-mix(in oklch, var(--background) 85%, transparent) 44%, color-mix(in oklch, var(--background) 50%, transparent) 54%, color-mix(in oklch, var(--background) 22%, transparent) 64%, color-mix(in oklch, var(--background) 6%, transparent) 74%, transparent 84%)`,
        },
      }),
      (0, u.jsx)(`img`, {
        ref: n,
        src: $e,
        alt: ``,
        className: `absolute origin-[63%_47%] w-[360px] max-w-none opacity-0 invert [mask-image:radial-gradient(closest-side,black_55%,transparent_100%)]`,
        style: { left: e.x, top: e.y },
      }),
      nt.map((e, t) =>
        (0, u.jsx)(
          `img`,
          {
            ref: (e) => {
              i.current[t] = e;
            },
            src: e.src,
            alt: ``,
            draggable: !1,
            className: `absolute left-0 top-0 max-w-none object-contain opacity-0`,
            style: { width: e.size, height: e.size },
          },
          e.src,
        ),
      ),
    ],
  });
}
export { ot as Enter, pt as Return, ft as Arrival, at as consumeFlag };
