# raymond-s-kim.github.io

Personal research website of Raymond S. Kim, built with the [al-folio](https://github.com/alshedivat/al-folio) Jekyll theme (MIT license, see `LICENSE`).

A GitHub Action builds the site on every push to `main` and publishes it to the `gh-pages` branch. Do not edit `gh-pages` by hand.

## Change the site

Edit a file, then commit and push. The **Actions** tab shows the build. The site updates in a few minutes.

| To change | Edit |
|---|---|
| Name, description, URL | `_config.yml` (top of the file) |
| Bio, subtitle under your name | `_pages/about.md` |
| Profile photo | `assets/img/prof_pic.jpg` |
| Email, Scholar, LinkedIn, CV icons | `_data/socials.yml` |
| News on the about page | one file per item in `_news/` |
| Publications | `_bibliography/papers.bib` |
| Paper thumbnails (clips or images) | `assets/img/publication_preview/` |
| Project cards | one file per project in `_projects/` |
| Card clips and stills | `assets/video/projects/`, `assets/img/projects/` |
| Full project pages | `projects/<name>/index.html` and its `media/` folder |
| CV | replace `assets/pdf/Raymond_Kim_CV.pdf` (same file name) |

### Add a paper

Add an entry to `_bibliography/papers.bib`. These extra fields control how it shows on the site, and visitors do not see them in the BibTeX:

| Field | Effect |
|---|---|
| `abbr = {ICRA}` | venue badge |
| `selected = {true}` | also listed on the about page |
| `preview = {clip.mp4}` | thumbnail clip or image from `assets/img/publication_preview/` |
| `preview_poster = {still.jpg}` | still frame shown before the clip plays |
| `website = {/projects/name/}` | "Website" button |
| `html`, `video`, `doi` | "HTML", "Video" and "DOI" buttons |
| `abstract = {...}` | "Abs" button |
| `bibtex_show = {true}` | "Bib" button |

Keep preview clips small: about 480 px wide, 10 s or less, no audio.

### Add a news item

Make a file in `_news/` such as `2027-02-01-new-paper.md`:

```
---
layout: post
date: 2027-02-01 09:00:00-0700
inline: true
related_posts: false
---

One sentence about the news. [Link](https://...).
```

The about page shows the 5 newest items, with month and year only.

### Add a project

1. Put the full page in `projects/<name>/index.html` with its `media/` folder. Start the file with front matter and put the top bar right after `<body>`:
   ```
   ---
   layout: null
   ---
   <!DOCTYPE html>
   ...
   <body>
   {% include topbar.html width="960px" %}
   ```
2. Add a card in `_projects/<name>.md`. Copy an existing one and change `title`, `description`, `img`, `video`, `importance` (order), `category` (`sandia` or `georgia tech`) and `redirect: /projects/<name>/`. Delete `soon: true` when a "coming soon" page opens fully.

## Preview on your computer (optional)

With Docker installed, run this in the repo folder:

```
docker compose pull
docker compose up
```

Then open http://localhost:8080.

## Local changes to the theme

These files override the theme's own versions. They are short and marked at the top.

| File | Change |
|---|---|
| `_layouts/bib.liquid` | wider paper thumbnails; clips play muted on a loop with a poster |
| `_includes/projects.liquid` | project cards with clips, 16:10 media, "coming soon" badge |
| `_includes/news.liquid` | news dates show month and year |
| `_includes/topbar.html` | top bar for the hand-built project pages |
| `_sass/_publications.scss` | theme file plus a short block of site styles at the end |

Other notes:

- `projects/*` is excluded from the HTML minifier in `_config.yml`, so the hand-built pages stay as written.
- The 3D viewer's library files in `projects/sandia-hand/vendor/` end in `.min.js` so the theme's JS minifier skips them.
- The `projects` collection has `output: false`. The cards link to the hand-built pages.
