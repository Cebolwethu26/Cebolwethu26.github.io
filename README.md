# Cebsile Pearl Manikela — Portfolio Website

A static, mobile-responsive personal portfolio built with semantic **HTML**, **CSS**, and **vanilla JavaScript**. It requires no build step, backend, database, API keys, or paid hosting, and is ready for **GitHub Pages**.

## Files Included

- `index.html` — Semantic, accessible HTML5 structure covering Hero, About, Technical Skills, Featured Projects, Professional Experience, Education & Certifications, Remote Work Readiness, and Contact.
- `styles.css` — Responsive dark navy, white, and subtle blue theme with print and reduced-motion support.
- `script.js` — Vanilla JavaScript for mobile navigation, active section highlighting, project filtering, project notes modals, safe PDF CV download detection, and copying a recruiter profile summary.
- `assets/` — Folder for placing your downloadable CV PDF.

## Adding Your Downloadable CV (PDF)

1. Export your latest CV as a PDF.
2. Rename the file to: `Cebsile-Pearl-Manikela-CV.pdf`
3. Place it inside the `assets/` folder so the path is:
   `assets/Cebsile-Pearl-Manikela-CV.pdf`
4. Commit and push the file to GitHub.

All **Download CV** buttons automatically detect the PDF and download it directly. If the PDF has not been uploaded yet, visitors see a clean dialog directing them to request it via LinkedIn.

## Updating Your Public Email Address

The Contact panel, hero links, footer, CV request dialog, and copied profile summary are currently configured with `cebbymanik@gmail.com`. To update it later, change the `mailto:` links in `index.html` and the `publicEmail` / `summaryText` values in `script.js`.

## Deploying to GitHub Pages (Free)

1. Create a new public repository on GitHub (for example, `cebsile-portfolio` or `Cebolwethu26.github.io`).
2. Upload or push `index.html`, `styles.css`, `script.js`, and the `assets/` folder to the root of the `main` branch.
   ```bash
   git init
   git add index.html styles.css script.js assets README.md
   git commit -m "Initial portfolio website"
   git branch -M main
   git remote add origin https://github.com/Cebolwethu26/YOUR-REPO-NAME.git
   git push -u origin main
   ```
3. On GitHub, open the repository and go to **Settings → Pages**.
4. Under **Build and deployment → Source**, select **Deploy from a branch**.
5. Choose branch **`main`** and folder **`/ (root)`**, then click **Save**.
6. Wait 1–2 minutes for GitHub Pages to publish your live URL:
   - Project repo: `https://cebolwethu26.github.io/YOUR-REPO-NAME/`
   - User site (`Cebolwethu26.github.io`): `https://cebolwethu26.github.io/`

## Local Preview

Open the folder with any static file server (for example, VS Code Live Server, or `python3 -m http.server 8000` in your terminal, then visit `http://localhost:8000`). Using a local server rather than double-clicking `index.html` ensures JavaScript modules and PDF detection work identically to GitHub Pages.
