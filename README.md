# Kirubalini G — Portfolio Website

A responsive, zero-dependency portfolio website built from Kirubalini G's resume.

## Files

- `index.html` — Semantic sections (Hero, About, Technical Skills, Projects, Experience, Education & Certifications, Contact, and Project Architecture Modal)
- `styles.css` — Dark/light theme variables, responsive CSS Grid/Flexbox layout, and accessible focus states
- `script.js` — Theme toggle, interactive code-preview tabs, project category filtering, architecture detail modal, copy-to-clipboard buttons, and contact form `mailto:` draft handler

## Quick Customization

1. **LinkedIn URL**: Update the LinkedIn link in `index.html` (`#contact`) with your exact `/in/<your-handle>` URL.
2. **Project Repo Links**: Update the `GitHub ↗` links on each project card in `index.html` to point directly to each repository under `https://github.com/kirubalini-g/<repo-name>`.

## Preview Locally

Run a local static server from this folder:

```bash
python -m http.server 8080
```

Then open `http://localhost:8080` in your browser.
