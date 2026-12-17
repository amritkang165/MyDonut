import "./achievement-scenes.css";
// Portfolio story adapted from the browser build of muneer320.tech.
import * as w from "react";
import * as y from "react/jsx-runtime";
import { ArrowUpRight as a, ArrowDown as h, FileText as _ } from "lucide-react";
import {
  identity as n,
  layout as i,
  chapters as v,
  achievements,
} from "./storyProfile.js";
const c = (...values) => values.flat(Infinity).filter(Boolean).join(" "),
  l = c,
  u = (path) => path,
  r = consumeFlag,
  s = (project) => project.tags;
import { Enter as o, consumeFlag } from "./RabbitHole.jsx";
function ShareMenu() {
  const [feedback, setFeedback] = w.useState("");
  const address = location.origin + "/";
  async function copy() {
    try {
      await navigator.clipboard.writeText(address);
      setFeedback("Copied.");
    } catch {
      setFeedback(address);
    }
  }
  return (
    <details className="share-menu">
      <summary>Share ↗</summary>
      <div className="share-panel">
        <button onClick={copy}>Copy link</button>
        <a
          href={
            "mailto:?subject=Amrit%20Kang&body=" + encodeURIComponent(address)
          }
        >
          Send by email
        </a>
        <p className="share-status" role="status">
          {feedback}
        </p>
      </div>
    </details>
  );
}
function b({ items: e }) {
  return e.length
    ? (0, y.jsxs)(`section`, {
        "data-analytics-section": `opensource`,
        id: "open-source",
        className: `story-upstream`,
        "aria-labelledby": `story-upstream-heading`,
        children: [
          (0, y.jsx)(`div`, {
            className: `story-upstream-branch`,
            "aria-hidden": `true`,
            children: (0, y.jsxs)(`svg`, {
              viewBox: `0 0 70 210`,
              fill: `none`,
              children: [
                (0, y.jsx)(`path`, {
                  d: `M14 0v65c0 25 42 17 42 47v35c0 28-42 17-42 48v15`,
                }),
                (0, y.jsx)(`path`, {
                  d: `M14 65v130`,
                  className: `upstream-dashed`,
                }),
                (0, y.jsx)(`circle`, { cx: `14`, cy: `65`, r: `5` }),
                (0, y.jsx)(`circle`, { cx: `56`, cy: `129`, r: `5` }),
                (0, y.jsx)(`circle`, { cx: `14`, cy: `195`, r: `5` }),
              ],
            }),
          }),
          (0, y.jsxs)(`div`, {
            className: `story-upstream-intro`,
            children: [
              (0, y.jsx)(`p`, {
                className: `story-upstream-label`,
                children: `another branch of the work`,
              }),
              (0, y.jsxs)(`h2`, {
                id: `story-upstream-heading`,
                children: [
                  `some fixes travel`,
                  (0, y.jsx)(`br`, {}),
                  (0, y.jsx)(`em`, { children: `further than my own repo.` }),
                ],
              }),
              (0, y.jsx)(`p`, {
                children: `I build my own tools. I also work on the ones other people depend on. These patches made it through review and back upstream.`,
              }),
              (0, y.jsx)(`a`, {
                className: `story-upstream-link`,
                href: "/opensource/",
                children: `see more contributions ↗`,
              }),
            ],
          }),
          (0, y.jsx)(`div`, {
            className: `story-upstream-patches`,
            children: e.map((e) =>
              (0, y.jsxs)(
                `a`,
                {
                  href: e.href,
                  children: [
                    (0, y.jsxs)(`span`, {
                      className: `story-upstream-project`,
                      children: [
                        (0, y.jsx)(`strong`, { children: e.organization }),
                        (0, y.jsx)(`span`, { children: e.project }),
                      ],
                    }),
                    (0, y.jsxs)(`span`, {
                      className: `story-upstream-title`,
                      children: [
                        e.title,
                        (0, y.jsx)(`span`, {
                          "aria-hidden": `true`,
                          children: ` ↗`,
                        }),
                      ],
                    }),
                  ],
                },
                e.href,
              ),
            ),
          }),
        ],
      })
    : null;
}
function x({ project: e, large: t = !1, imageWidth: n, imageHeight: r }) {
  return (0, y.jsxs)(`div`, {
    className: [`project-visual`, e.tone, `visual-${e.slug}`, t ? `large` : ``]
      .filter(Boolean)
      .join(` `),
    "aria-hidden": t ? void 0 : `true`,
    children: [
      (0, y.jsxs)(`div`, {
        className: `plate-label`,
        children: [
          (0, y.jsx)(`span`, { children: e.category }),
          (0, y.jsx)(`span`, {
            children:
              e.slug === `klicky`
                ? `01 / AUDIO`
                : e.slug === `codelines`
                  ? `02 / SOURCE`
                  : `PROJECT / ` + e.category,
          }),
        ],
      }),
      e.slug === `klicky` && e.image
        ? (0, y.jsx)(`img`, {
            className: `klicky-card-art`,
            src: u(e.image),
            alt: t ? e.imageAlt : ``,
            width: n || 1280,
            height: r || 800,
            loading: `eager`,
            decoding: `async`,
          })
        : e.image
          ? (0, y.jsxs)(`div`, {
              className: `screenshot-frame`,
              children: [
                (0, y.jsxs)(`div`, {
                  className: `window-bar`,
                  children: [
                    (0, y.jsx)(`i`, {}),
                    (0, y.jsx)(`i`, {}),
                    (0, y.jsx)(`i`, {}),
                    (0, y.jsxs)(`span`, {
                      children: [e.name, ` / project preview`],
                    }),
                  ],
                }),
                (0, y.jsx)(`img`, {
                  src: u(e.image),
                  alt: t ? e.imageAlt : ``,
                  width: n || 1280,
                  height: r || 800,
                  loading: `eager`,
                  decoding: `async`,
                }),
              ],
            })
          : e.slug === `klicky`
            ? (0, y.jsxs)(`div`, {
                className: `keyboard-art`,
                children: [
                  (0, y.jsx)(`div`, {
                    className: `sound-line`,
                    children: Array.from({ length: 37 }, (e, t) =>
                      (0, y.jsx)(`span`, { className: `wave w${t % 7}` }, t),
                    ),
                  }),
                  (0, y.jsx)(`div`, {
                    className: `key-row`,
                    children: `KLICKY`.split(``).map((e, t) =>
                      (0, y.jsx)(
                        `span`,
                        {
                          className: t === 3 ? `key orange` : `key`,
                          children: e,
                        },
                        t,
                      ),
                    ),
                  }),
                  (0, y.jsxs)(`div`, {
                    className: `key-row small`,
                    children: [
                      (0, y.jsx)(`span`, {
                        className: `key`,
                        children: `ctrl`,
                      }),
                      (0, y.jsx)(`span`, {
                        className: `key space`,
                        children: `prepared audio. instant feedback.`,
                      }),
                      (0, y.jsx)(`span`, { className: `key`, children: `↵` }),
                    ],
                  }),
                  (0, y.jsx)(`p`, {
                    className: `visual-caption`,
                    children: `NATIVE INPUT → RUST DAEMON → SOUND`,
                  }),
                ],
              })
            : (0, y.jsxs)(`div`, {
                className: `code-art`,
                children: [
                  (0, y.jsx)(`span`, {
                    className: `code-command`,
                    children: `$ codelines .`,
                  }),
                  (0, y.jsxs)(`div`, {
                    className: `code-bars`,
                    children: [
                      (0, y.jsxs)(`div`, {
                        children: [
                          (0, y.jsx)(`span`, { children: `Python` }),
                          (0, y.jsx)(`b`, { className: `bar python` }),
                        ],
                      }),
                      (0, y.jsxs)(`div`, {
                        children: [
                          (0, y.jsx)(`span`, { children: `TypeScript` }),
                          (0, y.jsx)(`b`, { className: `bar typescript` }),
                        ],
                      }),
                      (0, y.jsxs)(`div`, {
                        children: [
                          (0, y.jsx)(`span`, { children: `Rust` }),
                          (0, y.jsx)(`b`, { className: `bar rust` }),
                        ],
                      }),
                      (0, y.jsxs)(`div`, {
                        children: [
                          (0, y.jsx)(`span`, { children: `Go` }),
                          (0, y.jsx)(`b`, { className: `bar go` }),
                        ],
                      }),
                    ],
                  }),
                  (0, y.jsx)(`span`, {
                    className: `visual-caption`,
                    children: `ILLUSTRATION · NOT REPOSITORY METRICS`,
                  }),
                ],
              }),
      (0, y.jsxs)(`span`, {
        className: `plate-corner`,
        children: [e.name, (0, y.jsx)(`span`, { children: `↗` })],
      }),
    ],
  });
}
function S(e, t, n, r = 10, i = 48) {
  let a = [],
    o = 0;
  for (let s of e) {
    let e = s[n === `x` ? 0 : 1] * r,
      c = t.lengths[Math.min(o * i, t.lengths.length - 1)] ?? 0;
    for (; a.length > 1 && e <= a[a.length - 1].axis;) a.pop();
    ((!a.length || e > a[0].axis) && a.push({ axis: e, length: c }),
      (o += s[2] ? 5 : 1));
  }
  return (
    a.length || a.push({ axis: 0, length: 0 }),
    a.length < 2 &&
      a.push({ axis: a[0].axis + Math.max(1, t.total), length: t.total }),
    (a[0].length = 0),
    (a[a.length - 1].length = t.total),
    a
  );
}
function C(e, t) {
  if (t <= e[0].axis) return 0;
  let n = e[e.length - 1];
  if (t >= n.axis) return n.length;
  let r = 0,
    i = e.length - 1;
  for (; i - r > 1;) {
    let n = (r + i) >> 1;
    e[n].axis <= t ? (r = n) : (i = n);
  }
  let a = e[r],
    o = e[i];
  return a.length + ((t - a.axis) / (o.axis - a.axis)) * (o.length - a.length);
}
function ee(e, t) {
  let n = Math.max(0, Math.min(e.total, t)),
    r = 0,
    i = e.lengths.length - 1;
  for (; i - r > 1;) {
    let t = (r + i) >> 1;
    e.lengths[t] <= n ? (r = t) : (i = t);
  }
  let a = e.lengths[i] - e.lengths[r],
    o = a > 0 ? (n - e.lengths[r]) / a : 0;
  return {
    length: n,
    x: e.xs[r] + (e.xs[i] - e.xs[r]) * o,
    y: e.ys[r] + (e.ys[i] - e.ys[r]) * o,
  };
}
var te = Object.defineProperty,
  ne = (e, t) => te(e, `name`, { value: t, configurable: !0 });
function T(e, t) {
  if (typeof e == `function`) return e(t);
  e != null && (e.current = t);
}
ne(T, `setRef`);
function re(...e) {
  return (t) => {
    let n = !1,
      r = e.map((e) => {
        let r = T(e, t);
        return (!n && typeof r == `function` && (n = !0), r);
      });
    if (n)
      return () => {
        for (let t = 0; t < r.length; t++) {
          let n = r[t];
          typeof n == `function` ? n() : T(e[t], null);
        }
      };
  };
}
ne(re, `composeRefs`);
function ie(...e) {
  return w.useCallback(re(...e), e);
}
ne(ie, `useComposedRefs`);
var ae = Object.defineProperty,
  E = (e, t) => ae(e, `name`, { value: t, configurable: !0 });
function oe(e) {
  let t = w.forwardRef((t, n) => {
    let { children: r, ...i } = t,
      a = null,
      o = !1,
      s = [];
    ((r = ge(r)),
      w.Children.forEach(r, (e) => {
        if (pe(e)) {
          o = !0;
          let t = e,
            n = `child` in t.props ? t.props.child : t.props.children;
          for (; D(n) && typeof O == `function`;) n = O(n._payload);
          ((a = ue(t, n)), s.push(a?.props?.children));
        } else s.push(e);
      }),
      a
        ? (a = w.cloneElement(a, void 0, s))
        : !o && w.Children.count(r) === 1 && w.isValidElement(r) && (a = r));
    let c = a ? fe(a) : void 0,
      l = ie(n, c);
    if (!a) {
      if (r || r === 0) throw Error(o ? ye(e) : ve(e));
      return r;
    }
    let u = de(i, a.props ?? {});
    return (a.type !== w.Fragment && (u.ref = n ? l : c), w.cloneElement(a, u));
  });
  return ((t.displayName = `${e}.Slot`), t);
}
E(oe, `createSlot`);
var se = oe(`Slot`),
  ce = Symbol.for(`radix.slottable`);
function le(e) {
  let t = E(
    (e) => (`child` in e ? e.children(e.child) : e.children),
    `Slottable`,
  );
  return ((t.displayName = `${e}.Slottable`), (t.__radixId = ce), t);
}
E(le, `createSlottable`);
var ue = E(
  (e, t) =>
    `child` in e.props
      ? w.isValidElement(t)
        ? w.cloneElement(t, void 0, e.props.children(t.props.children))
        : null
      : w.isValidElement(t)
        ? t
        : null,
  `getSlottableElementFromSlottable`,
);
function de(e, t) {
  let n = { ...t };
  for (let r in t) {
    let i = e[r],
      a = t[r];
    /^on[A-Z]/.test(r)
      ? i && a
        ? (n[r] = (...e) => {
            let t = a(...e);
            return (i(...e), t);
          })
        : i && (n[r] = i)
      : r === `style`
        ? (n[r] = { ...i, ...a })
        : r === `className`
          ? (n[r] = [i, a].filter(Boolean).join(` `))
          : r === `aria-describedby` && (n[r] = _e(a, i));
  }
  return { ...e, ...n };
}
E(de, `mergeProps`);
function fe(e) {
  let t = Object.getOwnPropertyDescriptor(e.props, `ref`)?.get,
    n = t && `isReactWarning` in t && t.isReactWarning;
  return n
    ? e.ref
    : ((t = Object.getOwnPropertyDescriptor(e, `ref`)?.get),
      (n = t && `isReactWarning` in t && t.isReactWarning),
      n ? e.props.ref : e.props.ref || e.ref);
}
E(fe, `getElementRef`);
function pe(e) {
  return (
    w.isValidElement(e) &&
    typeof e.type == `function` &&
    `__radixId` in e.type &&
    e.type.__radixId === ce
  );
}
E(pe, `isSlottable`);
var me = Symbol.for(`react.lazy`);
function D(e) {
  return (
    typeof e == `object` &&
    !!e &&
    `$$typeof` in e &&
    e.$$typeof === me &&
    `_payload` in e &&
    he(e._payload)
  );
}
E(D, `isLazyComponent`);
function he(e) {
  return typeof e == `object` && !!e && `then` in e;
}
E(he, `isPromiseLike`);
function ge(e) {
  let t = e;
  for (; D(t) && typeof O == `function`;) t = O(t._payload);
  return t;
}
E(ge, `useUnwrappedLazy`);
function _e(...e) {
  let t = new Set();
  for (let n of e)
    if (typeof n == `string`)
      for (let e of String(n).trim().split(/\s+/)) e && t.add(e);
  return t.size > 0 ? Array.from(t).join(` `) : void 0;
}
E(_e, `concatAriaDescribedby`);
var ve = E(
    (e) =>
      `${e} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`,
    `createSlotError`,
  ),
  ye = E(
    (e) =>
      `${e} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`,
    `createSlottableError`,
  ),
  O = w.use,
  be = (e) => (typeof e == `boolean` ? `${e}` : e === 0 ? `0` : e),
  xe = l,
  Se = ((e, t) => (n) => {
    if (t?.variants == null) return xe(e, n?.class, n?.className);
    let { variants: r, defaultVariants: i } = t,
      a = Object.keys(r).map((e) => {
        let t = n?.[e],
          a = i?.[e];
        if (t === null) return null;
        let o = be(t) || be(a);
        return r[e][o];
      }),
      o =
        n &&
        Object.entries(n).reduce((e, t) => {
          let [n, r] = t;
          return (r === void 0 || (e[n] = r), e);
        }, {});
    return xe(
      e,
      a,
      t?.compoundVariants?.reduce((e, t) => {
        let { class: n, className: r, ...a } = t;
        return Object.entries(a).every((e) => {
          let [t, n] = e;
          return Array.isArray(n)
            ? n.includes({ ...i, ...o }[t])
            : { ...i, ...o }[t] === n;
        })
          ? [...e, n, r]
          : e;
      }, []),
      n?.class,
      n?.className,
    );
  })(
    `inline-flex h-12 items-center justify-center border px-7 text-sm font-medium transition-[background-color,color,transform] duration-200 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50`,
    {
      variants: {
        variant: {
          default: `border-primary bg-primary text-primary-foreground hover:bg-primary/90`,
          ink: `border-foreground bg-foreground text-primary-foreground hover:-translate-y-0.5 hover:bg-foreground/85`,
          paper: `border-foreground bg-background text-foreground hover:-translate-y-0.5 hover:bg-muted`,
          filter: `h-9 rounded-full border-border bg-transparent px-4 text-muted-foreground hover:border-foreground hover:text-foreground data-[active=true]:border-foreground data-[active=true]:bg-foreground data-[active=true]:text-primary-foreground`,
          outline: `border-input bg-background text-foreground hover:bg-accent`,
          secondary: `border-secondary bg-secondary text-secondary-foreground hover:bg-secondary/80`,
          ghost: `border-transparent bg-transparent text-foreground hover:bg-accent`,
          link: `h-auto border-transparent bg-transparent px-0 text-primary underline-offset-4 hover:underline`,
          destructive: `border-destructive bg-destructive text-destructive-foreground hover:bg-destructive/90`,
        },
        size: {
          default: `h-10 px-4 py-2`,
          sm: `h-9 px-3`,
          lg: `h-11 px-8`,
          icon: `h-10 w-10 px-0`,
        },
      },
      defaultVariants: { variant: `default`, size: `default` },
    },
  ),
  k = (0, w.forwardRef)(
    ({ className: e, variant: t, size: n, asChild: r, ...i }, a) =>
      (0, y.jsx)(r ? se : `button`, {
        ref: a,
        className: c(Se({ variant: t, size: n }), e),
        ...i,
      }),
  ),
  Ce = i.images.books,
  we = `/images/story/amrit-mic.webp`,
  A = i.images.astronaut,
  Te = `/images/story/amrit-portrait.webp`,
  Ee = `/images/story/obj3d-keys.webp`,
  De = i.images.cutout,
  Oe = `/images/story/amrit-laptop-open.webp`,
  ke = n.email,
  j = { linkedin: n.linkedin, github: n.github, writing: n.dev },
  M = (e) =>
    window.dispatchEvent(new CustomEvent(`figure-open`, { detail: e })),
  N = (e, t, n = !0) => {
    (M(-1),
      window.dispatchEvent(
        new CustomEvent(`cursor-comment`, {
          detail: { id: e, text: t, fade: n },
        }),
      ));
  },
  Ae = (e) =>
    e.map((e, t) => ({
      number: String(t + 1).padStart(2, `0`),
      title: e.name,
      visual: e,
      tags: s(e),
      blurb: e.description,
      live: "/projects/" + e.slug.toLowerCase() + "/",
      code: e.repository,
    })),
  achievementSpacing = 36,
  achievementStart = 215,
  achievementWidth =
    achievements.length * achievementSpacing + achievementStart - 292,
  je = 570 + achievementWidth,
  P = je - 100,
  F = (e, t) => ({ left: `${e}vw`, top: `${t}vh` }),
  Me = 1.8,
  Ne = 537,
  Pe = 59,
  I = 474,
  Fe = 70,
  Ie = 17;
function L(e, t = 10, n = Me) {
  let r = [];
  for (let [i, a, o] of e) {
    let e = i * t,
      s = a * t;
    if ((r.push([e, s]), o)) {
      let i = o * t,
        a = Math.abs(i) / n;
      r.push(
        [e + a, s - i],
        [e, s - 2 * i],
        [e - a, s - i],
        [e + a * 0.5, s + i * 0.15],
      );
    }
  }
  let i = [];
  for (let e = 0; e < r.length - 1; e += 1) {
    let t = r[e - 1] ?? r[e],
      n = r[e],
      a = r[e + 1],
      o = r[e + 2] ?? a;
    i.push([
      n[0],
      n[1],
      n[0] + (a[0] - t[0]) / 6,
      n[1] + (a[1] - t[1]) / 6,
      a[0] - (o[0] - n[0]) / 6,
      a[1] - (o[1] - n[1]) / 6,
      a[0],
      a[1],
    ]);
  }
  return i;
}
function Le(e) {
  return R(L(e));
}
function R(e) {
  let t = (e) => e.toFixed(1),
    n = `M${e[0]?.[0] ?? 0} ${e[0]?.[1] ?? 0}`;
  for (let [, , r, i, a, o, s, c] of e)
    n += ` C${t(r)} ${t(i)} ${t(a)} ${t(o)} ${t(s)} ${t(c)}`;
  return n;
}
function Re(e, t = 48) {
  let n = e.length * t + 1,
    r = new Float32Array(n),
    i = new Float32Array(n),
    a = new Float32Array(n),
    o = 0,
    s = 0;
  return (
    e.forEach(([e, n, c, l, u, d, f, p], m) => {
      for (let h = m === 0 ? 0 : 1; h <= t; h += 1) {
        let m = h / t,
          g = 1 - m,
          _ =
            g * g * g * e +
            3 * g * g * m * c +
            3 * g * m * m * u +
            m * m * m * f,
          v =
            g * g * g * n +
            3 * g * g * m * l +
            3 * g * m * m * d +
            m * m * m * p;
        (o > 0 && (s += Math.hypot(_ - r[o - 1], v - i[o - 1])),
          (r[o] = _),
          (i[o] = v),
          (a[o] = s),
          (o += 1));
      }
    }),
    { xs: r, ys: i, lengths: a, total: s }
  );
}
var z = [
    [56.9, 19.9],
    [80, 58],
    [98, 50],
    [110, 44, 8],
    [120, 66],
    [132, 68],
    [142, 66, -6],
    [151, 56],
    [156, 40],
    [164, 29],
    [171, 33],
    [174.5, 35.6],
    [181, 42],
    [186, 62],
    [199, 61],
    ...achievements.map((_, index) => [
      achievementStart + index * achievementSpacing,
      52,
    ]),
    ...[
      [292, 54],
      [304, 48],
      [322, 51],
      [340, 52],
      [358, 50],
      [376, 46],
      [394, 43],
      [410, 46],
      [422, 60],
      [440, 70],
      [458, 71],
      [I, Fe, Ie],
      [496, 76],
      [514, 78],
      [528, 70],
      [Ne, Pe],
    ].map(([x, y, loop]) => [x + achievementWidth, y, loop]),
  ],
  ze = Le(z),
  Be = null,
  Ve = () => (Be ??= Re(L(z))),
  He = `M412 441 C515 397 634 254 612 324 C514 323 496 516 405 384 C462 554 503 411 563 536 C550 451 352 221 429 252 C463 251 542 590 592 462 C722 444 518 320 633 498 C733 324 559 351 502 325 C451 436 535 231 665 369 C653 189 542 154 453 252 C356 135 579 427 545 447 C580 505 551 553 468 379 C518 265 542 377 549 499 C417 489 679 300 622 421 C560 362 446 473 393 465 C424 562 372 482 401 372 C511 215 515 477 398 393 C299 375 474 580 439 424 C406 450 754 502 668 389 C754 375 628 135 588 240 C647 360 527 578 489 496 C412 647 637 651 506 469 C517 579 481 408 530 253 C626 196 462 257 574 279 C588 381 649 162 652 341 C736 176 676 270 595 393 C551 502 511 179 608 312 C612 397 708 447 616 375 C736 373 748 312 627 469 C552 479 478 362 535 275 C572 284 689 483 596 461 C546 415 740 502 646 350 C568 483 705 479 578 470 C598 357 572 439 563 438 C591 259 667 301 541 295 C514 408 442 336 425 339 C477 175 577 532 566 565 C690 668 539 510 601 520 C501 495 679 640 594 488 C588 419 456 553 539 509 C654 369 727 177 651 357 C569 254 524 516 473 584 C434 629 437 615 543 528 C442 532 526 141 593 255 C601 231 606 485 639 519 C647 390 459 557 538 507 C576 518 628 307 533 264 C629 164 569 587 504 469 C613 399 567 642 617 482 C541 668 630 423 525 561 C455 646 384 347 449 499 C539 470 700 212 622 354 C596 424 286 189 397 302 C446 458 674 337 547 482 C549 579 634 356 633 287 C549 135 414 322 520 498 C534 503 529 135 511 184 C425 135 660 668 568 590 C683 437 488 449 606 279 C596 379 420 421 467 434 C471 407 689 259 661 443 C716 574 443 556 529 573 C594 538 432 461 514 588 C517 405 556 436 450 322 C505 459 612 520 577 556 C604 558 721 555 590 440 C525 596 458 425 392 320 C477 284 564 456 457 313 C510 414 656 303 584 339 C645 177 559 393 602 405 C470 350 507 466 470 418 C398 587 607 453 562 514 C605 541 471 310 462 352 C597 406 484 646 429 547 C559 367 672 461 640 371 C574 334 357 135 479 238 C445 135 484 601 551 447 C565 450 754 442 661 416 C754 468 560 135 476 191 C502 289 516 578 638 416 C547 405 304 412 394 413 C423 246 578 558 458 588 C465 625 583 385 619 466 C661 489 450 271 508 189 C453 135 441 135 510 212 C417 308 529 344 558 194 C625 135 578 668 446 536 C331 668 614 267 632 276 C754 178 412 653 405 488 C465 476 724 388 594 268 C622 135 486 278 453 295 C373 135 426 166 418 308 C403 372 613 387 625 476 C647 446 734 396 660 384 C754 555 570 156 507 255 C403 404 586 275 509 227 C471 141 443 489 393 465 C418 515 700 369 632 486 C564 668 746 567 634 424 C510 258 381 378 443 406 C476 256 497 135 486 246 C374 313 426 307 413 257 C379 248 440 397 518 456 C584 584 366 418 481 562 C565 608 613 381 540 489 C520 398 704 245 621 295 C662 479 342 484 389 465 C455 624 444 499 463 549 C354 668 438 372 552 530 C569 524 619 135 569 199`;
function Ue({ projectRecords: e, upstreamRecords: t }) {
  let a = Ae(e),
    o = (0, w.useRef)(null),
    s = (0, w.useRef)(null),
    l = (0, w.useRef)(new Set()),
    [u, d] = (0, w.useState)(!0),
    [f, p] = (0, w.useState)(!0),
    [m, h] = (0, w.useState)(!1),
    [g, _] = (0, w.useState)(!1);
  (0, w.useEffect)(() => {
    let e = () => {
      let e = document.getElementById(`work`);
      e && _(window.scrollY >= e.offsetTop - 80);
    };
    return (
      e(),
      window.addEventListener(`scroll`, e, { passive: !0 }),
      window.addEventListener(`resize`, e),
      () => {
        (window.removeEventListener(`scroll`, e),
          window.removeEventListener(`resize`, e));
      }
    );
  }, []);
  let [v, x] = (0, w.useState)(`All`);
  ((0, w.useEffect)(() => {
    let e = document.documentElement;
    if (r(`climbed-out-of-the-rabbit-hole`) || window.location.hash) {
      (d(!0),
        p(!0),
        requestAnimationFrame(() =>
          document
            .getElementById(window.location.hash.slice(1) || `work`)
            ?.scrollIntoView({ behavior: `instant` }),
        ));
      return;
    }
    ((e.style.overflow = ``), window.scrollTo(0, 0));
    let t = 0,
      n = () => {
        ((e.style.overflow = ``),
          d(!0),
          p(!0),
          window.clearTimeout(t),
          (t = window.setTimeout(
            () => N(`intro`, `Amrit here. Follow a thought.`),
            1800,
          )),
          window.clearTimeout(i),
          window.clearTimeout(a),
          o.forEach((e) => window.removeEventListener(e, n)));
      },
      i = window.setTimeout(() => d(!0), 2200),
      a = window.setTimeout(n, 2600),
      o = [`wheel`, `touchmove`, `keydown`];
    return (
      o.forEach((e) => window.addEventListener(e, n, { passive: !0 })),
      () => {
        (window.clearTimeout(t),
          window.clearTimeout(i),
          window.clearTimeout(a),
          o.forEach((e) => window.removeEventListener(e, n)),
          (e.style.overflow = ``));
      }
    );
  }, []),
    (0, w.useEffect)(() => {
      let e = 0,
        t = -1,
        n = new Set(),
        r = () => {
          let i = o.current,
            a = s.current;
          if (i) {
            let e = i.offsetHeight - window.innerHeight,
              r = Math.min(
                1,
                Math.max(0, (window.scrollY - i.offsetTop) / Math.max(e, 1)),
              ),
              o = t < 0 || Math.abs(r - t) < 5e-5 ? r : t + (r - t) * Ge;
            if (o !== t) {
              t = o;
              let storyProgress = t;
              if (a && window.innerWidth >= 768) {
                a.style.transform = `translate3d(-${storyProgress * P}vw,0,0)`;
                let e = storyProgress * P + We * 100,
                  r = storyProgress * P + 100 - Ke;
                a.querySelectorAll(`[data-at]`).forEach((t) => {
                  let i =
                    (t.dataset.mode === `thread` ? e : r) >=
                    Number(t.dataset.at) +
                      (t.closest("[data-after-achievements]")
                        ? achievementWidth
                        : 0);
                  t.toggleAttribute(`data-shown`, i);
                  let a = t.dataset.say;
                  i && a && !n.has(a) && (n.add(a), N(`story:${a}`, a));
                });
              }
              l.current.forEach((e) => e(storyProgress));
            }
          }
          e = requestAnimationFrame(r);
        };
      return ((e = requestAnimationFrame(r)), () => cancelAnimationFrame(e));
    }, []));
  let S = (e) => (
      l.current.add(e),
      () => {
        l.current.delete(e);
      }
    ),
    C = (e) => {
      (document.getElementById(e)?.scrollIntoView({ behavior: `smooth` }),
        h(!1));
    };
  return (0, y.jsxs)(`div`, {
    className: `template-home`,
    "data-portfolio": `amrit-kang`,
    children: [
      (0, y.jsxs)(`header`, {
        className: c(
          `fixed inset-x-0 top-0 z-50 grid grid-cols-[minmax(0,1fr)_auto] items-center px-5 py-5 transition-opacity duration-700 sm:px-8 sm:py-7`,
          g ? `bg-background` : `bg-transparent`,
          f
            ? `opacity-100`
            : `pointer-events-none animate-reveal [animation-delay:2.6s]`,
        ),
        children: [
          (0, y.jsx)(`button`, {
            "aria-label": `Amrit — back to introduction`,
            onClick: () => C(`brain`),
            className: `w-fit bg-transparent font-serif text-3xl font-medium`,
            children: n.name.split(` `)[0],
          }),
          (0, y.jsxs)(`nav`, {
            className: `hidden items-center gap-7 text-sm font-medium md:flex`,
            "aria-label": `Main navigation`,
            children: [
              i.navigation
                .filter((e) => e.primary)
                .map((e) =>
                  (0, y.jsx)(
                    `a`,
                    {
                      href: e.href,
                      className: `story-link`,
                      children: e.label,
                    },
                    e.href,
                  ),
                ),
              (0, y.jsxs)(`details`, {
                className: `story-more`,
                children: [
                  (0, y.jsx)(`summary`, {
                    className: `story-link`,
                    children: `more`,
                  }),
                  (0, y.jsx)(`nav`, {
                    "aria-label": `More pages`,
                    children: i.navigation
                      .filter((e) => !e.primary)
                      .map((e) =>
                        (0, y.jsx)(
                          `a`,
                          { href: e.href, children: e.label },
                          e.href,
                        ),
                      ),
                  }),
                ],
              }),
              (0, y.jsx)(`button`, {
                onClick: () => C(`hi`),
                className: `story-link bg-transparent`,
                children: `let’s talk`,
              }),
            ],
          }),
          (0, y.jsxs)(`button`, {
            className: `relative h-10 w-10 md:hidden`,
            "aria-label": m ? `Close menu` : `Open menu`,
            "aria-expanded": m,
            "aria-controls": `story-mobile-navigation`,
            onClick: () => h((e) => !e),
            children: [
              (0, y.jsx)(`span`, {
                className: c(
                  `absolute left-1/2 top-1/2 h-[2px] w-7 -translate-x-1/2 rounded-full bg-foreground transition-all duration-300`,
                  m ? `rotate-45` : `-translate-y-[5px]`,
                ),
              }),
              (0, y.jsx)(`span`, {
                className: c(
                  `absolute left-1/2 top-1/2 h-[2px] w-7 -translate-x-1/2 rounded-full bg-foreground transition-all duration-300`,
                  m ? `-rotate-45` : `translate-y-[4px]`,
                ),
              }),
            ],
          }),
          m &&
            (0, y.jsxs)(`nav`, {
              id: `story-mobile-navigation`,
              "aria-label": `Mobile navigation`,
              className: `absolute inset-x-4 top-16 grid max-h-[calc(100svh-6rem)] grid-cols-2 gap-1 overflow-y-auto border border-border bg-background p-3 text-base shadow-xl md:hidden`,
              children: [
                i.navigation.map((e) =>
                  (0, y.jsx)(
                    `a`,
                    {
                      href: e.href,
                      className: `p-3`,
                      onClick: () => h(!1),
                      children: e.label,
                    },
                    e.href,
                  ),
                ),
                (0, y.jsx)(`button`, {
                  onClick: () => C(`hi`),
                  className: `p-3 text-left`,
                  children: `say hello`,
                }),
              ],
            }),
        ],
      }),
      (0, y.jsxs)(`section`, {
        id: `brain`,
        ref: o,
        className: `relative achievement-story-height`,
        children: [
          (0, y.jsx)(`div`, {
            className: `sticky top-0 hidden h-screen overflow-hidden md:block`,
            children: [
              (0, y.jsxs)(`div`, {
                ref: s,
                className: `relative h-full will-change-transform max-md:hidden`,
                style: { width: `${je}vw` },
                children: [
                  (0, y.jsx)(qe, { subscribe: S }),
                  (0, y.jsxs)(`div`, {
                    className: `absolute inset-0 z-10`,
                    children: [
                      (0, y.jsx)(Je, { contentRevealed: u, noteRevealed: u }),
                      (0, y.jsx)(Ye, {}),
                      (0, y.jsx)(at, {}),
                      ...achievements.map((entry, index) => (
                        <div
                          className="inline-milestone reveal"
                          key={entry.title}
                          style={{
                            left:
                              achievementStart +
                              index * achievementSpacing +
                              "vw",
                          }}
                          data-at={
                            achievementStart + index * achievementSpacing - 8
                          }
                          data-mode="thread"
                        >
                          <AchievementScene entry={entry} />
                        </div>
                      )),
                      <div
                        data-after-achievements=""
                        className="absolute inset-0"
                        style={{
                          pointerEvents: "none",
                          translate: achievementWidth + "vw 0",
                        }}
                      >
                        <div style={{ pointerEvents: "auto" }}>
                          {(0, y.jsx)(ct, {})}
                          {(0, y.jsx)(dt, {})}
                          {(0, y.jsx)(ft, { onWork: () => C("work") })}
                        </div>
                      </div>,
                    ],
                  }),
                ],
              }),
            ],
          }),
          (0, y.jsx)(yt, { ready: u, onWork: () => C(`work`) }),
        ],
      }),
      (0, y.jsx)(bt, { projects: a, filter: v, setFilter: x }),
      (0, y.jsx)(b, { items: t }),
      (0, y.jsx)(Tt, {}),
      (0, y.jsx)(Dt, { visible: f }),
      (0, y.jsx)(Et, {}),
    ],
  });
}
var We = 0.55,
  Ge = 0.085,
  Ke = 4;
function qe({ subscribe: e }) {
  let t = (0, w.useRef)(null),
    n = (0, w.useRef)(null);
  return (
    (0, w.useEffect)(() => {
      let r = t.current,
        i = n.current;
      if (!r || !i) return;
      let a = Ve(),
        { total: o } = a,
        s = S(z, a, `x`),
        c = (e) => {
          let t = Math.max(0, (e - 0.9) / 0.1) * 150,
            n = e * P * 10 + We * 1e3 + t,
            { length: c, x: l, y: u } = ee(a, C(s, n));
          ((r.style.strokeDashoffset = `${1 - c / o}`),
            i.setAttribute(`cx`, `${l}`),
            i.setAttribute(`cy`, `${u}`),
            (i.style.opacity = c <= 0 || c >= o * 0.999 ? `0` : `1`));
        };
      return (c(0), e(c));
    }, []),
    (0, y.jsxs)(`svg`, {
      "aria-hidden": `true`,
      className: `pointer-events-none absolute inset-0 h-full w-full overflow-visible`,
      viewBox: `0 0 ${je * 10} 1000`,
      preserveAspectRatio: `none`,
      children: [
        (0, y.jsx)(`path`, {
          ref: t,
          "data-story-thread": `desktop`,
          pathLength: `1`,
          style: { strokeDashoffset: 1 },
          d: ze,
          fill: `none`,
          stroke: `currentColor`,
          strokeWidth: `3`,
          strokeLinecap: `round`,
          strokeLinejoin: `round`,
          strokeDasharray: `1`,
        }),
        (0, y.jsx)(`path`, {
          className: `animate-draw-string`,
          style: { animationDuration: `2.6s` },
          pathLength: `1`,
          strokeDasharray: `1`,
          d: He,
          fill: `none`,
          stroke: `currentColor`,
          strokeWidth: `2.2`,
          strokeLinecap: `round`,
        }),
        (0, y.jsx)(`circle`, {
          ref: n,
          r: `9`,
          cx: `569`,
          cy: `199`,
          style: { opacity: 0 },
          className: `fill-foreground`,
        }),
      ],
    })
  );
}
function Je({ contentRevealed: e, noteRevealed: t }) {
  return (0, y.jsxs)(`div`, {
    className: `absolute left-0 top-0 h-full w-screen`,
    children: [
      (0, y.jsx)(`div`, {
        className: c(
          `absolute bottom-10 left-8 transition-all duration-700 sm:bottom-8`,
          e ? `opacity-100` : `animate-reveal [animation-delay:2.2s]`,
        ),
        children: (0, y.jsxs)(`p`, {
          className: `text-4xl font-semibold leading-[0.95] sm:text-5xl`,
          children: [
            i.hero.firstLine,
            (0, y.jsx)(`br`, {}),
            i.hero.secondLine,
            (0, y.jsx)(`br`, {}),
            (0, y.jsx)(`span`, {
              className: `font-serif italic`,
              children: i.hero.emphasis,
            }),
          ],
        }),
      }),
      (0, y.jsxs)(`div`, {
        className: c(
          `absolute left-[62%] top-28 flex max-w-56 origin-bottom-left items-start gap-2 text-sm text-muted-foreground transition-all duration-500`,
          t ? `opacity-100` : `animate-reveal [animation-delay:2.2s]`,
        ),
        children: [
          (0, y.jsxs)(`svg`, {
            "aria-hidden": `true`,
            viewBox: `0 0 40 30`,
            className: `mt-1 h-6 w-8 shrink-0`,
            children: [
              (0, y.jsx)(`path`, {
                d: `M38 4 C24 6 12 14 4 24`,
                fill: `none`,
                stroke: `currentColor`,
                strokeWidth: `1.6`,
                strokeLinecap: `round`,
              }),
              (0, y.jsx)(`path`, {
                d: `M4 24 L13 22 M4 24 L7 15`,
                fill: `none`,
                stroke: `currentColor`,
                strokeWidth: `1.6`,
                strokeLinecap: `round`,
              }),
            ],
          }),
          (0, y.jsx)(`span`, { children: i.hero.note }),
        ],
      }),
      (0, y.jsxs)(`div`, {
        className: c(
          `absolute bottom-8 right-8 hidden text-right transition-all delay-150 duration-700 sm:block`,
          e ? `opacity-100` : `animate-reveal [animation-delay:2.35s]`,
        ),
        children: [
          (0, y.jsxs)(`p`, {
            className: `mb-4 text-sm`,
            children: [n.name, ` / @`, n.username, ` · `, n.location],
          }),
          (0, y.jsx)(k, {
            asChild: !0,
            variant: `paper`,
            className: `mr-2`,
            children: (0, y.jsx)(`a`, { href: `#work`, children: `view work` }),
          }),
          (0, y.jsx)(k, {
            asChild: !0,
            variant: `ink`,
            children: (0, y.jsx)(`a`, {
              href: `#hi`,
              "data-cursor": `i don't bite.`,
              children: `let's talk`,
            }),
          }),
        ],
      }),
    ],
  });
}
function B({ x: e, y: t, className: n, at: r, children: i }) {
  return (0, y.jsx)(`div`, {
    className: c(`absolute`, n),
    style: F(e, t),
    "data-at": r,
    children: i,
  });
}
function Ye() {
  return (0, y.jsxs)(`div`, {
    children: [
      (0, y.jsx)(`span`, {
        hidden: !0,
        "data-mode": `thread`,
        "data-at": 112,
        "data-say": `careful. rabbit holes ahead.`,
      }),
      (0, y.jsxs)(B, {
        x: 120,
        y: 42,
        className: `reveal w-[38vw] text-center`,
        at: 122,
        children: [
          (0, y.jsx)(`p`, {
            className: `text-lg text-muted-foreground`,
            children: v.tinkering.opening,
          }),
          (0, y.jsx)(`h2`, {
            className: `whitespace-nowrap font-serif text-6xl leading-tight`,
            children: v.tinkering.heading,
          }),
          (0, y.jsx)(`p`, {
            className: `mt-2 text-lg text-muted-foreground`,
            children: v.tinkering.detail,
          }),
        ],
      }),
      (0, y.jsx)(K, {
        src: Oe,
        alt: `Amrit’s midnight MacBook with GitHub, TinyFish, and Ignite Room stickers`,
        label: v.tinkering.laptop,
        style: F(106, 19),
        size: `sm`,
        delay: `0s`,
      }),
      (0, y.jsx)(K, {
        src: A,
        alt: `A wooden knight for school chess`,
        label: v.tinkering.astronaut,
        style: F(104, 60),
        size: `sm`,
        delay: `.6s`,
      }),
      (0, y.jsx)(K, {
        src: Ce,
        alt: `Ghungroo for two years of Kathak`,
        label: v.tinkering.books,
        style: F(124, 68),
        size: `sm`,
        delay: `1.2s`,
      }),
      (0, y.jsx)(K, {
        src: Ee,
        alt: `A cluster of keyboard keys`,
        label: v.tinkering.keys,
        style: F(136, 18),
        size: `sm`,
        delay: `.3s`,
      }),
      (0, y.jsx)(K, {
        src: we,
        alt: `A microphone for Sunbeam Bengaluru`,
        label: v.tinkering.brain,
        style: F(150, 68),
        size: `sm`,
        delay: `1.5s`,
      }),
      (0, y.jsx)(rt, {}),
    ],
  });
}
var V = 157,
  Xe = 197,
  Ze = 14,
  H = 174.5,
  Qe = 0.57,
  $e = 0.2,
  et = 9,
  tt = 18;
function nt(e, t) {
  let { xs: n, ys: r } = Ve(),
    i = [],
    a = [];
  for (let o = 0; o < n.length; o += 1) {
    let s = n[o] / 10;
    s >= e - 1 && s <= t + 1 && (i.push(s), a.push(r[o] / 10));
  }
  return { xs: i, ys: a };
}
function rt() {
  let e = (0, w.useRef)(null),
    t = (0, w.useRef)(null),
    n = (0, w.useRef)(H),
    r = (0, w.useRef)(H),
    i = (0, w.useRef)(0),
    [a, o] = (0, w.useState)({ x: H, y: 35.6, angle: 0, reach: 0 }),
    s = (e) => {
      let n = t.current;
      if (!n || n.xs.length === 0) return 35.6;
      let r = 0;
      for (; r < n.xs.length - 1 && (n.xs[r + 1] ?? 0) < e;) r += 1;
      return n.ys[r] ?? 35.6;
    },
    l = (e, t) => {
      let n = s(e),
        r = (s(e + 0.5) - s(e - 0.5)) * window.innerHeight,
        i = window.innerWidth,
        a = Math.max(
          -28,
          Math.min(28, ((Math.atan2(r, i) * 180) / Math.PI) * 0.6),
        );
      o({ x: e, y: n, angle: a, reach: t });
    };
  (0, w.useEffect)(() => {
    ((t.current = nt(V, Xe)), l(H, 0));
    let r = (t) => {
      let r = e.current;
      if (!r) return;
      let a =
          V +
          ((t.clientX - r.getBoundingClientRect().left) / window.innerWidth) *
            100,
        o = (t.clientY / window.innerHeight) * 100;
      a < 155 ||
        a > 199 ||
        Math.abs(o - s(Math.min(Xe, Math.max(V, a)))) > Ze ||
        ((n.current = Math.min(Xe, Math.max(V, a))),
        (i.current ||= requestAnimationFrame(u)));
    };
    return (
      window.addEventListener(`pointermove`, r, { passive: !0 }),
      () => {
        (window.removeEventListener(`pointermove`, r),
          cancelAnimationFrame(i.current));
      }
    );
  }, []);
  let u = () => {
    let e = n.current - r.current;
    Math.abs(e) < 0.05
      ? (l(r.current, 0), (i.current = 0))
      : ((r.current += Math.sign(e) * Math.min(Math.abs(e), 0.12)),
        l(r.current, Math.sin(r.current * 3)),
        (i.current = requestAnimationFrame(u)));
  };
  return (0, y.jsx)(`div`, {
    ref: e,
    className: `pointer-events-none absolute`,
    style: F(V, 22),
    children: (0, y.jsx)(`div`, {
      className: `pointer-events-auto absolute`,
      style: {
        left: `${a.x - V - Qe * et}vw`,
        top: `${a.y - 22 - $e * tt}vh`,
        width: `${et}vw`,
        height: `${tt}vh`,
        transformOrigin: `${Qe * 100}% ${$e * 100}%`,
        transform: `rotate(${a.angle + a.reach * 7}deg) translateY(${Math.abs(a.reach) * -0.6}vh)`,
      },
      children: (0, y.jsx)(`div`, {
        className: c(`h-full w-full`, a.reach === 0 && `animate-hang`),
        children: (0, y.jsx)(G, {
          src: Te,
          alt: `Amrit flashing a peace sign at Sunbeam`,
          label: `drag this little experiment along the wire.`,
          size: `fill`,
          still: !0,
          labelStyle: { rotate: `${-(a.angle + a.reach * 7)}deg` },
        }),
      }),
    }),
  });
}
function AchievementScene({ entry }) {
  return (
    <article className="achievement-inline" aria-label={entry.title}>
      <figure>
        <img src={entry.image} alt={entry.caption} loading="eager" decoding="async" />
      </figure>
      <div>
        <h3>
          {entry.url ? <a href={entry.url}>{entry.title} ↗</a> : entry.title}
        </h3>
        {entry.line && <p>{entry.line}</p>}
      </div>
    </article>
  );
}
function at() {
  return (0, y.jsxs)(`div`, {
    children: [
      (0, y.jsx)(`span`, {
        hidden: !0,
        "data-mode": `thread`,
        "data-at": 184,
        "data-say": `okay, the soft part.`,
      }),
      (0, y.jsx)(B, {
        x: 181,
        y: 18,
        className: `reveal w-[22rem]`,
        at: 182,
        children: (0, y.jsx)(`h2`, {
          className: `font-serif text-6xl leading-none`,
          children: `some things have stayed with me.`,
        }),
      }),
    ],
  });
}
var U = v.timeline,
  ot = 304,
  st = 18,
  W = 11;
function ct() {
  let [e, t] = (0, w.useState)(null);
  return (
    (0, w.useEffect)(() => {
      let { xs: e, ys: n } = nt(
        302 + achievementWidth,
        ot + st * U.length + achievementWidth,
      );
      t(
        U.map((t, r) => {
          let i = ot + r * st + achievementWidth,
            a = 0;
          for (; a < e.length - 1 && (e[a + 1] ?? 0) < i;) a += 1;
          return n[a] ?? 50;
        }),
      );
    }, []),
    (0, y.jsxs)(`div`, {
      children: [
        (0, y.jsx)(`span`, {
          hidden: !0,
          "data-mode": `thread`,
          "data-at": 306,
          "data-say": `the short version. very short.`,
        }),
        e &&
          U.map((t, n) => {
            let r = ot + n * st,
              i = e[n] ?? 50,
              a = n % 2 == 1;
            return (0, y.jsxs)(
              `div`,
              {
                className: `reveal`,
                "data-mode": "thread",
                "data-at": r,
                children: [
                  (0, y.jsx)(`span`, {
                    className: `absolute w-px bg-muted-foreground/60`,
                    style: {
                      left: `${r}vw`,
                      top: `${a ? i - W : i}vh`,
                      height: `${W}vh`,
                    },
                  }),
                  (0, y.jsx)(`span`, {
                    className: `absolute h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-muted-foreground`,
                    style: {
                      left: `calc(${r}vw + 0.5px)`,
                      top: `${a ? i - W : i + W}vh`,
                    },
                  }),
                  (0, y.jsxs)(B, {
                    x: r,
                    y: a ? i - W - 2 : i + W + 2,
                    className: c(
                      `w-64 -translate-x-1/2 text-center leading-snug`,
                      a && `-translate-y-full`,
                    ),
                    children: [
                      (0, y.jsx)(`p`, {
                        className: `text-lg`,
                        children: t.url
                          ? (0, y.jsxs)(`a`, {
                              className: `underline decoration-muted-foreground/50 underline-offset-4`,
                              href: t.url,
                              children: [t.title, ` ↗`],
                            })
                          : t.title,
                      }),
                      (0, y.jsx)(`p`, {
                        className: `text-muted-foreground`,
                        children: t.line,
                      }),
                      (0, y.jsx)(`p`, {
                        className: `mt-1 text-sm text-muted-foreground/80`,
                        children: t.year,
                      }),
                    ],
                  }),
                ],
              },
              t.year + t.title,
            );
          }),
        <div className="timeline-captions">
          <p className="reveal" data-at="302">A few unlikely classrooms, <em>connected by curiosity.</em></p>
          <p className="reveal" data-at="346">Still learning.</p>
          <p className="reveal" data-at="380">A chessboard. A hackathon. A room at Scaler.</p>
        </div>,
      ],
    })
  );
}
var lt = [
    { step: v.process.steps[0], x: I, y: Fe, place: `below` },
    { step: v.process.steps[1], x: 483.44444444444446, y: 53, place: `right` },
    { step: v.process.steps[2], x: I, y: 36, place: `above` },
    { step: v.process.steps[3], x: 464.55555555555554, y: 53, place: `left` },
  ],
  ut = {
    below: `-translate-x-1/2 translate-y-4`,
    right: `translate-x-5 -translate-y-1/2`,
    above: `-translate-x-1/2 -translate-y-[calc(100%+1rem)]`,
    left: `-translate-x-[calc(100%+1.25rem)] -translate-y-1/2`,
  };
function dt() {
  let e = 484.44444444444446;
  return (0, y.jsxs)(`div`, {
    children: [
      (0, y.jsx)(`span`, {
        hidden: !0,
        "data-mode": `thread`,
        "data-at": e,
        "data-say": `yes, it's a loop. i'm aware.`,
      }),
      (0, y.jsx)(B, {
        x: 428,
        y: 22,
        className: `reveal w-[32rem]`,
        at: 428,
        children: (0, y.jsxs)(`p`, {
          className: `font-serif text-6xl leading-[1.05]`,
          children: [
            v.process.heading,
            ` `,
            (0, y.jsx)(`span`, {
              className: `text-muted-foreground`,
              children: v.process.aside,
            }),
          ],
        }),
      }),
      lt.map(({ step: t, x: n, y: r, place: i }, a) =>
        (0, y.jsxs)(
          `div`,
          {
            className: `reveal`,
            "data-mode": `thread`,
            "data-at": e,
            style: { "--reveal-delay": `${a * 0.25}s` },
            children: [
              (0, y.jsx)(`span`, {
                className: `absolute h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-foreground`,
                style: F(n, r),
              }),
              (0, y.jsx)(`p`, {
                className: c(`absolute whitespace-nowrap text-lg`, ut[i]),
                style: F(n, r),
                children: t,
              }),
            ],
          },
          t,
        ),
      ),
      (0, y.jsx)(`p`, {
        className: `reveal absolute -translate-x-1/2 -translate-y-1/2 font-serif text-4xl italic`,
        "data-mode": `thread`,
        "data-at": e,
        style: { ...F(I, 53), "--reveal-delay": `1s` },
        children: v.process.center,
      }),
    ],
  });
}
function ft({ onWork: e }) {
  return (0, y.jsxs)(y.Fragment, {
    children: [
      (0, y.jsx)(`span`, {
        hidden: !0,
        "data-mode": `thread`,
        "data-at": 529,
        "data-say": `go on. it's the good part.`,
      }),
      (0, y.jsxs)(B, {
        x: 541.6,
        y: 53,
        className: `reveal w-[46vw] -translate-x-1/2 -translate-y-full text-center`,
        at: 523,
        children: [
          (0, y.jsx)(`p`, {
            className: `text-lg text-muted-foreground`,
            children: `follow the idea far enough…`,
          }),
          (0, y.jsx)(`h2`, {
            className: `mt-3 font-serif text-6xl`,
            children: `and it becomes something you can use.`,
          }),
        ],
      }),
      (0, y.jsx)(`div`, {
        className: `absolute -translate-y-1/2`,
        style: F(Ne, Pe),
        children: (0, y.jsxs)(k, {
          variant: `ink`,
          onClick: e,
          "data-cursor": `show me the work ↓`,
          children: [
            `see the work `,
            (0, y.jsx)(h, { className: `ml-2 h-4 w-4` }),
          ],
        }),
      }),
    ],
  });
}
var pt = {
  fill: `h-full w-full`,
  sm: `h-36 w-36 lg:h-44 lg:w-44`,
  md: `h-44 w-44 lg:h-56 lg:w-56`,
  lg: `h-52 w-52 lg:h-64 lg:w-64`,
};
function G({
  src: e,
  alt: t,
  label: n,
  className: r,
  delay: i,
  size: a = `md`,
  still: o = !1,
  hang: s = !1,
  labelBelow: l = !1,
  labelStyle: u,
}) {
  let [d, f] = (0, w.useState)(!1),
    [p, m] = (0, w.useState)(``),
    [h, g] = (0, w.useState)({ x: 0, y: 0 }),
    [_, v] = (0, w.useState)(`center`),
    b = (0, w.useRef)(0),
    x = (e) => {
      if ((M(S.current), f(!0), window.innerWidth >= 768)) return;
      let t = e.getBoundingClientRect(),
        n = t.left + t.width / 2;
      v(n < 140 ? `left` : n > window.innerWidth - 140 ? `right` : `center`);
    };
  (0, w.useEffect)(() => () => window.clearTimeout(b.current), []);
  let S = (0, w.useRef)(Math.random());
  (0, w.useEffect)(() => {
    let e = (e) => {
      e.detail !== S.current && f(!1);
    };
    return (
      window.addEventListener(`figure-open`, e),
      () => window.removeEventListener(`figure-open`, e)
    );
  }, []);
  let C = (0, w.useRef)(null);
  return (
    (0, w.useEffect)(() => {
      if (!d) return;
      let e = (e) => {
        e.pointerType === `touch` && !C.current?.contains(e.target) && f(!1);
      };
      return (
        window.addEventListener(`pointerdown`, e),
        () => window.removeEventListener(`pointerdown`, e)
      );
    }, [d]),
    (0, w.useEffect)(() => {
      if (!d || !n) {
        m(``);
        return;
      }
      let e = 0,
        t = window.setInterval(() => {
          ((e += 1),
            m(n.slice(0, e)),
            e >= n.length && window.clearInterval(t));
        }, 26);
      return () => window.clearInterval(t);
    }, [d, n]),
    (0, y.jsxs)(`div`, {
      ref: C,
      className: c(`relative shrink-0 [perspective:900px]`, pt[a], r),
      onPointerEnter: (e) => {
        e.pointerType !== `touch` && x(e.currentTarget);
      },
      onPointerDown: (e) => {
        e.pointerType === `touch` &&
          (x(e.currentTarget),
          window.clearTimeout(b.current),
          (b.current = window.setTimeout(() => f(!1), 2500)));
      },
      onPointerMove: (e) => {
        let t = e.currentTarget.getBoundingClientRect();
        g({
          x: ((e.clientX - t.left) / t.width - 0.5) * 2,
          y: ((e.clientY - t.top) / t.height - 0.5) * 2,
        });
      },
      onPointerLeave: (e) => {
        e.pointerType !== `touch` && (f(!1), g({ x: 0, y: 0 }));
      },
      children: [
        (0, y.jsx)(`div`, {
          "aria-hidden": `true`,
          className: `absolute bottom-[6%] left-1/2 h-4 w-1/2 rounded-[50%] bg-foreground/20 blur-md transition-all duration-500`,
          style: {
            transform: `translateX(-50%) scale(${d ? 0.8 : 1})`,
            opacity: d ? 0.6 : 1,
          },
        }),
        (0, y.jsx)(`div`, {
          className: c(
            `h-full w-full`,
            s ? `animate-hang` : !o && `animate-float-object`,
          ),
          style: { animationDelay: i },
          children: (0, y.jsx)(`img`, {
            src: e,
            alt: t,
            decoding: `async`,
            draggable: !1,
            onContextMenu: (e) => e.preventDefault(),
            style: {
              transform: `rotateY(${h.x * 16}deg) rotateX(${-h.y * 14}deg) scale(${d ? 1.08 : 1}) translateZ(0)`,
              transitionTimingFunction: `cubic-bezier(.34,1.56,.64,1)`,
            },
            className: `h-full w-full select-none object-contain transition-transform duration-500`,
          }),
        }),
        n &&
          (0, y.jsxs)(`div`, {
            "aria-hidden": `true`,
            style: {
              transitionTimingFunction: `cubic-bezier(.34,1.56,.64,1)`,
              ...u,
            },
            className: c(
              `pointer-events-none absolute z-40 w-max max-w-[min(16rem,calc(100vw-2rem))] whitespace-pre-line`,
              _ === `left`
                ? `left-0`
                : _ === `right`
                  ? `right-0`
                  : `left-1/2 -translate-x-1/2`,
              l
                ? `top-[calc(100%+4px)] rounded-[5px_18px_18px_18px]`
                : _ === `right`
                  ? `bottom-[calc(100%+4px)] rounded-[18px_18px_5px_18px]`
                  : `bottom-[calc(100%+4px)] rounded-[18px_18px_18px_5px]`,
              ` border border-cursor-border bg-cursor px-4 py-2 text-sm text-cursor-foreground shadow-lg transition-all duration-300`,
              d
                ? `translate-y-0 scale-100 opacity-100`
                : c(
                    l ? `-translate-y-3` : `translate-y-3`,
                    `scale-90 opacity-0`,
                  ),
            ),
            children: [
              p,
              (0, y.jsx)(`span`, { className: `animate-pulse`, children: `|` }),
            ],
          }),
      ],
    })
  );
}
function K({
  src: e,
  alt: t,
  label: n,
  style: r,
  delay: i,
  size: a,
  labelBelow: o,
}) {
  return (0, y.jsx)(`div`, {
    className: `absolute`,
    style: r,
    children: (0, y.jsx)(G, {
      src: e,
      alt: t,
      label: n,
      delay: i,
      size: a,
      labelBelow: o,
    }),
  });
}
var mt = 70;
function q({ src: e, alt: t, label: n, style: r, delay: i }) {
  return (0, y.jsxs)(`div`, {
    className: `absolute`,
    style: r,
    children: [
      (0, y.jsx)(G, { src: e, alt: t, label: n, size: `sm`, delay: i }),
      (0, y.jsx)(`span`, {
        "data-anchor": !0,
        className: `absolute left-1/2 top-1/2`,
      }),
    ],
  });
}
function J({ x: e, y: t, loop: n }) {
  return (0, y.jsx)(`span`, {
    "data-anchor": n ?? ``,
    className: `absolute`,
    style: { left: e, top: t },
  });
}
var ht = 1260,
  gt = 1300,
  _t = null;
function vt() {
  let e = (0, w.useRef)(null),
    [t, n] = (0, w.useState)(0.55),
    [r, i] = (0, w.useState)(null),
    [a, o] = (0, w.useState)(!1),
    s = (t) => {
      let r = e.current?.parentElement,
        a = r?.parentElement;
      if (!r || !a || !_t) return;
      let o = r.getBoundingClientRect(),
        s = Math.min(o.width * 0.84, Math.max(o.width * 0.2, t - o.left)),
        { xs: c, ys: l } = _t,
        u = r.offsetTop,
        d = -1;
      for (let e = 0; e < c.length; e += 1) {
        let t = (l[e] ?? 0) - u,
          n = c[e] ?? 0;
        t < 1170 ||
          t > 1390 ||
          n < o.width * 0.2 ||
          n > o.width * 0.84 ||
          ((d < 0 || Math.abs((c[e] ?? 0) - s) < Math.abs((c[d] ?? 0) - s)) &&
            (d = e));
      }
      d < 0 ||
        (n((c[d] ?? 0) / o.width), i({ x: c[d] ?? 0, y: (l[d] ?? 0) - u }));
    },
    c = r ? r.y : ht + 40 * t + Math.sin(t * Math.PI) * 14;
  return (0, y.jsx)(`div`, {
    ref: e,
    className: `absolute h-[156px] w-24 touch-none`,
    style: {
      left: r ? r.x : `${t * 100}%`,
      top: c,
      translate: `-${Qe * 100}% -${$e * 100}%`,
      transition: a ? `none` : `left .4s, top .4s`,
    },
    onPointerDown: (e) => {
      (e.currentTarget.setPointerCapture(e.pointerId), o(!0));
    },
    onPointerMove: (e) => a && s(e.clientX),
    onPointerUp: () => o(!1),
    onPointerCancel: () => o(!1),
    children: (0, y.jsx)(G, {
      src: Te,
      alt: `Amrit flashing a peace sign at Sunbeam`,
      label: `drag this little experiment along the wire.`,
      size: `fill`,
      hang: !a,
      still: a,
      labelStyle:
        t < 0.35
          ? { left: 0, translate: `none` }
          : t > 0.65
            ? { left: `auto`, right: 0, translate: `none` }
            : {},
    }),
  });
}
function yt({ ready: e, onWork: t }) {
  let n = (0, w.useRef)(null),
    r = (0, w.useRef)(null),
    a = (0, w.useRef)(null),
    o = (0, w.useRef)(null),
    s = (0, w.useRef)(null),
    l = (0, w.useRef)(null),
    [u, d] = (0, w.useState)(null);
  return (
    (0, w.useEffect)(() => {
      let e = () => {
        let e = n.current,
          t = r.current;
        if (!e || !t || e.offsetParent === null) return;
        let i = e.getBoundingClientRect(),
          a = t.getBoundingClientRect(),
          o = Math.min(a.width / 550, a.height / 600),
          c = [
            [
              a.left - i.left + (a.width - 550 * o) / 2 + 319 * o,
              a.top - i.top + (a.height - 600 * o) / 2 + 99 * o,
            ],
          ];
        e.querySelectorAll(`[data-anchor]`).forEach((e) => {
          let t = e.getBoundingClientRect(),
            n = Number(e.dataset.anchor);
          c.push(
            n
              ? [t.left - i.left, t.top - i.top, n]
              : [t.left - i.left, t.top - i.top],
          );
        });
        let u = L(c, 1, 1);
        ((s.current = Re(u, 24)),
          (l.current = S(c, s.current, `y`, 1, 24)),
          (_t = s.current),
          d({ d: R(u), w: i.width, h: i.height }));
      };
      return (
        e(),
        document.fonts?.ready.then(e),
        window.addEventListener(`resize`, e),
        () => window.removeEventListener(`resize`, e)
      );
    }, []),
    (0, w.useEffect)(() => {
      if (!u) return;
      let e = 0,
        t = () => {
          e = 0;
          let t = n.current,
            r = a.current,
            i = o.current,
            c = s.current;
          if (!t || !r || !i || !c) return;
          let { ys: u, total: d } = c,
            f = l.current;
          if (!f) return;
          let p = t.getBoundingClientRect().top,
            {
              length: m,
              x: h,
              y: g,
            } = ee(
              c,
              C(
                f,
                Math.min(
                  window.innerHeight * 0.7 - p,
                  (u[0] ?? 0) + Math.max(0, -p) * 1.4,
                ),
              ),
            );
          ((r.style.strokeDashoffset = `${1 - m / d}`),
            i.setAttribute(`cx`, `${h}`),
            i.setAttribute(`cy`, `${g}`),
            (i.style.opacity = m > 0 && m < d * 0.999 ? `1` : `0`));
        },
        r = () => {
          e ||= requestAnimationFrame(t);
        };
      return (
        t(),
        window.addEventListener(`scroll`, r, { passive: !0 }),
        () => {
          (cancelAnimationFrame(e), window.removeEventListener(`scroll`, r));
        }
      );
    }, [u]),
    (0, w.useEffect)(() => {
      let e = n.current;
      if (!e) return;
      let t = new IntersectionObserver(
        (e) =>
          e.forEach((e) => {
            e.isIntersecting &&
              (e.target.setAttribute(`data-shown`, ``), t.unobserve(e.target));
          }),
        { rootMargin: `0px 0px -8% 0px`, threshold: 0.15 },
      );
      e.querySelectorAll(`.reveal`).forEach((e) => t.observe(e));
      let r = new IntersectionObserver(
        (e) =>
          e.forEach((e) => {
            let t = e.target.dataset.say;
            e.isIntersecting &&
              t &&
              (N(`story:${t}`, t), r.unobserve(e.target));
          }),
        { rootMargin: `0px 0px -40% 0px` },
      );
      return (
        e.querySelectorAll(`[data-say]`).forEach((e) => r.observe(e)),
        () => {
          (t.disconnect(), r.disconnect());
        }
      );
    }, []),
    (0, y.jsxs)(`div`, {
      ref: n,
      className: `relative overflow-hidden md:hidden`,
      children: [
        u &&
          (0, y.jsxs)(`svg`, {
            "aria-hidden": `true`,
            className: c(
              `pointer-events-none absolute left-0 top-0 transition-opacity duration-700`,
              e ? `opacity-100` : `opacity-0`,
            ),
            width: u.w,
            height: u.h,
            viewBox: `0 0 ${u.w} ${u.h}`,
            children: [
              (0, y.jsx)(`path`, {
                ref: a,
                "data-story-thread": `mobile`,
                d: u.d,
                pathLength: `1`,
                strokeDasharray: `1`,
                style: { strokeDashoffset: 1 },
                fill: `none`,
                stroke: `currentColor`,
                strokeWidth: `1.8`,
                strokeLinecap: `round`,
              }),
              (0, y.jsx)(`circle`, {
                ref: o,
                r: `4.5`,
                cx: `0`,
                cy: `0`,
                style: { opacity: 0 },
                className: `fill-foreground`,
              }),
            ],
          }),
        (0, y.jsxs)(`div`, {
          className: `relative h-[132svh]`,
          children: [
            (0, y.jsx)(`svg`, {
              ref: r,
              "aria-hidden": `true`,
              viewBox: `250 100 550 600`,
              className: `absolute inset-x-0 top-[27svh] h-[50svh] w-full overflow-visible`,
              children: (0, y.jsx)(`path`, {
                className: `animate-draw-string`,
                style: { animationDuration: `2.6s` },
                pathLength: `1`,
                strokeDasharray: `1`,
                d: He,
                fill: `none`,
                stroke: `currentColor`,
                strokeWidth: `2.2`,
                strokeLinecap: `round`,
              }),
            }),
            (0, y.jsxs)(`div`, {
              className: c(
                `absolute right-5 top-[17svh] flex w-44 items-start gap-1.5 text-[0.8rem] leading-snug text-muted-foreground`,
                e ? `opacity-100` : `animate-reveal [animation-delay:2.2s]`,
              ),
              children: [
                (0, y.jsxs)(`svg`, {
                  "aria-hidden": `true`,
                  viewBox: `0 0 40 30`,
                  className: `mt-4 h-5 w-7 shrink-0`,
                  children: [
                    (0, y.jsx)(`path`, {
                      d: `M38 4 C24 6 12 14 4 24`,
                      fill: `none`,
                      stroke: `currentColor`,
                      strokeWidth: `1.6`,
                      strokeLinecap: `round`,
                    }),
                    (0, y.jsx)(`path`, {
                      d: `M4 24 L13 22 M4 24 L7 15`,
                      fill: `none`,
                      stroke: `currentColor`,
                      strokeWidth: `1.6`,
                      strokeLinecap: `round`,
                    }),
                  ],
                }),
                (0, y.jsx)(`span`, { children: i.hero.note }),
              ],
            }),
            (0, y.jsxs)(`p`, {
              className: c(
                `absolute left-5 top-[90svh] text-[2.6rem] font-semibold leading-[0.95]`,
                e ? `opacity-100` : `animate-reveal [animation-delay:2.2s]`,
              ),
              children: [
                i.hero.firstLine,
                (0, y.jsx)(`br`, {}),
                i.hero.secondLine,
                (0, y.jsx)(`br`, {}),
                (0, y.jsx)(`span`, {
                  className: `font-serif italic`,
                  children: i.hero.emphasis,
                }),
              ],
            }),
            (0, y.jsx)(J, { x: `86%`, y: `66svh` }),
            (0, y.jsx)(J, { x: `93%`, y: `122svh` }),
          ],
        }),
        (0, y.jsxs)(`div`, {
          className: `relative h-[1500px]`,
          children: [
            (0, y.jsx)(`span`, {
              "data-say": `careful. rabbit holes ahead.`,
              className: `absolute left-0 top-0 h-px w-px`,
            }),
            (0, y.jsx)(q, {
              src: Oe,
              alt: `Amrit’s midnight MacBook with GitHub, TinyFish, and Ignite Room stickers`,
              label: v.tinkering.laptop,
              style: { left: `3%`, top: 20 },
              delay: `0s`,
            }),
            (0, y.jsx)(q, {
              src: Ee,
              alt: `A cluster of keyboard keys`,
              label: v.tinkering.keys,
              style: { right: `5%`, top: 190 },
              delay: `.4s`,
            }),
            (0, y.jsx)(J, { x: `95%`, y: 400 }),
            (0, y.jsxs)(`div`, {
              className: `reveal absolute inset-x-0 top-[420px] mx-auto max-w-[17rem] text-center`,
              children: [
                (0, y.jsx)(`p`, {
                  className: `text-muted-foreground`,
                  children: v.tinkering.opening,
                }),
                (0, y.jsx)(`h2`, {
                  className: `mt-1 whitespace-nowrap font-serif text-[2.1rem] leading-tight`,
                  children: v.tinkering.heading,
                }),
                (0, y.jsx)(`p`, {
                  className: `mt-1 text-sm text-muted-foreground`,
                  children: v.tinkering.detail,
                }),
              ],
            }),
            (0, y.jsx)(J, { x: `95%`, y: 590 }),
            (0, y.jsx)(q, {
              src: A,
              alt: `A wooden knight for school chess`,
              label: v.tinkering.astronaut,
              style: { left: `4%`, top: 630 },
              delay: `.8s`,
            }),
            (0, y.jsx)(q, {
              src: Ce,
              alt: `Ghungroo for two years of Kathak`,
              label: v.tinkering.books,
              style: { right: `3%`, top: 820 },
              delay: `1.2s`,
            }),
            (0, y.jsx)(q, {
              src: we,
              alt: `A microphone for Sunbeam Bengaluru`,
              label: v.tinkering.brain,
              style: { left: `6%`, top: 1010 },
              delay: `1.6s`,
            }),
            (0, y.jsx)(J, { x: `4%`, y: ht }),
            (0, y.jsx)(vt, {}),
            (0, y.jsx)(J, { x: `96%`, y: gt }),
          ],
        }),
        (0, y.jsxs)(`div`, {
          className: `relative px-5 pt-6`,
          children: [
            (0, y.jsx)(`span`, {
              "data-say": `okay, the soft part.`,
              className: `absolute left-0 top-0 h-px w-px`,
            }),
            (0, y.jsx)(J, { x: `5%`, y: 0 }),
            (0, y.jsx)(J, { x: `5%`, y: 110 }),
            (0, y.jsxs)(`h2`, {
              className: `reveal text-center font-serif text-[2.4rem] leading-none`,
              children: [
                `some things`,
                (0, y.jsx)(`br`, {}),
                `have stayed with me.`,
              ],
            }),
            ...achievements.map((entry, index) => (
              <div className="reveal achievement-mobile" key={entry.title}>
                <span
                  data-anchor=""
                  className="achievement-anchor"
                  aria-hidden="true"
                />
                <AchievementScene entry={entry} />
              </div>
            )),
          ],
        }),
        (0, y.jsxs)(`div`, {
          className: `relative mt-20 px-5`,
          children: [
            (0, y.jsx)(`span`, {
              "data-say": `the short version. very short.`,
              className: `absolute left-0 top-20 h-px w-px`,
            }),
            (0, y.jsx)(J, { x: `6%`, y: -20 }),
            (0, y.jsxs)(`p`, {
              className: `reveal mx-auto max-w-[18rem] text-center font-serif text-[2rem] leading-tight`,
              children: [
                `a few unlikely classrooms,`,
                (0, y.jsx)(`br`, {}),
                (0, y.jsx)(`span`, {
                  className: `text-muted-foreground`,
                  children: `connected by curiosity.`,
                }),
              ],
            }),
            (0, y.jsx)(`ol`, {
              className: `relative mt-10 pl-9`,
              children: U.map((e) =>
                (0, y.jsxs)(
                  `li`,
                  {
                    className: `reveal relative pb-7`,
                    children: [
                      (0, y.jsx)(`span`, {
                        "data-anchor": !0,
                        className: `absolute -left-[1.1rem] top-[0.7rem]`,
                      }),
                      (0, y.jsx)(`span`, {
                        "aria-hidden": `true`,
                        className: `absolute -left-[1.1rem] top-[0.7rem] h-px w-3 bg-muted-foreground/60`,
                      }),
                      (0, y.jsx)(`span`, {
                        "aria-hidden": `true`,
                        className: `absolute left-[-0.4rem] top-[0.55rem] h-1.5 w-1.5 rounded-full bg-muted-foreground`,
                      }),
                      (0, y.jsx)(`p`, {
                        children: e.url
                          ? (0, y.jsxs)(`a`, {
                              className: `underline decoration-muted-foreground/50 underline-offset-4`,
                              href: e.url,
                              children: [e.title, ` ↗`],
                            })
                          : e.title,
                      }),
                      (0, y.jsx)(`p`, {
                        className: `text-sm leading-snug text-muted-foreground`,
                        children: e.line,
                      }),
                      (0, y.jsx)(`p`, {
                        className: `mt-0.5 text-xs text-muted-foreground/80`,
                        children: e.year,
                      }),
                    ],
                  },
                  e.year + e.title,
                ),
              ),
            }),
            (0, y.jsx)(J, { x: `6%`, y: `100%` }),
          ],
        }),
        (0, y.jsxs)(`div`, {
          className: `relative px-5 pt-4`,
          children: [
            (0, y.jsxs)(`p`, {
              className: `reveal text-center font-serif text-[2rem]`,
              children: [
                (0, y.jsx)(`span`, {
                  className: `text-muted-foreground`,
                  children: `...learning by`,
                }),
                ` `,
                `building.`,
              ],
            }),
            (0, y.jsxs)(`div`, {
              className: `reveal mx-auto mt-3 max-w-[19rem] text-center text-sm leading-snug`,
              children: [
                (0, y.jsx)(`p`, {
                  children: `A chessboard. A hackathon. A room at Scaler.`,
                }),
                (0, y.jsx)(`p`, {
                  className: `text-muted-foreground`,
                  children: `different classrooms. still learning by doing.`,
                }),
              ],
            }),
            (0, y.jsx)(J, { x: `5%`, y: `calc(100% + 1rem)` }),
          ],
        }),
        (0, y.jsxs)(`div`, {
          className: `relative mt-16 px-5`,
          children: [
            (0, y.jsx)(J, { x: `89%`, y: -24 }),
            (0, y.jsx)(J, { x: `90%`, y: 150 }),
            (0, y.jsxs)(`p`, {
              className: `reveal font-serif text-[2.3rem] leading-[1.05]`,
              children: [
                v.process.heading,
                ` `,
                (0, y.jsx)(`span`, {
                  className: `text-muted-foreground`,
                  children: v.process.aside,
                }),
              ],
            }),
            (0, y.jsxs)(`div`, {
              className: `reveal relative mt-4 h-[270px]`,
              children: [
                (0, y.jsx)(`span`, {
                  "data-say": `yes, it's a loop. i'm aware.`,
                  className: `absolute left-0 top-1/2 h-px w-px`,
                }),
                (0, y.jsx)(J, { x: `86%`, y: 205 }),
                (0, y.jsx)(J, { x: `50%`, y: 230, loop: mt }),
                (0, y.jsx)(`span`, {
                  className: `absolute -translate-x-1/2 translate-y-3 whitespace-nowrap text-sm`,
                  style: { left: `50%`, top: 230 },
                  children: v.process.steps[0],
                }),
                (0, y.jsx)(`span`, {
                  className: `absolute -translate-y-1/2 whitespace-nowrap text-sm`,
                  style: { left: `calc(50% + 80px)`, top: 160 },
                  children: v.process.steps[1],
                }),
                (0, y.jsx)(`span`, {
                  className: `absolute -translate-x-1/2 -translate-y-[calc(100%+0.6rem)] whitespace-nowrap text-sm`,
                  style: { left: `50%`, top: 90 },
                  children: v.process.steps[2],
                }),
                (0, y.jsx)(`span`, {
                  className: `absolute -translate-x-[calc(100%+0.6rem)] -translate-y-1/2 whitespace-nowrap text-sm`,
                  style: { left: `calc(50% - ${mt}px)`, top: 160 },
                  children: v.process.steps[3],
                }),
                (0, y.jsx)(`span`, {
                  className: `absolute -translate-x-1/2 -translate-y-1/2 font-serif text-2xl italic`,
                  style: { left: `50%`, top: 160 },
                  children: v.process.center,
                }),
              ],
            }),
          ],
        }),
        (0, y.jsxs)(`div`, {
          className: `relative px-5 pb-24 pt-14 text-center`,
          children: [
            (0, y.jsx)(`span`, {
              "data-say": `go on. it's the good part.`,
              className: `absolute left-0 top-10 h-px w-px`,
            }),
            (0, y.jsx)(J, { x: `94%`, y: 40 }),
            (0, y.jsx)(`p`, {
              className: `reveal text-sm text-muted-foreground`,
              children: `follow the idea far enough…`,
            }),
            (0, y.jsxs)(`h2`, {
              className: `reveal mt-2 font-serif text-[2.3rem] leading-tight`,
              children: [
                `and it becomes`,
                (0, y.jsx)(`br`, {}),
                `something you can use.`,
              ],
            }),
            (0, y.jsxs)(`div`, {
              className: `relative mt-7 inline-block`,
              children: [
                (0, y.jsx)(`span`, {
                  "data-anchor": !0,
                  className: `absolute left-[calc(100%+2.75rem)] top-[-0.25rem]`,
                }),
                (0, y.jsx)(`span`, {
                  "data-anchor": !0,
                  className: `absolute left-full top-1/2`,
                }),
                (0, y.jsxs)(k, {
                  variant: `ink`,
                  onClick: t,
                  children: [
                    `see the work `,
                    (0, y.jsx)(h, { className: `ml-2 h-4 w-4` }),
                  ],
                }),
              ],
            }),
          ],
        }),
      ],
    })
  );
}
function bt({ projects: e, filter: t, setFilter: n }) {
  let r = t === `All` ? e : e.filter((e) => e.tags.includes(t));
  return (0, y.jsxs)(`section`, {
    id: `work`,
    "data-analytics-section": `work`,
    className: `relative min-h-screen border-t border-foreground bg-background px-5 pb-24 pt-28 sm:px-8`,
    children: [
      (0, y.jsx)(`div`, {
        className: `pointer-events-none absolute inset-x-0 top-0 overflow-hidden`,
        "aria-hidden": `true`,
        children: (0, y.jsx)(`p`, {
          className: `translate-y-[-38%] whitespace-nowrap text-[26vw] font-semibold leading-none text-[#8a8985]`,
          children: `WORKS`,
        }),
      }),
      (0, y.jsxs)(`div`, {
        className: `relative mx-auto grid max-w-[1500px] gap-16 pt-[18vw] lg:grid-cols-[minmax(280px,0.65fr)_minmax(0,1.35fr)]`,
        children: [
          (0, y.jsxs)(`aside`, {
            className: `h-fit lg:sticky lg:top-28`,
            children: [
              (0, y.jsx)(`p`, {
                className: `text-sm text-muted-foreground`,
                children: `selected work`,
              }),
              (0, y.jsxs)(`h2`, {
                className: `mt-4 max-w-md font-serif text-5xl leading-none sm:text-6xl`,
                children: [
                  `ideas that`,
                  (0, y.jsx)(`br`, {}),
                  (0, y.jsx)(`em`, { children: `made it off the page.` }),
                ],
              }),
              (0, y.jsx)(`p`, {
                className: `mt-8 max-w-sm text-muted-foreground`,
                children: `Web apps, native software, and research tools. Built solo and with teammates.`,
              }),
              (0, y.jsx)(`p`, {
                className: `mb-3 mt-10 text-sm`,
                children: `show me`,
              }),
              (0, y.jsx)(`div`, {
                className: `flex flex-wrap gap-2`,
                children: [`All`, ...new Set(e.flatMap((e) => e.tags))].map(
                  (e) =>
                    (0, y.jsx)(
                      k,
                      {
                        variant: `filter`,
                        "data-active": t === e,
                        "aria-pressed": t === e,
                        onClick: () => n(e),
                        "data-cursor": `filter: ${e.toLowerCase()}`,
                        children: e,
                      },
                      e,
                    ),
                ),
              }),
            ],
          }),
          (0, y.jsxs)(`div`, {
            className: `grid gap-20`,
            children: [
              r.map((e) =>
                (0, y.jsxs)(
                  `article`,
                  {
                    className: `group`,
                    children: [
                      (0, y.jsx)(`a`, {
                        href: e.live,
                        target: `_blank`,
                        rel: `noreferrer`,
                        className: `block overflow-hidden`,
                        "aria-hidden": `true`,
                        tabIndex: -1,
                        "data-cursor": `see it live ↗`,
                        children: (0, y.jsx)(x, {
                          project: e.visual,
                          large: !0,
                          imageWidth: e.visual.imageWidth,
                          imageHeight: e.visual.imageHeight,
                        }),
                      }),
                      (0, y.jsxs)(`div`, {
                        className: `mt-5 grid grid-cols-[minmax(0,1fr)_auto] items-start gap-5`,
                        children: [
                          (0, y.jsxs)(`div`, {
                            className: `min-w-0`,
                            children: [
                              (0, y.jsxs)(`p`, {
                                className: `text-xs text-muted-foreground`,
                                children: [e.number, ` / `, e.tags.join(` · `)],
                              }),
                              (0, y.jsx)(`h3`, {
                                className: `mt-1 font-serif text-4xl`,
                                children: (0, y.jsx)(`a`, {
                                  href: e.live,
                                  target: `_blank`,
                                  rel: `noreferrer`,
                                  children: e.title,
                                }),
                              }),
                              (0, y.jsx)(`p`, {
                                className: `mt-2 max-w-xl text-muted-foreground`,
                                children: e.blurb,
                              }),
                            ],
                          }),
                          (0, y.jsx)(k, {
                            asChild: !0,
                            variant: `paper`,
                            size: `icon`,
                            children: (0, y.jsx)(`a`, {
                              href: e.code,
                              target: `_blank`,
                              rel: `noreferrer`,
                              "aria-label": `${e.title} on GitHub`,
                              "data-cursor": `read the code ↗`,
                              children: (0, y.jsx)(a, { className: `h-5 w-5` }),
                            }),
                          }),
                        ],
                      }),
                    ],
                  },
                  e.title,
                ),
              ),
              r.length === 0 &&
                (0, y.jsx)(`p`, {
                  className: `py-24 text-muted-foreground`,
                  children: `That shelf is being rearranged. Try another filter.`,
                }),
              (0, y.jsxs)(`div`, {
                className: `flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-border pt-10`,
                children: [
                  (0, y.jsxs)(`p`, {
                    className: `font-serif text-3xl`,
                    children: [
                      `interested?`,
                      ` `,
                      (0, y.jsx)(`span`, {
                        className: `text-muted-foreground`,
                        children: `there's more.`,
                      }),
                    ],
                  }),
                  (0, y.jsx)(o, {}),
                ],
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
var Y = i.cutoutAnchor.desktopX,
  X = i.cutoutAnchor.desktopY,
  xt = i.cutoutAnchor.handXPercent / 100,
  St = i.cutoutAnchor.handYPercent / 100,
  Ct = [
    `you found the builder.`,
    `easy on the pixels.`,
    `yes, even this has an edge case.`,
    `my layout is getting a stress test.`,
    `let’s move this experiment to a conversation.`,
    `drop me a line: ${ke}`,
  ];
function wt({ visible: e, phone: t = !1, imgRef: n }) {
  let r = (0, w.useRef)(null),
    [i, a] = (0, w.useState)({ x: 0, y: 0 }),
    [o, s] = (0, w.useState)(!1),
    [l, u] = (0, w.useState)(!1),
    [d, f] = (0, w.useState)(0),
    [p, m] = (0, w.useState)(``),
    h = Math.min(1.8, Math.max(0.6, 1 + i.y / 400)),
    g = 1 / Math.sqrt(h),
    _ = Math.max(-25, Math.min(25, i.x / 12)),
    v =
      o && (h > 1.5 || h < 0.7 || Math.abs(_) > 20)
        ? `the pixels are filing a bug report.`
        : Ct[Math.min(d, Ct.length - 1)],
    b = l || o;
  ((0, w.useEffect)(() => {
    b && M(-2);
  }, [b]),
    (0, w.useEffect)(() => {
      if (!b) {
        m(``);
        return;
      }
      let e = 0,
        t = window.setInterval(() => {
          ((e += 1),
            m(v.slice(0, e)),
            e >= v.length && window.clearInterval(t));
        }, 26);
      return () => window.clearInterval(t);
    }, [b, v]));
  let x = () => {
    (r.current && (Math.abs(i.x) > 20 || Math.abs(i.y) > 20) && f((e) => e + 1),
      (r.current = null),
      s(!1),
      a({ x: 0, y: 0 }));
  };
  return (0, y.jsxs)(y.Fragment, {
    children: [
      (0, y.jsxs)(`div`, {
        "aria-live": `polite`,
        style: t
          ? {
              left: `-0.5rem`,
              top: `22%`,
              transitionTimingFunction: `cubic-bezier(.34,1.56,.64,1)`,
            }
          : {
              left: `${Y - 4}vw`,
              top: `${X + 16}vh`,
              transitionTimingFunction: `cubic-bezier(.34,1.56,.64,1)`,
            },
        className: c(
          `absolute z-10 w-max max-w-[16rem] -translate-x-full whitespace-pre-line rounded-[18px_18px_5px_18px] border border-cursor-border bg-cursor px-4 py-2 text-sm text-cursor-foreground shadow-lg transition-[opacity,scale] duration-300`,
          t && `max-w-[calc(42vw-1.5rem)]`,
          b ? `scale-100 opacity-100` : `scale-90 opacity-0`,
        ),
        children: [
          p,
          (0, y.jsx)(`span`, { className: `animate-pulse`, children: `|` }),
        ],
      }),
      (0, y.jsx)(`img`, {
        ref: n,
        src: De,
        alt: `Amrit Kang`,
        width: 1077,
        height: 1460,
        loading: `eager`,
        draggable: !1,
        onContextMenu: (e) => e.preventDefault(),
        "data-cursor": ``,
        onPointerEnter: () => u(!0),
        onPointerLeave: () => u(!1),
        onPointerDown: (e) => {
          (e.currentTarget.setPointerCapture(e.pointerId),
            (r.current = { x: e.clientX, y: e.clientY }),
            s(!0));
        },
        onPointerMove: (e) => {
          r.current &&
            a({ x: e.clientX - r.current.x, y: e.clientY - r.current.y });
        },
        onPointerUp: x,
        onPointerCancel: x,
        className: c(
          t
            ? `relative block h-auto w-full touch-none select-none`
            : `pointer-events-auto absolute w-[38vw] h-auto max-w-none touch-none select-none`,
          o ? `cursor-grabbing` : `cursor-grab`,
          e ? `opacity-100` : `opacity-0`,
        ),
        style: {
          ...(t
            ? {}
            : {
                left: `${Y}vw`,
                top: `${X}vh`,
                translate: `-${xt * 100}% -${St * 100}%`,
              }),
          transformOrigin: `${xt * 100}% ${St * 100}%`,
          transform: `skewX(${-_}deg) scale(${(l && !o ? 1.04 : 1) * g}, ${(l && !o ? 1.04 : 1) * h})`,
          filter: b
            ? `drop-shadow(0 24px 30px rgb(0 0 0 / 0.22))`
            : `drop-shadow(0 6px 10px rgb(0 0 0 / 0.08))`,
          transition: o
            ? `filter .3s`
            : `transform .9s cubic-bezier(.2,2.2,.4,.8), filter .3s, opacity .4s`,
        },
      }),
    ],
  });
}
function Z({ className: e, rotate: t = -10, children: n }) {
  return (0, y.jsx)(`p`, {
    className: c(
      `font-hand text-[1.05rem] leading-[1.3] tracking-[0.08em] text-foreground/75`,
      e,
    ),
    style: { rotate: `${t}deg` },
    children: n,
  });
}
function Q({ d: e, head: t, className: n, style: r }) {
  return (0, y.jsxs)(`svg`, {
    "aria-hidden": `true`,
    viewBox: `0 0 60 60`,
    className: c(`absolute h-10 w-10 overflow-visible text-foreground/70`, n),
    style: r,
    children: [
      (0, y.jsx)(`path`, {
        d: e,
        fill: `none`,
        stroke: `currentColor`,
        strokeWidth: `1.8`,
        strokeLinecap: `round`,
      }),
      (0, y.jsx)(`path`, {
        d: t,
        fill: `none`,
        stroke: `currentColor`,
        strokeWidth: `1.8`,
        strokeLinecap: `round`,
        strokeLinejoin: `round`,
      }),
    ],
  });
}
var $ = `inline-flex items-center justify-between gap-10 rounded-xl px-5 text-[1.05rem] transition-colors`;
function Tt() {
  let e = (0, w.useRef)(null),
    t = (0, w.useRef)(null),
    r = (0, w.useRef)(null),
    [o, s] = (0, w.useState)({ seen: !1, reached: !1 }),
    [l, u] = (0, w.useState)(``),
    d = o.seen,
    p = (0, w.useRef)(null),
    m = (0, w.useRef)(null),
    [h, g] = (0, w.useState)(null),
    [v, b] = (0, w.useState)(!1);
  ((0, w.useEffect)(() => {
    let t = () => {
      let t = r.current,
        n = e.current;
      if (!t || !n) return;
      let i = t.getBoundingClientRect(),
        a = n.getBoundingClientRect(),
        o = ((i.right - a.left) / window.innerWidth) * 100 + 0.8,
        s = ((i.top - a.top + i.height * 0.55) / window.innerHeight) * 100,
        c = p.current;
      if (window.innerWidth < 768 && c) {
        let e = c.getBoundingClientRect(),
          t = a.width,
          n = [i.right - a.left + 6, i.top - a.top + i.height * 0.55],
          r = [e.left - a.left + e.width * xt, e.top - a.top + e.height * St],
          o = R(
            L(
              [
                n,
                [t * 0.9, n[1] + 36],
                [t * 0.95, (n[1] + r[1]) / 2],
                [r[0] + 44, r[1] - 80],
                r,
              ],
              1,
              1,
            ),
          );
        g({ d: o, y0: n[1], y1: r[1], w: t, h: a.height });
      }
      let l = Math.max(o + 6, 31);
      u(
        Le([
          [o, s],
          [l, s - 4],
          [l + 14, 42],
          [53, 30],
          [54, 16],
          [68, 10],
          [Y - 4, X - 6],
          [Y, X],
        ]),
      );
    };
    (t(), document.fonts?.ready.then(t));
    let n = p.current;
    return (
      n?.addEventListener(`load`, t),
      window.addEventListener(`resize`, t),
      () => {
        (n?.removeEventListener(`load`, t),
          window.removeEventListener(`resize`, t));
      }
    );
  }, []),
    (0, w.useEffect)(() => {
      if (!h) return;
      let t = 0,
        n = () => {
          t = 0;
          let n = e.current,
            r = m.current;
          if (!n || !r) return;
          let i = n.getBoundingClientRect().top,
            a = Math.min(
              1,
              Math.max(
                0,
                (window.innerHeight * 0.72 - (i + h.y0)) /
                  Math.max(1, h.y1 - h.y0),
              ),
            );
          ((r.style.strokeDashoffset = `${1 - a}`), b(a >= 0.98));
        },
        r = () => {
          t ||= requestAnimationFrame(n);
        };
      return (
        n(),
        window.addEventListener(`scroll`, r, { passive: !0 }),
        () => {
          (cancelAnimationFrame(t), window.removeEventListener(`scroll`, r));
        }
      );
    }, [h]),
    (0, w.useEffect)(() => {
      let n = e.current;
      if (!n) return;
      let r = 0,
        i = 0,
        a = !1,
        o = () => {
          let { top: e } = n.getBoundingClientRect(),
            c = +(e < window.innerHeight * 0.45),
            l = c - i;
          ((i = Math.abs(l) < 0.002 ? c : i + l * 0.045 + Math.sign(l) * 0.004),
            (i = Math.min(1, Math.max(0, i))),
            t.current && (t.current.style.strokeDashoffset = `${1 - i}`));
          let u = { seen: i > 0.3, reached: i >= 0.98 };
          (u.reached &&
            !a &&
            ((a = !0), N(`hi`, `you made it all the way here? hi.`)),
            s((e) => (e.seen === u.seen && e.reached === u.reached ? e : u)),
            (r = requestAnimationFrame(o)));
        };
      return ((r = requestAnimationFrame(o)), () => cancelAnimationFrame(r));
    }, []));
  let x = (e, t, n, r) => ({
    className: c(
      n,
      `transition-all duration-700`,
      e
        ? `translate-y-0 opacity-100 blur-0`
        : `translate-y-3 opacity-0 blur-sm`,
    ),
    style: { ...r, transitionDelay: e ? t : `0s` },
  });
  return (0, y.jsxs)(`section`, {
    id: `hi`,
    "data-analytics-section": `contact`,
    ref: e,
    className: `relative min-h-screen overflow-hidden border-t border-border px-5 pb-10 pt-28 sm:px-8 md:h-screen md:min-h-[720px] md:px-[4.5vw] md:pb-0 md:pt-[23vh]`,
    children: [
      h &&
        (0, y.jsx)(`svg`, {
          "aria-hidden": `true`,
          className: `pointer-events-none absolute left-0 top-0 md:hidden`,
          width: h.w,
          height: h.h,
          viewBox: `0 0 ${h.w} ${h.h}`,
          children: (0, y.jsx)(`path`, {
            ref: m,
            d: h.d,
            pathLength: `1`,
            strokeDasharray: `1`,
            style: { strokeDashoffset: 1 },
            fill: `none`,
            stroke: `currentColor`,
            strokeWidth: `1.8`,
            strokeLinecap: `round`,
          }),
        }),
      (0, y.jsxs)(`div`, {
        "aria-hidden": `true`,
        className: `pointer-events-none absolute inset-x-0 top-0 z-10 hidden h-screen md:block`,
        children: [
          (0, y.jsx)(`svg`, {
            viewBox: `0 0 1000 1000`,
            preserveAspectRatio: `none`,
            className: `absolute inset-0 h-full w-full`,
            children: (0, y.jsx)(`path`, {
              ref: t,
              "data-story-thread": `contact`,
              pathLength: `1`,
              strokeDasharray: `1`,
              style: { strokeDashoffset: 1 },
              d: l,
              fill: `none`,
              stroke: `currentColor`,
              strokeWidth: `3`,
              strokeLinecap: `round`,
            }),
          }),
          (0, y.jsx)(`svg`, {
            viewBox: `0 0 40 40`,
            className: c(
              `absolute h-14 w-14 transition-all duration-500`,
              o.reached ? `scale-100 opacity-100` : `scale-50 opacity-0`,
            ),
            style: {
              left: `calc(${Y}vw + 0.4rem)`,
              top: `calc(${X}vh - 3.4rem)`,
            },
            children: (0, y.jsx)(`path`, {
              d: `M9 4 L11 15 M23 7 L18 17 M33 17 L23 21`,
              fill: `none`,
              stroke: `currentColor`,
              strokeWidth: `2`,
              strokeLinecap: `round`,
            }),
          }),
          (0, y.jsx)(wt, { visible: o.reached }),
          (0, y.jsxs)(`div`, {
            ...x(o.reached, `.3s`, `absolute`, {
              left: `${Y + 5.5}vw`,
              top: `32vh`,
            }),
            children: [
              (0, y.jsxs)(Z, {
                className: `w-36`,
                rotate: -14,
                children: [
                  `code.`,
                  (0, y.jsx)(`br`, {}),
                  `chess.`,
                  (0, y.jsx)(`br`, {}),
                  `better questions.`,
                ],
              }),
              (0, y.jsx)(Q, {
                className: `-left-2 top-24`,
                d: `M30 4 C32 20 22 32 6 36`,
                head: `M6 36 L16 29 M6 36 L15 42`,
              }),
            ],
          }),
          (0, y.jsxs)(`div`, {
            ...x(o.reached, `.6s`, `absolute`, {
              left: `${Y + 5.5}vw`,
              top: `65vh`,
            }),
            children: [
              (0, y.jsxs)(Z, {
                className: `w-36`,
                rotate: -14,
                children: [
                  `there is always`,
                  (0, y.jsx)(`br`, {}),
                  `another good`,
                  (0, y.jsx)(`br`, {}),
                  `question.`,
                ],
              }),
              (0, y.jsx)(Q, {
                className: `-left-12 top-10`,
                d: `M40 18 C30 30 18 32 6 30`,
                head: `M6 30 L15 24 M6 30 L14 37`,
              }),
            ],
          }),
        ],
      }),
      (0, y.jsxs)(`div`, {
        ...x(d, `0s`, `relative md:max-w-[58vw]`),
        children: [
          (0, y.jsxs)(`div`, {
            className: `relative w-fit`,
            children: [
              (0, y.jsx)(Z, {
                className: `absolute -left-1 -top-14 hidden md:block`,
                rotate: -12,
                children: `who made this?`,
              }),
              (0, y.jsx)(Q, {
                className: `-left-8 -top-7 hidden md:block`,
                d: `M26 4 C12 10 6 22 10 36`,
                head: `M10 36 L4 27 M10 36 L16 29`,
              }),
              (0, y.jsxs)(`h2`, {
                className: `font-serif text-[clamp(3.5rem,6.6vw,7.5rem)] leading-[0.9] tracking-[-0.01em]`,
                children: [
                  (0, y.jsx)(`span`, { ref: r, children: `oh, hi.` }),
                  (0, y.jsx)(`br`, {}),
                  `i’m `,
                  (0, y.jsx)(`em`, { children: n.name.split(` `)[0] }),
                  `.`,
                ],
              }),
            ],
          }),
          (0, y.jsxs)(`p`, {
            className: `mt-4 text-[clamp(1.05rem,1.25vw,1.35rem)] leading-[1.2] text-muted-foreground`,
            children: [
              i.ending.firstLine,
              (0, y.jsx)(`br`, {}),
              i.ending.secondLine,
            ],
          }),
          (0, y.jsxs)(`p`, {
            className: `mt-7 font-serif text-[clamp(1.75rem,2.75vw,3rem)] leading-[1.08]`,
            children: [
              i.ending.prompt,
              (0, y.jsx)(`br`, {}),
              `worth `,
              (0, y.jsx)(`em`, { children: i.ending.emphasis }),
            ],
          }),
          (0, y.jsxs)(`div`, {
            className: `relative mt-7 flex w-fit flex-col items-start gap-3`,
            children: [
              (0, y.jsxs)(`a`, {
                href: `mailto:${ke}`,
                className: c(
                  $,
                  `min-w-64 bg-foreground py-3 text-background hover:bg-foreground/85`,
                ),
                "data-cursor": `send the interesting idea.`,
                children: [ke, ` `, (0, y.jsx)(a, { className: `h-4 w-4` })],
              }),
              (0, y.jsxs)(`div`, {
                className: `flex flex-wrap gap-3`,
                children: [
                  (0, y.jsxs)(`a`, {
                    href: j.linkedin,
                    target: `_blank`,
                    rel: `noreferrer`,
                    className: c(
                      $,
                      `border border-foreground/50 py-2.5 hover:bg-foreground/5 max-md:bg-background`,
                    ),
                    "data-cursor": `the professional version.`,
                    children: [
                      `LinkedIn `,
                      (0, y.jsx)(a, { className: `h-4 w-4` }),
                    ],
                  }),
                  (0, y.jsxs)(`a`, {
                    href: j.github,
                    target: `_blank`,
                    rel: `noreferrer`,
                    className: c(
                      $,
                      `border border-foreground/50 py-2.5 hover:bg-foreground/5 max-md:bg-background`,
                    ),
                    "data-cursor": `where the rabbit holes live.`,
                    children: [
                      `github `,
                      (0, y.jsx)(a, { className: `h-4 w-4` }),
                    ],
                  }),
                  (0, y.jsxs)(`a`, {
                    href: j.writing,
                    target: `_blank`,
                    rel: `noreferrer`,
                    className: c(
                      $,
                      `border border-foreground/50 py-2.5 hover:bg-foreground/5 max-md:bg-background`,
                    ),
                    "data-cursor": `notes from the build.`,
                    children: [
                      `projects `,
                      (0, y.jsx)(a, { className: `h-4 w-4` }),
                    ],
                  }),
                ],
              }),
              (0, y.jsxs)(`div`, {
                className: `homepage-utilities`,
                children: [
                  (0, y.jsx)(ShareMenu, { placement: `homepage_contact` }),
                  (0, y.jsxs)(`a`, {
                    href: "/Amrit-Kang-Resume.pdf",
                    children: [
                      (0, y.jsx)(_, { size: 15, "aria-hidden": `true` }),
                      `Read my résumé`,
                    ],
                  }),
                ],
              }),
              (0, y.jsxs)(`div`, {
                className: `absolute bottom-[-1.75rem] left-[calc(100%+5vw)] hidden items-end gap-1 md:flex`,
                children: [
                  (0, y.jsxs)(`div`, {
                    className: `relative mb-24`,
                    children: [
                      (0, y.jsxs)(Z, {
                        className: `w-36`,
                        rotate: -10,
                        children: [
                          `school days:`,
                          (0, y.jsx)(`br`, {}),
                          `a chessboard`,
                          (0, y.jsx)(`br`, {}),
                          `between classes.`,
                        ],
                      }),
                      (0, y.jsx)(Q, {
                        className: `-right-8 top-[4.5rem]`,
                        d: `M4 8 C8 22 18 30 34 30`,
                        head: `M34 30 L25 24 M34 30 L26 37`,
                      }),
                    ],
                  }),
                  (0, y.jsx)(G, {
                    src: A,
                    alt: `A chess knight beside Amrit`,
                    label: `Chess at school. Two years of Kathak.`,
                    size: `sm`,
                  }),
                ],
              }),
            ],
          }),
          (0, y.jsxs)(`div`, {
            className: `relative ml-auto mt-16 w-[72%] md:hidden`,
            children: [
              (0, y.jsx)(wt, { phone: !0, visible: v, imgRef: p }),
              (0, y.jsxs)(`div`, {
                className: `absolute bottom-[1%] right-[66%] flex w-40 flex-col items-center`,
                children: [
                  (0, y.jsxs)(Z, {
                    className: `mb-1 w-36 text-center`,
                    rotate: -8,
                    children: [
                      `school days:`,
                      (0, y.jsx)(`br`, {}),
                      `a chessboard`,
                      (0, y.jsx)(`br`, {}),
                      `between classes.`,
                    ],
                  }),
                  (0, y.jsx)(G, {
                    src: A,
                    alt: `A chess knight beside Amrit`,
                    label: `Chess at school. Two years of Kathak.`,
                    size: `sm`,
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
function Et() {
  let [e, t] = (0, w.useState)(null),
    [n, r] = (0, w.useState)(``);
  return (
    (0, w.useEffect)(() => {
      let e = (e) => {
          let n = e.detail;
          n.id !== `hover` && window.innerWidth < 768 && t(n);
        },
        n = (e) => {
          e.detail !== -1 && t(null);
        };
      return (
        window.addEventListener(`figure-open`, n),
        window.addEventListener(`cursor-comment`, e),
        () => {
          (window.removeEventListener(`figure-open`, n),
            window.removeEventListener(`cursor-comment`, e));
        }
      );
    }, []),
    (0, w.useEffect)(() => {
      if ((r(``), !e)) return;
      let n = 0,
        i = 0,
        a = window.setInterval(() => {
          ((n += 1),
            r(e.text.slice(0, n)),
            n >= e.text.length &&
              (window.clearInterval(a),
              (i = window.setTimeout(
                () => t((t) => (t === e ? null : t)),
                3800,
              ))));
        }, 32);
      return () => {
        (window.clearInterval(a), window.clearTimeout(i));
      };
    }, [e]),
    (0, y.jsx)(`div`, {
      "aria-hidden": `true`,
      className: `pointer-events-none fixed bottom-5 left-4 z-[90] md:hidden`,
      children: (0, y.jsx)(`div`, {
        className: c(
          `origin-bottom-left whitespace-nowrap rounded-[24px_24px_24px_2px] border-2 border-cursor-border bg-cursor px-4 py-2 text-sm font-medium text-cursor-foreground transition-[opacity,scale] duration-300 [filter:drop-shadow(4px_4px_5px_rgb(46_144_250/0.16))]`,
          e ? `scale-100 opacity-100` : `scale-75 opacity-0`,
        ),
        style: { transitionTimingFunction: `cubic-bezier(.34,1.56,.64,1)` },
        children: n || ` `,
      }),
    })
  );
}
function Dt({ visible: e }) {
  let t = (0, w.useRef)(null),
    [n, r] = (0, w.useState)(null),
    [i, a] = (0, w.useState)(``),
    [o, s] = (0, w.useState)(!1),
    l = (0, w.useRef)(() => {});
  return (
    (0, w.useEffect)(() => {
      let e = { x: -200, y: -200 },
        n = { x: -200, y: -200 },
        i = 0,
        a = () => {
          ((n.x += (e.x - n.x) * 0.28), (n.y += (e.y - n.y) * 0.28));
          let r = t.current;
          if (r) {
            let e = r.firstElementChild,
              t = e?.offsetWidth ?? 0,
              i = e?.offsetHeight ?? 0,
              a = n.x + 14 + t > window.innerWidth - 8,
              o = n.y + 16 + i > window.innerHeight - 8,
              s = a ? n.x - 14 - t : n.x + 14,
              c = o ? n.y - 16 - i : n.y + 16;
            if (
              ((r.style.transform = `translate3d(${Math.max(8, s)}px, ${Math.max(8, c)}px, 0)`),
              e)
            ) {
              let t = [`24px`, `24px`, `24px`, `24px`];
              ((t[o ? (a ? 2 : 3) : +!!a] = `2px`),
                (e.style.borderRadius = t.join(` `)),
                (e.style.transformOrigin = `${o ? `bottom` : `top`} ${a ? `right` : `left`}`));
            }
          }
          i =
            Math.abs(e.x - n.x) + Math.abs(e.y - n.y) > 0.3
              ? requestAnimationFrame(a)
              : 0;
        };
      l.current = () => {
        i ||= requestAnimationFrame(a);
      };
      let o = (t) => {
          (e.x === -200 && ((n.x = t.clientX), (n.y = t.clientY)),
            (e.x = t.clientX),
            (e.y = t.clientY),
            s(!0),
            (i ||= requestAnimationFrame(a)));
        },
        c = ``,
        u = (e) => {
          let t =
            (e.target instanceof Element
              ? e.target.closest(`[data-cursor]`)
              : null
            )?.dataset.cursor ?? ``;
          t !== c &&
            ((c = t),
            r(
              t
                ? { id: `hover`, text: t, fade: !1 }
                : (e) => (e?.id === `hover` ? null : e),
            ));
        },
        d = (e) => r(e.detail);
      (window.addEventListener(`pointermove`, o, { passive: !0 }),
        window.addEventListener(`pointerover`, u, { passive: !0 }));
      let f = (e) => {
        e.detail !== -1 && r(null);
      };
      return (
        window.addEventListener(`figure-open`, f),
        window.addEventListener(`cursor-comment`, d),
        () => {
          (cancelAnimationFrame(i),
            window.removeEventListener(`pointermove`, o),
            window.removeEventListener(`pointerover`, u),
            window.removeEventListener(`figure-open`, f),
            window.removeEventListener(`cursor-comment`, d));
        }
      );
    }, []),
    (0, w.useEffect)(() => {
      l.current();
    }, [i]),
    (0, w.useEffect)(() => {
      if ((a(``), !n)) return;
      let e = 0,
        t = 0,
        i = window.setInterval(() => {
          ((e += 1),
            a(n.text.slice(0, e)),
            e >= n.text.length &&
              (window.clearInterval(i),
              n.fade &&
                (t = window.setTimeout(
                  () => r((e) => (e === n ? null : e)),
                  4500,
                ))));
        }, 32);
      return () => {
        (window.clearInterval(i), window.clearTimeout(t));
      };
    }, [n]),
    (0, y.jsx)(`div`, {
      ref: t,
      "aria-hidden": `true`,
      className: `pointer-events-none fixed left-0 top-0 z-[100] hidden will-change-transform motion-reduce:hidden lg:block`,
      style: { transform: `translate3d(-200px, -200px, 0)` },
      children: (0, y.jsx)(`div`, {
        className: c(
          `origin-top-left whitespace-nowrap rounded-[2px_24px_24px_24px] border-2 border-cursor-border bg-cursor px-4 py-2 text-sm font-medium text-cursor-foreground transition-[opacity,scale] duration-300 [filter:drop-shadow(4px_4px_5px_rgb(46_144_250/0.16))]`,
          e && o && n !== null ? `scale-100 opacity-100` : `scale-75 opacity-0`,
        ),
        style: { transitionTimingFunction: `cubic-bezier(.34,1.56,.64,1)` },
        children: i || ` `,
      }),
    })
  );
}
export { Ue as default };
