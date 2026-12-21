# Rebecca Ssesanga — Personal Website

A responsive personal portfolio for AI governance and safety, applied machine learning, technology, research and **Nalybecks Hairstyles**. This version is designed for GitHub Pages, using React, TypeScript, Vite, Tailwind CSS, Lucide and Framer Motion.

## Preview locally

Install Node.js 22 or later and Git on your computer, then open a terminal in this project folder:

```bash
npm ci
npm run dev
```

Open the URL printed by Vite. To build the static site:

```bash
npm run build
npm run preview
```

## Publish on GitHub Pages

1. Sign in to GitHub and create a new **public** repository named exactly `rebecca-ssesanga.github.io`. Do not initialise it with a README if pushing the existing project via Git. If a repository with that name already exists, inspect it before overwriting anything.
2. Extract the source ZIP and make sure you are in the project directory containing `package.json`, `src`, `public` and the hidden `.github` folder.
3. From your terminal:

```bash
git init
git add .
git commit -m "Build Rebecca Ssesanga personal website"
git branch -M main
git remote add origin https://github.com/rebecca-ssesanga/rebecca-ssesanga.github.io.git
git push -u origin main
```

4. Open the repository on GitHub. Go to **Settings → Pages → Build and deployment → Source**, then select **GitHub Actions**.
5. Open the repository's **Actions** tab, choose **Deploy website to GitHub Pages**, and run the workflow on `main` if the first push did not deploy successfully.
6. When the workflow succeeds, the website should be available at **https://rebecca-ssesanga.github.io/**. Future pushes to `main` rebuild and publish the website automatically.

See:
- https://docs.github.com/en/pages/quickstart
- https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## Manage content with Pages CMS

[Open the content editor](https://app.pagescms.org/github/rebecca-ssesanga/rebecca-ssesanga.github.io).

Pages CMS is a hosted GitHub-native editor. Your content, images, and files remain in this GitHub repository. The setup is defined by the root `.pages.yml`. To activate it:

1. Make sure the CMS upgrade files are committed to `main`. If you uploaded the upgrade through the browser, rename `pages-cms-config.yml` to `.pages.yml` at the repository root using GitHub’s pencil/edit control; commit the rename.
2. Visit https://app.pagescms.org and sign in with GitHub.
3. Install/authorize the Pages CMS GitHub App for **only** the `rebecca-ssesanga/rebecca-ssesanga.github.io` repository.
4. Select the repository and the `main` branch. The configured editor sections will appear.
5. Save an edit. Under the repository's Actions tab, verify that the existing deployment workflow completes successfully. The public site updates automatically when the build finishes.

### Publishing a new item

- Choose **Articles, videos & updates** and add a new entry.
- Choose a category: AI Governance in Practice, Articles & Insights, Research & Publications, Project Updates, or Nalybecks Hairstyles.
- Provide a title, short summary, date (if known), optional cover photo and its accessibility description, article paragraphs, optional sections, YouTube URL and/or external link, or a PDF document.
- Save to publish. Each save on main commits to GitHub. Do not save confidential information or publish unpublished research without permission. Unsaved editor drafts are local to your browser. A public GitHub repository is not a private drafts folder.
- Your content appears in **Insights & updates**, and each article title opens a shareable detail view. Copy its URL from the browser address bar for social media.
- In **Biography and links**, add a YouTube channel or playlist address; the public site will display the link only when configured.

### What you can edit

- Biography, portrait, professional links, interests, selected training, Nalybecks Hairstyles introduction, milestones and prototype, résumé summary and highlights.
- Research, governance projects, technical work, experience, education (graduation year), and Nalybecks Hairstyles creative direction.
- Posts including articles, videos, research outputs and updates; uploaded images and public PDFs.

The previous three AI Governance in Practice episodes are already migrated. The existing portraits, project details, brand styling and deployment workflow are preserved. Content can also be edited in the repository under `content/`. Posts use one JSON file per item; the site imports these at build time. CSS and structural layout changes remain in `src/`. The owner controls GitHub and must approve the external Pages CMS installation themselves; do not share passwords, OAuth tokens or GitHub personal access tokens.

For more help: https://pagescms.org/docs/quick-start/ and https://pagescms.org/docs/how-it-works/.

The included DM Sans and Playfair Display fonts are licensed under their respective SIL Open Font License files in `public/assets/fonts`.
