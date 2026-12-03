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

Styling is all in `styles.css` (light and dark). Every page links it as `styles.css?v=10`. After you change `styles.css` or `site.js`, change the `3` to the next number in every page so browsers and GitHub's cache don't keep serving the old file. Photos, charts, the logo and the font files (`assets/fonts`, SIL Open Font License) live in `assets/`. Headings are Archivo, body text is Public Sans.

## Settings you must fill in (`site.js`)

1. `depositUrl`: a Stripe Payment Link or Checkout link. Every "Place a deposit" button uses it. While empty, those buttons go to the contact page.
2. `formEndpoint`: a form service URL (Formspree, Web3Forms) that emails each submission to you. While empty, the form asks visitors to email instead.
3. `email`: the public address shown under the form. Hidden while empty.

## Where facts live

- **Prices:** "frames start at $4,000, complete bikes at $7,000" appears on the Home page and the Ordering page. Change both.
- **Build time (estimated 8 weeks) and deposit (about 50%):** Ordering page only.
- **Guarantee:** Ordering page only.
- **Wood and damping explanation:** Why Wood only. **Process:** Workshop only.

## Still to add

- **Photos.** Striped boxes marked "Photo to come" are open slots: the router running (Workshop, Machining), the custom latex bladder (Workshop, Tooling) and the pivoting dropout (Workshop, Dropouts). Put files in `assets/photos/`, replace the `<div class="photo">` with an `<img>` (adjust the `../` depth), and keep the one-line factual caption. Old Machining and Tooling photos are still in `assets/photos/` (`shop-cnc-bed-*`, `shop-name-cut-*`) if you want them elsewhere.
- **Cross-section photo** for Why Wood, "The wall". It currently shows a machined shell half; a cut tube would show the wood, carbon/Kevlar and hollow layers directly.
- **Geometry charts** for the Hookset and Redd (check the Redd charts are labeled Gravel, not Hardtail). The Anadromous has none yet.
- **Bikes available now.** The Ordering page has an "Ask what's available" button (opens the contact form with "Bike available now" filled in). When bikes are in stock, list them in the `#available` section, marked with a TODO comment.
- **Build-your-price tool (idea, not built).** A buyer picks component packages (wheels, drivetrain, cockpit; suspension fork on the Hookset; wood composite, Celilo carbon or Enve carbon for the Anadromous fork and others) and sees an estimated price on the Ordering page.
- **Frame weight.** The site says about 5 lb; confirm after weighing a few frames.
- **Workshop stats.** The four numbers at the top of Workshop are placeholders until better ones are chosen. The older celilocycles.com says "at least 26 machining operations" and "over 14 hours of machine time"; this site says 24+ and 10+. Pick one.

## Design notes and where to link them

Each note lives at `notes/<name>/index.html` and is listed on `notes/index.html`. To surface a note where it matters, add this block next to the relevant text, using the same markup on every page:

```html
<aside class="related"><span class="label">Design note</span><a href="../notes/rocker-dropout/">Spherically indexed rocker dropout</a><span>How the pivoting dropout locates and aligns the rear wheel.</span></aside>
```

Suggested placements for the rocker dropout note: Workshop > Dropouts and alignment, the Dropouts row on each bike page, and the Why Wood page if the note discusses materials. Don't link a note until its page has real content.

## Hosting

Settings > Pages > deploy from the `main` branch. To use celilocycles.com later, add a `CNAME` file containing `celilocycles.com` and point the domain's DNS at GitHub Pages. Do that only when ready to switch from Carrd.

## Cloudflare Workers (optional)
`wrangler.jsonc` and `.assetsignore` are already set up, so the site deploys as-is with `npx wrangler deploy`, or by connecting the repo in the Cloudflare dashboard. Folder URLs like `/bikes/redd/` and the 404 page work unchanged. Pointing celilocycles.com there means moving its DNS to Cloudflare, so do that only when you're ready to leave Carrd.
