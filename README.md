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

## Update your content

- `src/data.ts`: projects, research, governance work, education, experience, external profile links and Nalybecks Hairstyles venture concepts.
- `src/main.tsx`: page layout, biography, creative venture description, navigation, résumé and contact section.
- `src/styles.css`: colours, typography, layouts and light/dark mode.
- `index.html`: SEO page title, description, favicon and social preview metadata.
- `public/assets/`: images (when supplied), fonts and any downloadable documents.
- `.github/workflows/deploy.yml`: GitHub Pages deployment.

## Before public launch

- Review all biography, research and professional details.
- Replace the introductory monogram with an approved personal portrait if desired.
- Add your preferred professional CV PDF or retain the printable web résumé.
- Add only your own or properly licensed hair artistry images and project screenshots, clearly identifying conceptual work.
- Verify social links and repository links. The virtual try-on uses its existing repository name.
- Add specific publication and video URLs when confirmed. The current insights are short topic overviews rather than embedded published videos.
- AFRI-RISK is described as ongoing collaborative research. No completed fellowship certificate or final paper is implied.
- Nalybecks Hairstyles is an established mobile natural hair salon founded in August 2016, with active client services paused since 2023. The available Nalybecks Afrofuturistic AI prototype and future creative/technology plans are distinguished from current capabilities.
- No public email address or backend contact form is included. Contact links currently use professional and creative social profiles.
- The résumé contains your former academic name; confirm that you wish it to appear on the public site before deployment.

The included DM Sans and Playfair Display fonts are licensed under their respective SIL Open Font License files in `public/assets/fonts`.
