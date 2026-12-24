# Nada Hossam — Portfolio

Static portfolio site: Flutter UI, projects, certificates and contact.

- `index.html` — page structure
- `assets/styles.css` — design tokens, layout, motion
- `assets/data.js` — content + English/Arabic strings
- `assets/main.js` — theme, language, reveal, lightbox, nav
- `assets/` — hero portrait, logo, project banners, certificate images, CV

## Run locally
```bash
python3 -m http.server 8080
```
Then open http://localhost:8080

## Deploy (GitHub Pages)
1. Create a repository (e.g. `nada-portfolio`) under `nadodhossam29-design`.
2. `git remote add origin https://github.com/nadodhossam29-design/nada-portfolio.git`
3. `git push -u origin main`
4. Repo → Settings → Pages → Source: `Deploy from a branch`, Branch: `main` / `/ (root)`.
5. Site goes live at https://nadodhossam29-design.github.io/nada-portfolio/

## Note
The Shopping Cart App card has no repository link yet. In `assets/data.js` the
`projects` entry with `id: "cart"` has `repo: null`; set it to the repo URL and the
"Repo link coming soon" placeholder becomes a normal "View repository" button.
