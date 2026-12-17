import { github } from "./workArchive.js";
import * as g from "react/jsx-runtime";
import * as _ from "react";
import { ArrowRight as p, X as h, ArrowUpRight as n } from "lucide-react";
import { Return as a, Arrival as o } from "./RabbitHole.jsx";
import { layout as t, identity as l } from "./storyProfile.js";
const r = (e) => e.tags,
  s = (e) => e,
  i = (...args) => args.filter(Boolean).join(" ");
const v = ({ to: e, ...t }) => (0, g.jsx)(`a`, { href: e, ...t }),
  y = `/images/story/amrit-kathak.webp`,
  b = `/images/story/amrit-mic.webp`,
  x = `/images/story/amrit-chess.webp`,
  S = `/images/story/amrit-mic.webp`,
  C = `/images/story/obj3d-keys.webp`,
  w = `/images/story/amrit-kathak.webp`,
  T = `/images/story/amrit-portrait.webp`,
  E = (e) =>
    e.map((e, t) => ({
      title: e.name,
      tags: r(e),
      blurb: e.description,
      long: e.spotlight || e.description,
      object: [b, C, S, y, x][t % 5],
      shot: e.image ? s(e.image) : void 0,
      shotAlt: e.imageAlt,
      live: e.live,
      codeLabel: e.codeLabel || "source code",
      code: e.repository,
    })),
  D = [`All`, `Team projects`, `Personal projects`, `Repositories`, `Merged PRs`, `Engineering`, `Events`, `Community`, `Hackathons`],
  O = (e) => {
    let t = Math.sin(e * 12.9898 + 78.233) * 43758.5453;
    return t - Math.floor(t);
  },
  k = Array.from({ length: 32 }, (e, t) => ({
    x: O(t * 4 + 1) * 100,
    y: O(t * 4 + 2) * 100,
    s: 1 + O(t * 4 + 3) * 2,
    d: O(t * 4 + 4) * 4,
  }));
function A({ count: e = k.length }) {
  return (0, g.jsx)(`div`, {
    "aria-hidden": `true`,
    className: `pointer-events-none absolute inset-0 overflow-hidden`,
    children: k.slice(0, e).map((e, t) =>
      (0, g.jsx)(
        `span`,
        {
          className: `animate-twinkle-rare absolute rounded-full bg-white`,
          style: {
            left: `${e.x}%`,
            top: `${e.y}%`,
            width: e.s,
            height: e.s,
            animationDelay: `${e.d * 2}s`,
            animationDuration: `${6 + e.d * 1.5}s`,
          },
        },
        t,
      ),
    ),
  });
}
function j({ className: e }) {
  return (0, g.jsx)(`svg`, {
    "aria-hidden": `true`,
    viewBox: `0 0 24 24`,
    className: i(`absolute h-5 w-5 text-white/80`, e),
    children: (0, g.jsx)(`path`, {
      d: `M12 1 C13 9 15 11 23 12 C15 13 13 15 12 23 C11 15 9 13 1 12 C9 11 11 9 12 1Z`,
      fill: `currentColor`,
    }),
  });
}
function M({ projectRecords: e }) {
  let r = E(e),
    [s, c] = (0, _.useState)(`All`),
    [query, setQuery] = (0, _.useState)(``),
    [u, d] = (0, _.useState)(null),
    [f, p] = (0, _.useState)(!1),
    m = r
      .map((e, t) => ({ p: e, i: t }))
      .filter(({ p: e }) => (s === `All` || e.tags.includes(s)) && `${e.title} ${e.blurb} ${e.tags.join(" ")}`.toLowerCase().includes(query.toLowerCase().trim()));
  return (
    (0, _.useEffect)(() => {
      window.scrollTo(0, 0);
      let e = document.body.style.background;
      return (
        (document.body.style.background = `#0b0b0d`),
        () => {
          document.body.style.background = e;
        }
      );
    }, []),
    (0, g.jsxs)(`div`, {
      className: `dark-page relative min-h-screen overflow-hidden bg-[#0b0b0d] text-white`,
      children: [
        (0, g.jsx)(o, {}),
        (0, g.jsxs)(`header`, {
          className: `fixed inset-x-0 top-0 z-50 flex items-center justify-between bg-[#0b0b0d]/95 px-5 py-5 sm:px-8 sm:py-7`,
          children: [
            (0, g.jsx)(v, {
              to: `/`,
              className: `font-serif text-3xl font-medium`,
              children: l.name.split(` `)[0],
            }),
            (0, g.jsxs)(`nav`, {
              "aria-label": `Main navigation`,
              className: `hidden items-center gap-7 text-sm font-medium text-white/80 md:flex`,
              children: [
                t.navigation
                  .filter((e) => e.primary)
                  .map((e) =>
                    (0, g.jsx)(
                      `a`,
                      {
                        href: e.href,
                        "aria-current": e.href === `/work/` ? `page` : void 0,
                        className:
                          e.href === `/work/`
                            ? `text-white underline underline-offset-8`
                            : `hover:text-white`,
                        children: e.label,
                      },
                      e.href,
                    ),
                  ),
                (0, g.jsxs)(`details`, {
                  className: `story-more`,
                  children: [
                    (0, g.jsx)(`summary`, { children: `more` }),
                    (0, g.jsx)(`nav`, {
                      "aria-label": `More pages`,
                      children: t.navigation
                        .filter((e) => !e.primary)
                        .map((e) =>
                          (0, g.jsx)(
                            `a`,
                            { href: e.href, children: e.label },
                            e.href,
                          ),
                        ),
                    }),
                  ],
                }),
                (0, g.jsx)(`a`, {
                  href: `mailto:${l.email}`,
                  className: `hover:text-white`,
                  children: `let’s talk`,
                }),
              ],
            }),
            (0, g.jsx)(`button`, {
              type: `button`,
              "aria-expanded": f,
              "aria-controls": `work-mobile-navigation`,
              onClick: () => p(!f),
              className: `min-h-11 px-2 text-sm font-medium md:hidden`,
              children: f ? `close −` : `menu +`,
            }),
            f &&
              (0, g.jsxs)(`nav`, {
                id: `work-mobile-navigation`,
                "aria-label": `Mobile navigation`,
                className: `absolute inset-x-4 top-20 grid max-h-[calc(100svh-7rem)] grid-cols-2 gap-1 overflow-y-auto border border-white/20 bg-[#0b0b0d] p-3 text-sm md:hidden`,
                children: [
                  t.navigation.map((e) =>
                    (0, g.jsx)(
                      `a`,
                      {
                        href: e.href,
                        onClick: () => p(!1),
                        "aria-current": e.href === `/work/` ? `page` : void 0,
                        className: `flex min-h-11 items-center p-3`,
                        children: e.label,
                      },
                      e.href,
                    ),
                  ),
                  (0, g.jsx)(`a`, {
                    href: `/`,
                    className: `flex min-h-11 items-center p-3`,
                    children: `home ↑`,
                  }),
                ],
              }),
          ],
        }),
        (0, g.jsxs)(`section`, {
          className: `relative grid min-h-[100svh] place-items-center px-5`,
          children: [
            (0, g.jsx)(A, {}),
            (0, g.jsx)(`img`, {
              src: w,
              alt: ``,
              "aria-hidden": `true`,
              draggable: !1,
              className: `pointer-events-none absolute bottom-0 right-0 w-[110vw] max-w-none translate-x-[8%] translate-y-[38%] md:w-[52vw] md:translate-x-[6%] md:translate-y-[30%] [mask-image:linear-gradient(to_top,black_60%,transparent)]`,
            }),
            (0, g.jsx)(`svg`, {
              "aria-hidden": `true`,
              className: `pointer-events-none absolute inset-0 h-full w-full`,
              viewBox: `0 0 1000 1000`,
              preserveAspectRatio: `none`,
              children: (0, g.jsx)(`path`, {
                d: `M-20 300 C120 200 180 420 260 470 C340 520 300 640 420 680 C560 730 700 620 780 700 C860 780 900 860 1020 820`,
                fill: `none`,
                stroke: `white`,
                strokeOpacity: `.55`,
                strokeWidth: `1.4`,
                vectorEffect: `non-scaling-stroke`,
              }),
            }),
            (0, g.jsx)(`img`, {
              src: T,
              alt: `Amrit floating into the project directory`,
              draggable: !1,
              className: `animate-float-object absolute left-[6%] top-[14%] w-[25vw] max-w-[240px] md:left-[8%] md:top-[30%] md:w-[18vw]`,
            }),
            (0, g.jsxs)(`div`, {
              className: `absolute left-6 top-[44%] md:left-[36vw] md:top-[20vh]`,
              children: [
                (0, g.jsx)(`h2`, {
                  className: `font-serif text-[clamp(3.2rem,6.5vw,6.5rem)] leading-none`,
                  children: `you fell in.`,
                }),
                (0, g.jsx)(`p`, {
                  className: `mt-4 font-hand text-[clamp(1.3rem,1.9vw,1.8rem)] tracking-wide text-white/80`,
                  children: `the things I build, contribute to, and organize.`,
                }),
              ],
            }),
            (0, g.jsxs)(`p`, {
              className: `absolute bottom-[12%] left-[30%] hidden -rotate-6 font-hand text-xl leading-snug tracking-wide text-white/80 md:block`,
              children: [
                `native apps.`,
                (0, g.jsx)(`br`, {}),
                `team prototypes.`,
                (0, g.jsx)(`br`, {}),
                `honest boundaries.`,
                (0, g.jsx)(`br`, {}),
                `source included.`,
              ],
            }),
            (0, g.jsx)(j, { className: `left-[12%] top-[18%]` }),
            (0, g.jsx)(j, { className: `right-[30%] top-[24%] h-4 w-4` }),
            (0, g.jsx)(j, { className: `bottom-[26%] right-[44%] h-3 w-3` }),
            (0, g.jsx)(j, { className: `left-[46%] top-[70%] h-4 w-4` }),
          ],
        }),
        (0, g.jsxs)(`section`, {
          className: `relative mx-auto max-w-[1300px] px-5 pb-28 pt-24 sm:px-8`,
          children: [
            (0, g.jsx)(A, {}),
            (0, g.jsxs)(`div`, {
              className: `relative flex items-end gap-4`,
              children: [
                (0, g.jsx)(`h2`, {
                  className: `font-serif text-[clamp(3rem,6vw,5.5rem)] leading-none`,
                  children: `all work.`,
                }),
                (0, g.jsx)(`svg`, {
                  "aria-hidden": `true`,
                  viewBox: `0 0 60 60`,
                  className: `animate-spin-slow mb-3 h-14 w-14 text-white/70`,
                  children: (0, g.jsx)(`path`, {
                    d: `M30 30 m0 -2 a2 2 0 1 1 -2 3 a6 6 0 1 1 9 -6 a11 11 0 1 1 -18 6 a17 17 0 1 1 28 -12`,
                    fill: `none`,
                    stroke: `currentColor`,
                    strokeWidth: `1.6`,
                    strokeLinecap: `round`,
                  }),
                }),
              ],
            }),
            (0, g.jsxs)(`p`, {
              className: `relative mt-6 max-w-2xl text-sm leading-relaxed text-white/75`,
              children: [
                `${github.repositories.length} public repositories, ${github.mergedPullRequests.length} merged pull requests, and my engineering, community, and event work. GitHub snapshot: ${github.updatedAt}. The PR total includes my own repositories and upstream contributions.`,
              ],
            }),
            (0, g.jsx)(`div`, {
              className: `relative mt-8 flex flex-wrap gap-2`,
              "aria-label": `Filter work`,
              children: D.map((e) =>
                (0, g.jsx)(
                  `button`,
                  {
                    "aria-pressed": s === e,
                    onClick: () => c(e),
                    className: i(
                      `rounded-full border px-4 py-2 text-sm transition-colors`,
                      s === e
                        ? `border-white bg-white text-[#0b0b0d]`
                        : `border-white/20 text-white/80 hover:border-white/60`,
                    ),
                    children: e,
                  },
                  e,
                ),
              ),
            }),
            <div style={{ position: "relative", marginTop: "1.5rem" }}>
              <label htmlFor="work-search">Search all work</label>
              <input id="work-search" type="search" value={query}
                onChange={event => setQuery(event.target.value)}
                placeholder="Project, repository, contribution, or role"
                style={{ display: "block", marginTop: 8, padding: "12px 16px", width: "100%", maxWidth: 600, border: "1px solid #ffffff55", borderRadius: 12, background: "#171719", color: "white" }} />
              <p role="status" style={{ marginTop: 12, color: "#bbb" }}>{m.length} entries{m.length === 0 ? " — try another search or filter." : ""}</p>
            </div>,
            (0, g.jsx)(`div`, {
              className: `relative mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4`,
              children: m.map(({ p: e, i: t }) =>
                (0, g.jsxs)(
                  `button`,
                  {
                    "data-project-card": e.title,
                    onClick: () => d(t),
                    className: `group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] text-left transition-all duration-300 hover:-translate-y-1 hover:border-white/30 hover:bg-white/[0.07]`,
                    children: [
                      e.tags.includes("Merged PRs") || e.tags.includes("Repositories") ? null : (0, g.jsx)(N, { p: e }),
                      (0, g.jsxs)(`div`, {
                        className: `min-w-0 p-4 pr-10 sm:p-5 sm:pr-10`,
                        children: [
                          (0, g.jsx)(`p`, {
                            className: `text-lg font-medium`,
                            style: { overflowWrap: "anywhere" },
                            children: e.title,
                          }),
                          (0, g.jsx)(`p`, {
                            className: `mt-1 text-sm leading-snug text-white/60`,
                            children: e.blurb,
                          }),
                        ],
                      }),
                      (0, g.jsx)(n, {
                        className: `absolute bottom-5 right-4 h-4 w-4 text-white/50 transition-colors group-hover:text-white`,
                      }),
                    ],
                  },
                  e.title,
                ),
              ),
            }),
          ],
        }),
        (0, g.jsxs)(`footer`, {
          className: `relative mx-auto flex max-w-[1300px] flex-wrap items-center justify-between gap-6 border-t border-white/10 px-5 py-10 sm:px-8`,
          children: [
            (0, g.jsxs)(`p`, {
              className: `font-serif text-3xl`,
              children: [
                `still more on`,
                ` `,
                (0, g.jsx)(`a`, {
                  href: l.github,
                  target: `_blank`,
                  rel: `noreferrer`,
                  className: `italic underline-offset-8 hover:underline`,
                  children: `github ↗`,
                }),
              ],
            }),
            (0, g.jsx)(a, {
              className: `rounded-full border border-white/60 px-6 py-3 text-white transition-colors hover:bg-white hover:text-[#0b0b0d]`,
              children: `climb back out ↑`,
            }),
          ],
        }),
        u !== null &&
          (0, g.jsx)(P, {
            index: u,
            p: r[u],
            onClose: () => d(null),
            onMove: (e) => d((u + e + r.length) % r.length),
          }),
      ],
    })
  );
}
function N({ p: e, big: t = !1 }) {
  return e.shot
    ? (0, g.jsx)(`img`, {
        src: e.shot,
        alt: e.shotAlt ?? `${e.title} project preview`,
        draggable: !1,
        className: `aspect-[16/10] w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]`,
      })
    : (0, g.jsxs)(`div`, {
        className: `relative grid aspect-[16/10] w-full place-items-center overflow-hidden bg-white/[0.03]`,
        children: [
          (0, g.jsx)(`svg`, {
            "aria-hidden": `true`,
            viewBox: `0 0 200 125`,
            className: `absolute inset-0 h-full w-full text-white/15 transition-colors duration-500 group-hover:text-white/30`,
            children: (0, g.jsx)(`path`, {
              d: `M-10 95 C40 15 70 120 100 60 C120 20 160 35 130 78 C110 105 70 70 110 52 C150 35 170 105 215 50`,
              fill: `none`,
              stroke: `currentColor`,
              strokeWidth: `2`,
              strokeLinecap: `round`,
            }),
          }),
          (0, g.jsx)(`span`, {
            className: i(`relative font-serif`, t ? `text-6xl` : `text-3xl`),
            children: e.title,
          }),
        ],
      });
}
function P({ index: e, p: t, onClose: r, onMove: i }) {
  let a = (0, _.useRef)(null),
    o = (0, _.useRef)(null);
  return (
    (0, _.useEffect)(() => {
      let e = document.activeElement,
        t = document.documentElement.style.overflow,
        n = Array.from(a.current?.parentElement?.children ?? []).filter(
          (e) => e instanceof HTMLElement && e !== a.current,
        ),
        r = n.map((e) => e.inert);
      return (
        n.forEach((e) => {
          e.inert = !0;
        }),
        (document.documentElement.style.overflow = `hidden`),
        o.current?.focus(),
        () => {
          (n.forEach((e, t) => {
            e.inert = r[t];
          }),
            (document.documentElement.style.overflow = t),
            e?.focus({ preventScroll: !0 }));
        }
      );
    }, []),
    (0, _.useEffect)(() => {
      let e = (e) => {
        if (
          (e.key === `Escape` && r(),
          e.key === `ArrowRight` && i(1),
          e.key === `ArrowLeft` && i(-1),
          e.key === `Tab`)
        ) {
          let t = a.current?.querySelectorAll(
            `a[href], button:not([disabled])`,
          );
          if (!t?.length) return;
          let n = t[0],
            r = t[t.length - 1];
          e.shiftKey && document.activeElement === n
            ? (e.preventDefault(), r.focus())
            : !e.shiftKey &&
              document.activeElement === r &&
              (e.preventDefault(), n.focus());
        }
      };
      return (
        window.addEventListener(`keydown`, e),
        () => {
          window.removeEventListener(`keydown`, e);
        }
      );
    }, [r, i]),
    (0, g.jsxs)(`div`, {
      ref: a,
      role: `dialog`,
      "aria-modal": `true`,
      "aria-label": t.title,
      className: `fixed inset-0 z-[150] overflow-y-auto bg-[#0b0b0d]/95 backdrop-blur-sm`,
      onClick: r,
      children: [
        (0, g.jsx)(A, { count: 0 }),
        (0, g.jsxs)(
          `div`,
          {
            className: `animate-reveal relative mx-auto grid min-h-full max-w-[1300px] items-center gap-10 px-5 py-24 sm:px-8 md:grid-cols-[1fr_1.1fr]`,
            onClick: (e) => e.stopPropagation(),
            children: [
              (0, g.jsxs)(`div`, {
                children: [
                  (0, g.jsxs)(`p`, {
                    className: `text-xs tracking-wide text-white/75`,
                    children: [
                      String(e + 1).padStart(2, `0`),
                      ` / `,
                      t.tags.join(` · `),
                    ],
                  }),
                  (0, g.jsx)(`h3`, {
                    className: `mt-2 font-serif text-[clamp(3rem,6vw,5.5rem)] leading-none`,
                    children: t.title,
                  }),
                  (0, g.jsx)(`p`, {
                    className: `mt-5 max-w-md text-lg leading-relaxed text-white/75`,
                    children: t.long,
                  }),
                  (0, g.jsxs)(`div`, {
                    className: `mt-8 flex flex-wrap gap-3`,
                    children: [
                      t.live &&
                        (0, g.jsxs)(`a`, {
                          href: t.live,
                          target: `_blank`,
                          rel: `noreferrer`,
                          className: `inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-[#0b0b0d] transition-opacity hover:opacity-85`,
                          children: [
                            `read the story `,
                            (0, g.jsx)(p, { className: `h-4 w-4` }),
                          ],
                        }),
                      t.code &&
                        (0, g.jsxs)(`a`, {
                          href: t.code,
                          target: `_blank`,
                          rel: `noreferrer`,
                          className: `inline-flex items-center gap-2 rounded-full border border-white/40 px-5 py-2.5 transition-colors hover:bg-white/10`,
                          children: [
                            t.codeLabel + ` `,
                            (0, g.jsx)(n, { className: `h-4 w-4` }),
                          ],
                        }),
                      t.npm &&
                        (0, g.jsxs)(`a`, {
                          href: t.npm,
                          target: `_blank`,
                          rel: `noreferrer`,
                          className: `inline-flex items-center gap-2 rounded-full border border-white/40 px-5 py-2.5 transition-colors hover:bg-white/10`,
                          children: [
                            `npm `,
                            (0, g.jsx)(n, { className: `h-4 w-4` }),
                          ],
                        }),
                    ],
                  }),
                  (0, g.jsx)(`div`, {
                    className: `mt-6 flex flex-wrap gap-2`,
                    children: t.tags.map((e) =>
                      (0, g.jsx)(
                        `span`,
                        {
                          className: `rounded-full border border-white/15 px-3 py-1 text-xs text-white/60`,
                          children: e,
                        },
                        e,
                      ),
                    ),
                  }),
                ],
              }),
              (0, g.jsxs)(`div`, {
                className: `relative`,
                children: [
                  (0, g.jsx)(`div`, {
                    className: `overflow-hidden rounded-xl border border-white/10 shadow-2xl`,
                    children: (0, g.jsx)(N, { p: t, big: !0 }),
                  }),
                  (0, g.jsx)(j, { className: `-right-2 -top-6` }),
                ],
              }),
            ],
          },
          e,
        ),
        (0, g.jsx)(`button`, {
          ref: o,
          onClick: r,
          "aria-label": `Close`,
          className: `fixed right-5 top-5 grid h-11 w-11 place-items-center rounded-full border border-white/20 text-white hover:bg-white/10 sm:right-8 sm:top-7`,
          children: (0, g.jsx)(h, { className: `h-5 w-5` }),
        }),
        (0, g.jsxs)(`div`, {
          className: `fixed inset-x-0 bottom-6 flex justify-center gap-3`,
          onClick: (e) => e.stopPropagation(),
          children: [
            (0, g.jsx)(`button`, {
              onClick: () => i(-1),
              className: `rounded-full border border-white/20 px-4 py-2 text-sm text-white/80 hover:bg-white/10`,
              children: `← prev`,
            }),
            (0, g.jsx)(`button`, {
              onClick: () => i(1),
              className: `rounded-full border border-white/20 px-4 py-2 text-sm text-white/80 hover:bg-white/10`,
              children: `next →`,
            }),
          ],
        }),
      ],
    })
  );
}
export { M as default };
