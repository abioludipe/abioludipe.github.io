# Abimbola Oludipe: Portfolio Website

A fast, single-page portfolio built with plain **HTML, CSS and JavaScript**. There's no React, no build step and nothing to install. It runs on GitHub Pages as it is.

```
portfolio/
├── index.html          ← all page text (hero, services, experience, about, contact)
├── css/styles.css      ← colours, fonts, layout (change the colours at the top)
├── js/projects.js      ← YOUR PROJECTS: edit this to add/update portfolio items
├── js/main.js          ← site behaviour (no need to edit)
├── assets/
│   ├── favicon.svg     ← browser tab icon
│   └── Abimbola_Oludipe_CV.pdf   ← ADD THIS (see below)
└── .nojekyll           ← tells GitHub Pages to serve the files as they are
```

---

## 1. Preview it on your computer
Double-click `index.html` and it opens in your browser. That's it.

## 2. Put it live on GitHub Pages (free)

**Option A: get the address `https://<your-username>.github.io` (recommended)**
1. On GitHub, create a new **public** repository named exactly `<your-username>.github.io`.
2. Upload all the files in this folder (drag and drop them on the repo page → **Commit changes**).
   Make sure `index.html` sits at the top level of the repo, not inside a subfolder.
3. Go to **Settings → Pages**. Under "Build and deployment", set Source to **Deploy from a branch**, Branch to **main**, and the folder to **/ (root)**, then click **Save**.
4. Wait 1–2 minutes, then visit `https://<your-username>.github.io`.

**Option B: use any repo name, e.g. `portfolio`**
Follow the same steps. Your site will be at `https://<your-username>.github.io/portfolio`.

**With git instead of uploading:**
```bash
cd portfolio
git init
git add .
git commit -m "Portfolio site"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-username>.github.io.git
git push -u origin main
```

## 3. Before you share it: checklist
- [ ] **Add your CV:** save it as `assets/Abimbola_Oludipe_CV.pdf` (or change the link in `index.html`, search for `Download my CV`). Consider leaving your phone number out of the public version.
- [ ] **Add links** in `js/projects.js`: replace each `"#"` with your Loom and GitHub links. Links left as `"#"` are hidden automatically.
- [ ] **Check each project's status:** `"live"` shows "Demo ready", `"progress"` shows "In progress", and `"client"` shows "Delivered". Only mark a project `"live"` once its demo actually works.
- [ ] **Add your Upwork link** in the Contact section of `index.html` (search for `YOUR_UPWORK_LINK` and remove the `<!--` `-->` around it).
- [ ] **Update the results** as you get real numbers from projects (e.g. hours saved in a pilot).

## 4. Editing guide

**Add a project:** open `js/projects.js`, copy a whole `{ ... }` block, paste it below, change the text, and keep the commas between blocks. Use `category: "automation"` or `"data"`.

**Change text:** open `index.html` and edit the words between the tags. Each section is labelled with a comment, e.g. `<!-- ============ SERVICES ============ -->`.

**Change colours:** at the top of `css/styles.css`, change `--accent` (amber) or `--bg` (background). The whole site updates.

**Add a photo of yourself (optional):** put `me.jpg` in `assets/`, and in the About section of `index.html` add:
```html
<img src="assets/me.jpg" alt="Abimbola Oludipe" style="border-radius:14px; margin-bottom:1rem; max-width:220px;">
```

**Use a custom domain later (e.g. abimbola.dev):** buy the domain, then in **Settings → Pages → Custom domain** enter it and follow GitHub's DNS instructions.
