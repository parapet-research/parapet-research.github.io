# PARAPET Research website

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