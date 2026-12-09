# PARAPET Research website

Source of **https://parapet-research.github.io**.

The site is built with Jekyll and published automatically: push to `main`, and
about a minute later the change is live. You can follow each build in the
repository's **Actions** tab. If a build fails, the site keeps showing the
previous version, and the failed run says which file has the problem.

Right now the site has one page, **[Publications](https://parapet-research.github.io/publications/)**.
The site root redirects to it until there is a homepage.

---

## Adding a publication

Each paper is one small file in [`_publications/`](_publications/). You do not
need to touch any other file.

1. **Make your project page first.** Use the
   [project--template](https://github.com/parapet-research/project--template)
   repository. Your page will live at
   `https://parapet-research.github.io/<your-repo-name>/`.

2. **Create the file** `_publications/YYYY-short-name.md`, for example
   `_publications/2027-robust-fusion.md`. The easiest way is to copy an existing
   file and change it. The file name only needs to be unique. It also becomes
   the paper's anchor on the page (`/publications/#2027-robust-fusion`).

3. **Fill it in:**

   ```yaml
   ---
   title: "Robust Fusion: A Short Descriptive Subtitle"
   date: 2027-03-14          # sorts the list, newest first
   venue: "CVPR"             # or "Preprint", "NeurIPS", "IEEE TPAMI", ...
   year: 2027

   image: "2027-robust-fusion.gif"   # square image in assets/images/publications/

   authors:
     - name: "Jane Doe"
       url: "https://janedoe.github.io"     # optional: makes the name a link
     - name: "John Smith"                   # no url: plain text
     - member: jane-doe                     # or take name + link from _data/members.yml

   summary: >-
     Two to four sentences on what the paper does and why it matters. About
     60 words fills four lines on a laptop. *Markdown* works here.

   paper_url: "https://arxiv.org/abs/2703.01234"
   code_url: "https://github.com/parapet-research/robust-fusion"
   project_url: "https://parapet-research.github.io/robust-fusion/"

   bibtex: |
     @inproceedings{doe2027robust,
       title     = {Robust Fusion: A Short Descriptive Subtitle},
       author    = {Doe, Jane and Smith, John},
       booktitle = {CVPR},
       year      = {2027}
     }
   ---
   ```

4. **Commit and push to `main`.** Check the Actions tab, then the page.

### Fields

| Field | Required | What it does |
|:---|:---|:---|
| `title` | yes | The paper title. It links to `project_url`, or to `paper_url` if there is no project page yet. |
| `date` | yes | Only used to sort the list, newest first. Use the publication or arXiv v1 date, written `YYYY-MM-DD`. If you leave it out, the paper jumps to the top. |
| `venue` | no | Shown as e.g. `CVPR · 2027`. Use `"Preprint"` for arXiv-only papers. |
| `year` | no | Shown after the venue. |
| `image` | no | The square picture to the left of the entry: a file name in [`assets/images/publications/`](assets/images/publications/), or a full URL. Leave it out and a placeholder tile is shown. See [The image](#the-image). |
| `authors` | no | In paper order. Each author is either `name` (+ optional `url`) or `member` (an id from [`_data/members.yml`](_data/members.yml)). |
| `summary` | no | The short description under the venue. Keep it to about four lines. |
| `paper_url` | no | **Paper** button (arXiv, PDF, or publisher page). |
| `bibtex` | no | **Cite** button: opens a popup with this BibTeX and a Copy button. |
| `code_url` | no | **Code** button. |
| `project_url` | no | **Project** button, and the link on the title. |

A button only appears when its field is filled in. If the code is not released
yet, leave `code_url: ""` and the Code button stays hidden. Fill it in later and
push again.

### The image

Each entry has a square (1:1) picture on its left: a GIF, a still image, or a
short looping video. It also links to the project page.

1. **Make it square.** Anything else is cropped to its centre. It is shown at
   up to 240 × 240, so export it at **480 × 480**, which keeps it sharp on
   high-resolution screens.
2. **Save it** in [`assets/images/publications/`](assets/images/publications/),
   named after your paper file: `_publications/2027-robust-fusion.md` →
   `assets/images/publications/2027-robust-fusion.gif`.
3. **Point to it** in the paper file: `image: "2027-robust-fusion.gif"`.

Formats: `.gif`, `.jpg`, `.png`, `.webp`, `.svg`, or a `.mp4` / `.webm`
video. A video plays like a GIF: silent, looping, starting by itself.

**Prefer MP4 over GIF for anything animated.** The same clip is usually around
ten times smaller as an MP4, and every visitor downloads it. Keep any file
under about 2 MB. To turn a screen recording into a 480 × 480 MP4 with ffmpeg:

```bash
ffmpeg -i clip.mov -vf "crop='min(iw,ih)':'min(iw,ih)',scale=480:480" -an \
       -c:v libx264 -pix_fmt yuv420p -crf 28 -movflags +faststart 2027-robust-fusion.mp4
```

You can also use a full URL instead of a file name, for example an image that
is already on your project page:
`image: "https://parapet-research.github.io/robust-fusion/assets/figures/teaser.gif"`.

### Common mistakes

- **Put text in double quotes.** A title with a colon, like
  `title: Robust Fusion: A Subtitle`, breaks the file without quotes. If the
  text itself contains a `"`, use single quotes around it instead.
- **Indent the BibTeX** two spaces under `bibtex: |`, as in the example.
- **Keep the `---` lines** at the very top and bottom of the file.

---

## Members

[`_data/members.yml`](_data/members.yml) is where people in the unit will be
listed, each under a short id such as `jane-doe`. **Nothing from it is shown on
the site yet.** It will feed the future Members page.

It is already useful for publications. Write `- member: jane-doe` in a paper's
`authors` and the name and link come from this file. Update a member's link
there once, and every paper they are on follows. The file's header explains each
field.

---

## Top-bar links

The links in the top bar are listed in [`_data/navigation.yml`](_data/navigation.yml).
A link with `enabled: false` is shown greyed out and does nothing. Once its page
exists, change it to `enabled: true`.

## Adding the homepage

`index.html` is currently a redirect to `/publications/`. To put a homepage at
`https://parapet-research.github.io/`:

1. Replace the whole of `index.html` with the homepage. Start it with front
   matter that has a `title`, and do **not** copy over the `layout: null` and
   `permalink` lines from the redirect:

   ```html
   ---
   title: "PARAPET Research"
   ---
   <section class="page-head">
     <div class="wrap">
       <h1 class="page-head__title">PARAPET</h1>
     </div>
   </section>

   <!-- ... about, highlights, etc. ... -->

   <section class="page-body">
     <div class="wrap">
       <h2>Latest Publications</h2>
       {% include publication-list.html limit=5 %}
       <p><a href="{{ '/publications/' | relative_url }}">See all publications →</a></p>
     </div>
   </section>
   ```

   The top bar, footer, fonts and theme are added automatically.
   `{% include publication-list.html limit=5 %}` shows the five newest papers
   from the same files the Publications page uses.

2. In `_data/navigation.yml`, set Home to `enabled: true`.

The previous homepage (About text and contact details) is kept in
[`_archive/index.html`](_archive/index.html) for reference. Folders whose names
start with `_` are never published.

News, Members and Contact pages work the same way. Create e.g. `news.html` with
`title: "News"` and `permalink: /news/` in its front matter, then enable the
link.

---

## Previewing locally

You do not need this. Pushing to `main` is a fine way to preview. It helps
when you change the layout:

```bash
bundle install
bundle exec jekyll serve --livereload
# open http://127.0.0.1:4000/publications/
```

Restart it after editing `_config.yml`. Other changes reload by themselves.

## Good to know

- **Do not name a project repository `publications`, `news`, `members` or
  `contact`.** A project page is served at
  `parapet-research.github.io/<repo-name>/`, and it takes over the page of
  the same name on this site.
- **The design comes from project--template.** `assets/css/main.css` is an
  unmodified copy of the template's stylesheet, so this site and the project
  pages look alike. Site-only styles go in `assets/css/site.css`. Leave
  `main.css` as it is, so it can be re-copied when the template changes.
- **GitHub Pages must deploy from GitHub Actions.** In Settings → Pages →
  Build and deployment, the Source must be *GitHub Actions*. The workflow is
  [`.github/workflows/jekyll.yml`](.github/workflows/jekyll.yml).

## Where things are

```
_config.yml               site title, description, URL
_data/navigation.yml      top-bar links (and which are enabled)
_data/members.yml         people in the unit (not shown yet)
_publications/            one file per paper  ← the only folder most people edit
assets/images/publications/  each paper's square image (+ placeholder.svg)
publications.html         the Publications page
index.html                temporary redirect to /publications/
_layouts/default.html     page shell: top bar, content, footer
_includes/                top bar, footer, publication list, cite popup, icons
assets/css/main.css       copy of project--template's stylesheet (don't edit)
assets/css/site.css       styles for this site
assets/js/site.js         theme toggle, mobile menu, cite popup, copy button
_archive/index.html       the previous homepage, not published
```
