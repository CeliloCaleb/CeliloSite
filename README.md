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
| Start a build (deposit request form) | `deposit/index.html` |
| Contact | `contact/index.html` |
| Not found | `404.html` |

Styling is all in `styles.css` (light and dark). Every page links it as `styles.css?v=22`. After you change `styles.css` or `site.js`, change the number to the next number in every page so browsers and GitHub's cache don't keep serving the old file. Photos, charts, the logo and the font files (`assets/fonts`, SIL Open Font License) live in `assets/`. Headings and body text are both IBM Plex Sans.

## Forms

Both forms send through [Web3Forms](https://web3forms.com) and are emailed to scott@celilocycles.com. Each form's access key is a hidden field in its HTML (Web3Forms keys are meant to be public).

- **Contact** (`contact/index.html`): general questions and demo rides. Email subject: "Website message: <bike> (<name>)".
- **Start a build** (`deposit/index.html`): every "Place a deposit" button goes here. It tells Scott the customer is ready, and he replies with a Stripe invoice for the deposit (amounts vary, so there's no fixed payment link). Email subject: "Ready to start a build: <bike> (<name>)".

`site.js` sends the forms in the background and shows a thank-you line on the page. Without JavaScript they still post to Web3Forms and show its confirmation page. `?model=Hookset` on either URL fills in the "Which bike?" field.

## Before switching celilocycles.com to this site

- Remove `<meta name="robots" content="noindex, nofollow">` from every page. It keeps this draft out of search results while the Carrd site is live.
- Link previews (`og:image`, `og:url`), `sitemap.xml`, `robots.txt` and the business details at the bottom of the Home page `<head>` already use https://celilocycles.com. Previews won't show a photo until the domain points here.
- Add a `<link rel="canonical" href="https://celilocycles.com/...">` to each page.

## Where facts live

- **Geometry:** `assets/geo.js` holds the numbers for each model (from Scott's geometry sheets) and draws the size picker, the to-scale frame drawing and the table. Head tube lengths come from the sheets, so the drawing no longer assumes a fork length.

- **Frame weights** (averages: Redd 4.5 lb, Anadromous just under 5 lb, Hookset 5 lb; wood species changes them slightly), **12mm rear thru-axle** and **180mm rotor clearance:** each model page's spec list, the Bikes comparison table, the Redd key facts, and Why Wood (weight range only).

- **Prices:** "frames start at $4,000, complete bikes at $7,000" appears on the Home page and the Ordering page. Change both.
- **Price estimates by package:** the "What a ... costs" box near the bottom of each model page (`bikes/redd/`, `bikes/anadromous/`, `bikes/hookset/`). Four packages (Frame, Mechanical, Electronic, Top), each with a rounded price. They are plain HTML, so edit the numbers in each page; no JavaScript involved. Keep the frame price in step with Home and Ordering.
- **Build time (estimated 8 weeks), deposit (about 50%) and shipping (worldwide, included in the estimate):** Ordering page and the Start a build page.
- **Guarantee:** Ordering page only.
- **Wood and damping explanation:** Why Wood only. **Process:** Workshop only.

## Still to add

- **Photos.** Striped boxes marked "Photo to come" are open slots: the custom latex bladder (Workshop, Tooling) and the pivoting dropout (Workshop, Dropouts). Put files in `assets/photos/`, replace the `<div class="photo">` with an `<img>` (adjust the `../` depth), and keep the one-line factual caption. Unused photos kept for later: `shop-cnc-bed-*`, `shop-name-cut-*` (old Machining and Tooling) and `shop-frame-stand-*` (finished frame on a stand).
- **Cross-section photo** for Why Wood, "The wall". It currently shows a machined shell half; a cut tube would show the wood, carbon/Kevlar and hollow layers directly.
- **Hookset geometry.** Add a `hookset` entry to `assets/geo.js` (copy the Redd one) and swap the Hookset placeholder panel for the same Sizing panel and `#geometry` section the Redd uses.
- **Bikes available now.** The Ordering page has an "Ask what's available" button (opens the contact form with "Bike available now" filled in). When bikes are in stock, list them in the `#available` section, marked with a TODO comment.
- **Build-your-price tool (idea, not built).** A buyer picks component packages (wheels, drivetrain, cockpit; suspension fork on the Hookset; wood-composite, Celilo carbon or Enve carbon for the Anadromous fork and others) and sees an estimated price on the Ordering page.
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
