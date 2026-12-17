import React from "react";
import { allWork } from "./workArchive.js";
import { createRoot } from "react-dom/client";
import WorkDirectory from "./WorkDirectory.jsx";
import { ProfilePage } from "./ProfilePages.jsx";
import LiveStory from "./LiveStory.jsx";
import { projects } from "./portfolioContent.js";
import { identity } from "./storyProfile.js";

const records = projects.map((p) => ({
  ...p,
  slug: p.id,
  category: p.kind.split(" · ")[0],
  tags: [p.kind.includes("TEAM") ? "Team projects" : "Personal projects"],
  image: "/images/projects/" + p.image,
  repository: identity.github + "/" + p.id,
  description: p.description + " " + p.contribution,
}));
const featuredPatches = [
  {
    organization: "apple",
    project: "swift-collections",
    title: "Fix index tracking when a spanwise zip exits early.",
    href: "https://github.com/apple/swift-collections/pull/888",
  },
  {
    organization: "flisk-sh",
    project: "flisk-cli",
    title: "Fix Docker imports reporting preserved restart policies as dropped.",
    href: "https://github.com/flisk-sh/flisk-cli/pull/791",
  },
  {
    organization: "OneBusAway",
    project: "onebusaway-ios",
    title: "Cache unresolved transit region lookups on iOS.",
    href: "https://github.com/OneBusAway/onebusaway-ios/pull/2206",
  },
  {
    organization: "swiftlang",
    project: "swiftly",
    title: "Write configuration keys in a stable order.",
    href: "https://github.com/swiftlang/swiftly/pull/629",
  },
  {
    organization: "highlightjs",
    project: "highlight.js",
    title: "Keep Swift member names intact when they start with a keyword.",
    href: "https://github.com/highlightjs/highlight.js/pull/4600",
  },
  {
    organization: "jenkinsci",
    project: "plugin-installation-manager-tool",
    title: "Publish stable download URLs for release assets.",
    href: "https://github.com/jenkinsci/plugin-installation-manager-tool/pull/1010",
  },
  {
    organization: "pmd",
    project: "pmd",
    title: "Teach the Java CloseResource rule which cleanup methods a resource requires.",
    href: "https://github.com/pmd/pmd/pull/7452",
  },
];
const patches = [
  ...featuredPatches,
  {
    organization: "flisk-sh",
    project: "flisk",
    title: "A schema for service configuration.",
    href: "https://github.com/flisk-sh/flisk/pull/416",
  },
  {
    organization: "muneer406",
    project: "Sudoku-Solver-Python",
    title: "Keep grid corrections on retry.",
    href: "https://github.com/muneer406/Sudoku-Solver-Python/pull/4",
  },
  {
    organization: "Muneer320",
    project: "ReGit",
    title: "Clarify agent editing branches.",
    href: "https://github.com/Muneer320/ReGit/pull/16",
  },
];
const route = location.pathname.split("/").filter(Boolean).join("/");
const profile = route && route !== "work";
if (profile) {
  const css = document.createElement("link");
  css.rel = "stylesheet";
  css.href = "/story-style/pages.css";
  document.head.append(css);
  document.title = route.split("/").at(-1) + " — Amrit Kang";
}
createRoot(document.getElementById("root")).render(
  profile ? (
    <ProfilePage route={route} patches={patches} />
  ) : route === "work" ? (
    <WorkDirectory projectRecords={allWork(records)} />
  ) : (
    <LiveStory projectRecords={records} upstreamRecords={featuredPatches} />
  ),
);
