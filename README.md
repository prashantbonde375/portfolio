# Prashant Bonde — Developer Portfolio

A responsive dark portfolio built with React, Vite and Tailwind CSS.

## Project layout

| Path | Purpose |
|---|---|
| `src/data/portfolio.js` | All text content: profile, experience, skills, projects, education |
| `src/components/` | Header, page sections and footer |
| `src/styles.css` | Shared component classes |
| `public/profile.jpg` | Profile photo (portrait, 4:5) |
| `public/resume.pdf` | File served by the Resume buttons |

## Updating content

- Edit `src/data/portfolio.js`.
- When your resume changes, replace `public/resume.pdf` and update the data file to match.
- The page title and link-preview text are separate, in `index.html`.
- To remove the "open to roles" badge, set `availability: ''` in the data file.

## Run locally

Install Node.js (LTS), then:

```bash
npm install
npm run dev
```

Open the URL printed by Vite (it ends in `/portfolio/`).

Check the production build:

```bash
npm run build
npm run preview
```

## Deploy with GitHub Pages

1. Create a public GitHub repository named `portfolio`. The name must match `base` in `vite.config.js`.
2. Push the source:
   ```bash
   git init
   git add .
   git commit -m "Create developer portfolio"
   git branch -M main
   git remote add origin https://github.com/prashantbonde375/portfolio.git
   git push -u origin main
   ```
3. Publish (this builds first, then pushes `dist/` to the `gh-pages` branch):
   ```bash
   npm run deploy
   ```
4. In GitHub, open **Settings → Pages**, choose **Deploy from a branch**, select `gh-pages` and `/ (root)`, then Save.
5. The site appears at `https://prashantbonde375.github.io/portfolio/` after a few minutes.

For later updates, commit your changes and run `npm run deploy` again.

## Notes

- The published site is public: anyone can view it and download the resume.
- Never commit passwords, API keys, tokens or confidential employer or client data.
