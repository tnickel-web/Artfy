# Tamyluga

Website of **Tamara Akova (Tamy Luga)** – painter master craftswoman (Malermeisterin) and freelance artist from Bremen, creating murals, wall paintings and facade designs.

**Live:** [tamyluga.de](https://tamyluga.de/)

A single-page site with an introduction, a collapsible image gallery with a lightbox, and a contact form.

## Tech stack

- [React 19](https://react.dev/) + TypeScript
- [Vite](https://vite.dev/) as dev server and bundler
- [Tailwind CSS 3](https://v3.tailwindcss.com/) for styling (no component library)
- [EmailJS](https://www.emailjs.com/) to send the contact form
- Self-hosted fonts via Fontsource: **Fraunces** (headings) and **Manrope** (body text). No requests go to Google Fonts.
- [sharp](https://sharp.pixelplumbing.com/) to generate optimized gallery images
- ESLint, Prettier, Husky and lint-staged

## Getting started

Requires **Node.js 20.11 or newer** (the Vite config uses `import.meta.dirname`).

```bash
npm install      # also activates the git hooks (via the "prepare" script)
npm run dev      # dev server at http://localhost:5173
```

### Environment variables

The contact form needs EmailJS credentials. Create a `.env` file in the project root (it is git-ignored):

```env
VITE_PUBLIC_KEY=...
VITE_SERVICE_ID=...
VITE_TEMPLATE_ID=...
VITE_OPTIONS=...
```

Without them the site runs normally. Only sending the form fails, and the user then sees an error message with the e-mail address.

### Scripts

| Command                 | Description                                         |
| ----------------------- | --------------------------------------------------- |
| `npm run dev`           | Start the dev server                                |
| `npm run build`         | Type-check and create a production build in `dist/` |
| `npm run preview`       | Serve the production build locally                  |
| `npm run typecheck`     | Run the TypeScript compiler without building        |
| `npm run lint`          | Run ESLint (fails on warnings)                      |
| `npm run format`        | Format all files with Prettier                      |
| `npm run format:check`  | Check formatting without changing files             |
| `npm run gallery`       | Regenerate **all** gallery images (see below)       |
| `npm run check:gallery` | Check that gallery images and `image-data.ts` match |

## Project structure

```
public/                    Static files, copied as-is (portrait, logos, robots.txt,
                           sitemap.xml, llms.txt, llms-full.txt)
scripts/
  generate-gallery.mjs     Creates the optimized gallery images
src/
  App.tsx                  Page layout: InfoBar, header, sections, footer
  index.css                Tailwind layers, base styles, buttons, form fields
  Components/
    InfoBar.tsx            Dismissible notice bar at the top (with expiry date)
    SiteHeader.tsx         Sticky header, desktop nav, full-screen mobile menu
    Hero.tsx               Intro section with headline and image collage
    About.tsx              "Über mich" and the "Bereit für Farbe?" call to action
    Gallery.tsx            Collapsible gallery categories
    Lightbox.tsx           Full-screen image view (arrow keys, swipe, Escape)
    Contact.tsx            Contact channels and form layout
    ContactForm.tsx        Contact form and EmailJS submission
    Footer.tsx             Legal notice (Impressum) and footer navigation
  hooks/useReveal.ts       Fade-in on scroll
  utils/
    image-data.ts          Gallery content: images, categories, alt texts
    personal-information.ts  Phone, e-mail and social media links
  assets/
    images/                Original photos (source of truth, not shipped)
    gallery/               Generated WebP versions + meta.json (do not edit)
tailwind.config.js         Brand colors and fonts
```

### Brand colors

Defined in `tailwind.config.js` and derived from the logo and the background artwork:

| Name     | Hex       | Usage                            |
| -------- | --------- | -------------------------------- |
| `cream`  | `#FEFDF8` | Page background                  |
| `paper`  | `#F7F1E3` | Gallery background, icon circles |
| `ink`    | `#151413` | Text, buttons, footer            |
| `orange` | `#FF9700` | Accents, hover states            |
| `sun`    | `#FFCE00` | Highlights                       |
| `ember`  | `#EF2D39` | Error messages                   |

## Common tasks

### Add a gallery image

1. Put the photo (JPG or PNG) into `src/assets/images/`.
2. Add an entry to `src/utils/image-data.ts`. `file` is the file name without extension:
   ```ts
   {
     file: "my-new-mural",
     category: ImageCategory.Kids,
     alt: "Wandmalerei von …",
   },
   ```
   The order in this list is the order in the gallery.
3. Commit. The pre-commit hook creates the optimized versions automatically (see below).

To remove an image, delete the photo and its entry. The generated versions are removed on the next commit.

New categories are added to the `ImageCategory` enum in `image-data.ts`.

### How the gallery images are generated

The original photos are several megabytes each. `scripts/generate-gallery.mjs` turns every photo into:

- `src/assets/gallery/thumb/<name>.webp`: 800 px wide, used in the grid
- `src/assets/gallery/full/<name>.webp`: max. 2000 px, used in the lightbox
- an entry in `src/assets/gallery/meta.json`: image dimensions, to avoid layout shifts

The **pre-commit hook** (`.husky/pre-commit`) runs this automatically, only for staged photos, and stages the results. It also removes versions of deleted photos and formats staged files with Prettier.

`npm run gallery` regenerates everything, e.g. after changing size or quality in the script. If the build fails with `Galeriebild fehlt: …`, an entry in `image-data.ts` has no generated version. Run `npm run gallery`.

### Change contact details

| What                                 | Where                                     |
| ------------------------------------ | ----------------------------------------- |
| Phone, e-mail, Instagram, Facebook   | `src/utils/personal-information.ts`       |
| Address, VAT ID, commercial register | `src/Components/Footer.tsx`               |
| Structured data for search engines   | JSON-LD in `index.html`                   |
| Texts for AI assistants              | `public/llms.txt`, `public/llms-full.txt` |

> ⚠️ Contact details exist in several places. When something changes, update **all** of them.

### Update the notice bar

The text and the expiry date are the default props in `src/Components/InfoBar.tsx`. The bar hides itself from `hideAfterDate` onwards (currently `2027-03-01`). Visitors can also close it.

### Edit texts

All visible texts are directly in the components (`Hero.tsx`, `About.tsx`, `Contact.tsx`, …). For bigger text changes, update `public/llms-full.txt` as well, since it contains the full page text.

## SEO and discoverability

- **Meta and Open Graph tags** in `index.html` (title, description, preview image for shared links)
- **JSON-LD** in `index.html`: `WebSite`, `WebPage`, `LocalBusiness`/`HousePainter` and `Person`
- **`public/sitemap.xml`**: update `<lastmod>` after larger content changes
- **`public/robots.txt`**: allows all crawlers
- **`public/llms.txt`** and **`public/llms-full.txt`**: page summary and full text for AI assistants ([llmstxt.org](https://llmstxt.org/))

## Continuous integration and deployment

### Pull requests: `.github/workflows/ci.yml`

Runs on every pull request. **It never deploys.**

| Job                           | What it checks                                                                       |
| ----------------------------- | ------------------------------------------------------------------------------------ |
| Lint, format, types & gallery | `npm run lint`, `npm run format:check`, `npm run typecheck`, `npm run check:gallery` |
| Production build              | `npm run build` (without EmailJS secrets, only checks that the site compiles)        |
| Dependency audit              | `npm audit` on production dependencies, fails on high or critical advisories         |

New commits to a pull request cancel the previous run.

Tip: in the repository settings, add a branch protection rule for `main` that requires these checks to pass before merging.

### Deployment: `.github/workflows/own_deploy.yml`

Runs **only on pushes to `main`**, including merged pull requests:

1. runs the CI checks above (without the audit, so a newly published advisory can't block an urgent fix),
2. builds the site with the EmailJS credentials from the repository secrets (`VITE_PUBLIC_KEY`, `VITE_SERVICE_ID`, `VITE_TEMPLATE_ID`, `VITE_OPTIONS`),
3. publishes `dist/` to the `gh-pages` branch,
4. GitHub Pages serves it at **tamyluga.de** (custom domain via `cname`).

If a check fails, nothing is deployed.

## Code quality

Run all CI checks locally before opening a pull request:

```bash
npm run lint && npm run format:check && npm run typecheck && npm run check:gallery && npm run build
```

- **Pre-commit hook:** generates gallery images and runs Prettier on staged files
- **ESLint** (`eslint.config.js`): import order, curly braces, explicit return types, React hooks rules and more. Warnings count as errors.
- **Prettier:** formats `src/`, `scripts/`, root config files and the workflow files
- **Gallery check** (`scripts/check-gallery.mjs`): every photo has its generated versions, there are no leftovers, and every `image-data.ts` entry points to an existing photo
