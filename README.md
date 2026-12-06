# 🏊 Swimming Progress Tracker PWA

A Progressive Web App that tracks swimming Level 1 skill progress between March and June 2026.

## Features

- 📊 Side-by-side comparison: March vs June 2026
- ⭐ Highlights newly mastered skills
- 📖 Expandable descriptions for every skill
- 🔄 Filter tabs: All / Ready / In Progress
- 📱 Installable as a home screen app
- 📶 Works fully offline
- 🔔 Auto-update banner when new version is deployed

## Deploy to GitHub Pages

1. Push this repo to GitHub
2. Go to **Settings → Pages**
3. Set source to **GitHub Actions**
4. The workflow in `.github/workflows/deploy.yml` will deploy automatically on every push to `main`

## File Structure

```
├── index.html          # Page skeleton
├── css/style.css       # Styles
├── js/app.js           # Rendering logic (calculates everything from data)
├── data/
│   ├── levels.json     # List of levels
│   ├── level-1.json    # One file per level – edit these to change content
│   └── README.md       # How to add a level / session
├── manifest.json       # PWA manifest
├── sw.js               # Service worker (offline + auto-update)
└── icons/
```

Data is loaded with `fetch`, so open it through a server (e.g. `python3 -m http.server`), not by double-clicking the HTML file.
