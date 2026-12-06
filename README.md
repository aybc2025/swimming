# 🏊 Swimming Progress Tracker PWA

A Progressive Web App that tracks swimming Level 1 skill progress between March and June 2026.

## Features

- Lane rope: one float per skill, filling in as skills become Ready
- Session switcher: see any assessment, not just the latest
- Skills grouped as Practise next / New / Mastered, with a detail sheet per skill
- Add levels and sessions by editing JSON in `data/`, see `data/README.md`
- Installable and fully offline, with an update banner

## Deploy to GitHub Pages

No build step. In **Settings → Pages**, choose **Deploy from a branch → `main` / `(root)`**. `.nojekyll` is already in the repo.

## File Structure

```
index.html            shell
css/                  tokens.css (design tokens), base.css, components.css
js/                   main.js, state.js, data.js, derive.js, pwa.js, components/
fonts/                Bricolage Grotesque, Figtree (woff2, bundled)
img/                  wave tiles for the header waterline
icons/                app icons + sprite.svg (skill icons)
icon-design/          make_icons.py (icon generator)
data/                 levels.json + one JSON per level
manifest.json, sw.js  PWA
```

Data is loaded with `fetch`: use a server (`python3 -m http.server`), not a double-click.
