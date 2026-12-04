# Kelsey Bones – portfolio

Plain static site: HTML, CSS and a little JavaScript. No build step.

- `index.html` – home
- `case-study-1.html` … `case-study-6.html`
- `css/` – `site.css` (design tokens + components), `home.css`, `case-study.css`
- `js/` – `home.js` (carousel, copy email), `lightbox.js` (click an image to enlarge)
- `assets/` – images, video and CV (`Kelsey_Bones_CV.pdf`)

Fonts (Space Grotesk, Space Mono, UnifrakturMaguntia) load from Google Fonts.

## Preview locally
    python3 -m http.server 8000   # then open http://localhost:8000

## Publish on GitHub Pages
1. Create a new empty repo on GitHub (e.g. `portfolio`).
2. Upload everything in this folder to the repo root (drag-and-drop in the browser works), or:
       git init && git add . && git commit -m "Portfolio"
       git branch -M main
       git remote add origin https://github.com/<you>/<repo>.git
       git push -u origin main
3. Repo **Settings → Pages → Build and deployment**: Source = *Deploy from a branch*, Branch = `main`, folder = `/ (root)`. Save.
4. After a minute the site is live at `https://<you>.github.io/<repo>/`.
   (Name the repo `<you>.github.io` to get `https://<you>.github.io/` instead.)

Custom domain: Settings → Pages → Custom domain, then add the DNS records GitHub lists.

Note: a public repo makes every file public, including the CV PDF and the names/photos visible in screenshots.
