# Celilo Cycles site

Plain static site for GitHub Pages. No build step, no dependencies. Edit the HTML files and push.

## Pages

| Page | File |
| --- | --- |
| Home | `index.html` |
| Bikes (chooser and comparison) | `bikes/index.html` |
| Hookset, Redd, Anadromous | `bikes/hookset/`, `bikes/redd/`, `bikes/anadromous/` |
| Why Wood | `why-wood/index.html` |
| Workshop | `workshop/index.html` |
| Design Notes and each note | `notes/index.html`, `notes/rocker-dropout/index.html` |
| Ordering and guarantee | `ordering/index.html` |
| Contact | `contact/index.html` |
| Not found | `404.html` |

Styling is all in `styles.css` (light and dark). Every page links it as `styles.css?v=7`. After you change `styles.css` or `site.js`, change the `3` to the next number in every page so browsers and GitHub's cache don't keep serving the old file. Photos, charts, the logo and the font files (`assets/fonts`, SIL Open Font License) live in `assets/`. Headings are Archivo, body text is Public Sans.

## Settings you must fill in (`site.js`)

1. `depositUrl`: a Stripe Payment Link or Checkout link. Every "Place a deposit" button uses it. While empty, those buttons go to the contact page.
2. `formEndpoint`: a form service URL (Formspree, Web3Forms) that emails each submission to you. While empty, the form asks visitors to email instead.
3. `email`: the public address shown under the form. Hidden while empty.

## Where facts live

- **Prices:** "frames start at $4,000, complete bikes at $7,000" appears on the Home page and the Ordering page. Change both.
- **Build time (4 to 8 weeks) and deposit (about 50%):** Ordering page only.
- **Guarantee:** Ordering page only.
- **Wood and damping explanation:** Why Wood only. **Process:** Workshop only.

## Still to add

- **Photos.** Striped boxes mark every photo slot. Put files in `assets/`, replace each `<div class="photo">` with `<img src="../../assets/name.jpg" alt="...">` (adjust the `../` depth to the page), and keep the one-line factual caption.
- **Lumber-rack clip.** Add it as `assets/lumber-rack.mp4` and replace the placeholder figure on the Why Wood page with a `<video controls>`.
- **Geometry charts** for the Hookset and Redd (check the Redd charts are labeled Gravel, not Hardtail). The Anadromous has none yet.
- **Rocker dropout write-up** in `notes/rocker-dropout/index.html`.

## Hosting

Settings > Pages > deploy from the `main` branch. To use celilocycles.com later, add a `CNAME` file containing `celilocycles.com` and point the domain's DNS at GitHub Pages. Do that only when ready to switch from Carrd.

## Cloudflare Workers (optional)
`wrangler.jsonc` and `.assetsignore` are already set up, so the site deploys as-is with `npx wrangler deploy`, or by connecting the repo in the Cloudflare dashboard. Folder URLs like `/bikes/redd/` and the 404 page work unchanged. Pointing celilocycles.com there means moving its DNS to Cloudflare, so do that only when you're ready to leave Carrd.
