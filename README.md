# Lumen Coffee — website + admin panel

Static site for GitHub Pages (free domain: `https://<your-username>.github.io/lumen-coffee/`).

- `index.html` + `app.js` — public website (menu, news, visit). Reads content from `data.json`.
- `admin.html` — admin panel. Sign in with a GitHub fine-grained token (Contents: Read and write on this repo). "Publish changes" commits `data.json`; the live site updates in about a minute.
- All illustrations (inline SVG) and text were generated with AI (Claude).

## Deploy
1. Create a public repo named `lumen-coffee` on GitHub and upload these files.
2. Repo → Settings → Pages → Source: "Deploy from a branch", branch `main`, folder `/ (root)` → Save.
3. Open `https://<your-username>.github.io/lumen-coffee/` (and `/admin.html`).
