# raymond-site

Personal research website for Raymond Kim. GitHub Pages builds it with Jekyll each time you push.

## Before you push: check these

The repo must be public on a free GitHub plan. Everything in it is public, including the git history.

| Item | Where | Why to check |
|---|---|---|
| Funding amounts | `Raymond_Kim_CV.pdf` | The phone number is removed. The dollar amounts are still in the CV. |
| Results from unsubmitted drafts | `projects/constraint-id/` ("One network for many mechanisms", "Eight real mechanisms", model updating) | This content comes from the RA-L and T-RO drafts. Make sure it is cleared for public release. |

The full "Taking a Second Look" page is not in this repo. Only the coming-soon page is here.

## Put the site online (first time)

1. On GitHub, make a new **public** repository named `<username>.github.io`. Use your own GitHub username.
2. Put these files in it. The easiest way on Windows is GitHub Desktop:
   - File > Add local repository > choose this folder > "create a repository".
   - Commit, then "Publish repository". Pick the `<username>.github.io` repo name and clear "Keep this code private".
   - With git on the command line, run this in the folder instead:
     ```
     git init
     git add .
     git commit -m "First version of the site"
     git branch -M main
     git remote add origin https://github.com/<username>/<username>.github.io.git
     git push -u origin main
     ```
3. On GitHub, open the repo, then Settings > Pages. Set Source to "Deploy from a branch", branch `main`, folder `/ (root)`. Save.
4. Wait 1 to 2 minutes. The site is at `https://<username>.github.io`. The Actions tab shows the build status.
5. In `_config.yml`, set `url: "https://<username>.github.io"`. This gives a preview image when you share the link on LinkedIn or Slack.

If you use a different repo name, such as `website`, the site is at `https://<username>.github.io/website/`. Then also set `baseurl: "/website"` in `_config.yml`.

## Change the site

Edit a file on github.com (pencil icon) or on your computer, then commit and push. The site updates in about a minute.

| To change | Edit |
|---|---|
| Name, role line, email, Scholar, LinkedIn, CV link | `_config.yml` |
| Bio paragraphs and photo | `index.html` (top section) and `media/raymond.jpg` |
| Project cards on the homepage (order, text, badges) | `_data/projects.yml` |
| Publications | `_data/publications.yml` |
| Talks and media | `_data/talks.yml` |
| Honors | `_data/honors.yml` |
| Top bar links | `_includes/topbar.html` |
| Footer | `_includes/footer.html` (the year and "last updated" fill in on each build) |
| Homepage look (colors, spacing) | `assets/site.css` |
| A project page | `projects/<name>/index.html` and its `media/` folder |
| CV | Replace `Raymond_Kim_CV.pdf` with a file of the same name |

### Add a paper

Copy one entry in `_data/publications.yml` and change the fields. Your name is made bold automatically. A link that starts with `/` goes to a page on this site.

```yaml
- id: C6
  type: conference
  authors: R. Kim, J. E. Slightam
  title: Your Paper Title
  venue: IEEE ICRA
  details: "2027"
  links:
    - { label: Paper, url: "https://doi.org/..." }
    - { label: Project, url: /projects/thumb-impedance/ }
```

### Add a project page

1. Make a folder `projects/<new-name>/` with an `index.html` and a `media/` folder. Copying an existing project folder is the easiest start.
2. The first lines of `index.html` must be the front matter, and the top bar goes right after `<body>`:
   ```
   ---
   layout: null
   ---
   <!DOCTYPE html>
   ...
   <body>
   {% include topbar.html width="960px" %}
   ```
3. Put a card clip and still in `media/cards/` (a 16:10 MP4 and a JPG, a few MB at most).
4. Add an entry to `_data/projects.yml` with the same `slug` as the folder name.

### Open a "coming soon" page

Replace the page's `index.html` with the full page. In `_data/projects.yml`, delete the line `soon: true` for that project.

## Preview on your computer (optional)

You do not need this to publish. To see changes before you push, install Ruby, then run in this folder:

```
bundle install
bundle exec jekyll serve
```

Open http://localhost:4000.

## Notes

- Files and folders whose names start with `_` are templates and data. They do not appear on the site as files.
- Keep each file under 50 MB. GitHub refuses files over 100 MB.
- The 3D hand viewer on `projects/sandia-hand/` loads three.js and the hand model from that folder, so it works with no outside service.
