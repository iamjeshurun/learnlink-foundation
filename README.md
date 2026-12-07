# LearnLink Foundation website

Learn • Share • Empower. A static website for the LearnLink Foundation student project (Fundraising, Resource Mobilization and Development course): Ghana's learning challenge, a directory of 25 funders, the Pencils of Promise Ghana guest presentation, nine fundraising lessons and an APA 7 source list.

Built with [Astro](https://astro.build) (static output), plain CSS and a little client-side JavaScript (mobile menu, directory filters, video chapter links).

## Requirements

- Node.js 22.23.4 or newer (`.node-version` pins 24)
- npm

## Commands

Install dependencies (uses the lockfile):

```bash
npm ci
```

Run locally with live reload at http://localhost:4321:

```bash
npm run dev
```

Build the production site into `dist/`:

```bash
npm run build
```

Preview the built production output at http://localhost:4321:

```bash
npm run preview
```

## Editing content

| What | File |
| --- | --- |
| Donor directory (25 entries, 10:10:5) | `src/data/donors.json` |
| References (APA 7) and in-text citations | `src/data/references.json` |
| Team profiles | `src/data/team.json` (photos in `public/images/team/`) |
| Video details, summary and chapters | `src/data/video.json` |
| Pages | `src/pages/*.astro` |
| Colours and typography | `src/styles/global.css` |

Citations use `<Cite id="..." />`, which links to `/sources#<id>`. An unknown id stops the build, so broken citations cannot be published.

## Video

The presentation is served from the site itself at `/media/learnlink-presentation.mp4` (`public/media/`). It is a compressed copy of the original recording: 1920×1080 H.264 (High), 16 fps, AAC mono, with fast-start metadata, 73.9 MB, 1:01:37. The original recording is not stored in this repository. The file is a normal Git object (not Git LFS) and is under GitHub's 100 MB per-file limit.

## Deploying on Render (free Static Site)

The repository includes `render.yaml`, a Render Blueprint.

| Setting | Value |
| --- | --- |
| Service type | Static Site (free) |
| Branch | `main` |
| Build command | `npm ci && npm run build` |
| Publish directory | `dist` |
| Environment | `NODE_VERSION=24` |

The live site (https://learnlink-foundation.onrender.com) was created as a **Static Site** from this repository's public URL with the settings above. Render does not auto-deploy public-URL repositories, so after pushing to `main`, open the service in the Render Dashboard and choose **Manual Deploy → Deploy latest commit**. (Connecting the repo through Render's GitHub app, or using **New → Blueprint** with `render.yaml`, enables automatic deploys.)

Each page builds to `<route>/index.html`, so `/donors` and `/donors/` both open directly and survive a refresh.

## What is not in this repository

The source moodboard PDF, the raw meeting recording, working transcripts and the private handoff notes are deliberately excluded (see `.gitignore`).
