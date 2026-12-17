# Amrit Kang — Portfolio

A story-led portfolio for Amrit Kang, built with React and Vite. It introduces Amrit through her interests and education, then follows a timeline through selected work, community events, open-source contributions, and contact.

## Run locally

```sh
npm install
npm run dev
```

`npm run build` produces a static site in `dist/`. `npm run preview` previews the production build.

`npm run test:e2e` runs the desktop and phone flow checks using installed Google Chrome. The active suite checks navigation, filtering, thread animation, project details, assets, and contact links. `npm run format` formats the source.

## Current portfolio

The entry point in `src/main.jsx` renders the illustrated story, work directory, and profile pages. The story and rabbit-hole animations, object artwork, and styles are adapted from the browser build of [muneer320.tech](https://muneer320.tech/). Desktop scrolling moves the story horizontally. Phones use the vertical illustrated layout.

## Edit

- `src/storyProfile.js` contains Amrit’s identity, navigation, interests, and timeline.
- `src/portfolioContent.js` contains the projects and photo descriptions.
- `src/LiveStory.jsx`, `src/RabbitHole.jsx`, and `src/WorkDirectory.jsx` render the animated screens.
- `src/ProfilePages.jsx` renders the supporting pages and project writeups.
- `public/images/story/`, `public/story-style/`, and `public/fonts/` hold local visual assets.

When deploying, configure the static host to serve `index.html` for application routes such as `/work/` and `/about/`.

## Content sources

The project descriptions and screenshots come from the project repositories and supplied material. Team contributions are described as team work, and local screenshots use demo data. The résumé is the source for education and CGPA. The degree is listed as B.Sc. Computer Science.

Event facts and photographs were supplied by Amrit:

- Sunbeam: an all-girls hackathon across 40 cities globally; Amrit was the main organizer for Bengaluru, hosted at Scaler. The first three supplied images are the organizer portrait, team, and community photographs.
- TinyFish: three back-to-back Bengaluru hackathons; Amrit was Event Lead from Ignite Room. The supplied photos document Quad AI and Scaler. The third venue and event dates have not been supplied, so neither is invented.
- Original event photos are copied into `public/images/events/`; they are not AI-edited.

The profile includes supplied personal details about school chess and two years of Kathak. ReGit is presented as a collaborative project.

GitHub contribution records checked November 4, 2026:

- https://github.com/flisk-sh/flisk/pull/416
- https://github.com/muneer406/Sudoku-Solver-Python/pull/4
- https://github.com/Muneer320/ReGit/pull/16
- https://github.com/Muneer320/ReGit/pull/15

Wishlist photographs:

- Bubble machine: https://www.discopartylight.com/bubble-machines/180.html
- Barbie Dreamhouse: https://www.mykingdom.com.vn/en/products/ngoi-nha-trong-mo-cua-barbie-phien-ban-2023-hmx10

Earlier simulated demos remain only in inactive source.
