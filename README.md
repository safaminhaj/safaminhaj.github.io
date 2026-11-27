# Safa Minhaj Syeda — Research & Engineering Portfolio

A responsive portfolio focused on computer science, artificial intelligence, and
software engineering. Built with plain HTML, CSS, JavaScript, and inline SVG.
There are no dependencies to install and no build step.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Homepage structure, text, project cards, and illustrations |
| `styles.css` | Colors, fonts, layout, responsive styles, and animation |
| `script.js` | Project details, filtering, mobile navigation, and email copying |
| `.nojekyll` | Serves the static files without a Jekyll build |
| `README.md` | Setup and editing instructions |

## Publish with GitHub Pages

These instructions use the GitHub username linked from the portfolio:
`SafaMinhaj`. If you use another account, replace `safaminhaj` below with that
account's username in lowercase.

1. Extract the ZIP on your computer.
2. On GitHub, create a **public** repository named **`safaminhaj.github.io`**.
   If that repository already hosts a website you want to keep, use a different
   repository name, such as `portfolio`; see the alternative URL below.
3. Upload the extracted files into the repository's top level and commit them
   to `main`. In an empty repository, use **uploading an existing file**;
   otherwise choose **Add file → Upload files**. Upload the files themselves,
   rather than the ZIP or a folder containing the files.
4. Confirm that `index.html`, `styles.css`, and `script.js` appear directly in
   the repository's file list. Include `.nojekyll` and this README too.
5. Open **Settings → Pages**. Under **Build and deployment**, set:
   - **Source:** Deploy from a branch
   - **Branch:** main
   - **Folder:** / (root)
6. Click **Save**. Once deployment finishes, use **Visit site** on the Pages
   settings screen. Publishing can take up to 10 minutes.

For the repository name above, the website address will be:

**https://safaminhaj.github.io/**

If you instead name the repository `portfolio`, follow the same setup and use:

**https://safaminhaj.github.io/portfolio/**

The CSS and JavaScript use relative paths, so both URL arrangements work.
Future commits to `main` update the published website automatically.

## Preview locally

Open `index.html` in a modern browser. Keep `styles.css` and `script.js` beside it.
You do not need Node.js, npm, or a local server. If your browser cannot copy the
email from a local file, the button will display the address instead.

## Edit the portfolio

| What to edit | Where |
| --- | --- |
| Name, introduction, research interests, biography, and experience | `index.html` |
| Project card title, summary, category, and tags | `index.html` |
| Full project descriptions and repository links | The `projects` object in `script.js` |
| Color palette and fonts | `:root` at the beginning of `styles.css` |
| Spacing, layout, and mobile breakpoints | `styles.css` |
| Email address | The `mailto:` link in `index.html` and `emailAddress` in `script.js` |
| GitHub, LinkedIn, and lab links | `index.html` |

When adding a project, copy an existing project card in `index.html` and create
a matching entry in the `projects` object in `script.js`. The card button's
`data-project` value must match the JavaScript entry's key. Use an existing
`data-category` value to include the card in the current filters.

## GitHub documentation

- [Create a GitHub Pages site](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site)
- [Configure a publishing source](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
