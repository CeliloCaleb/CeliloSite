# Celilo Cycles site

Plain static site, hosted on Cloudflare Workers. No build step, no dependencies. Edit the HTML files on a branch, check the preview, then merge to `main` to publish (see [Previews](#previews)).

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

Styling is all in `styles.css` (light and dark). Every page links it as `styles.css?v=33`. After you change `styles.css` or `site.js`, change the number to the next number in every page so browsers and GitHub's cache don't keep serving the old file. Photos, charts, the logo and the font files (`assets/fonts`, with their licenses) live in `assets/`. Headings use Erode (from Fontshare, ITF Free Font License); body text, buttons and labels use IBM Plex Sans.

## Forms

Both forms send through [Web3Forms](https://web3forms.com) and are emailed to scott@celilocycles.com. Each form's access key is a hidden field in its HTML (Web3Forms keys are meant to be public).

- **Contact** (`contact/index.html`): general questions and demo rides. Email subject: "Website message: <bike> (<name>)".
- **Start a build** (`deposit/index.html`): every "Place a deposit" button goes here. It tells Scott the customer is ready, and he replies with a Stripe invoice for the deposit (amounts vary, so there's no fixed payment link). Email subject: "Ready to start a build: <bike> (<name>)".

`site.js` sends the forms in the background and shows a thank-you line on the page. Without JavaScript they still post to Web3Forms and show its confirmation page. `?model=Hookset` on either URL fills in the "Which bike?" field.

## Search engines

- Every page except `404.html` has a `<link rel="canonical" href="https://celilocycles.com/...">`, so the workers.dev and GitHub Pages copies don't compete with the real site. Give any new page one too, and add it to `sitemap.xml`.
- Link previews (`og:image`, `og:url`), `sitemap.xml`, `robots.txt` and the business details at the bottom of the Home page `<head>` all use https://celilocycles.com.

## Where facts live

- **Geometry:** `assets/geo.js` holds the numbers for each model (from Scott's geometry sheets) and draws the size picker, the to-scale frame drawing and the table. Head tube lengths come from the sheets, so the drawing no longer assumes a fork length.

- **Frame weights** (averages for a size M: Redd 4.5 lb, Anadromous just under 5 lb, Hookset 5 lb; most complete bikes 20 to 25 lb): the last row of each model page's spec list, near the bottom of the Bikes comparison table, the note under that table, and Why Wood (ranges). Home compares it to a high-end steel frame without a number. Weight is kept low-key on purpose: no headlines or captions.
- **Rider quotes:** the large quote near the top of each bike page (`.big .said`), plus more quotes further down the Hookset page. Keep them word for word.
- **Demo rides** (all-day, in Corvallis and Seattle): Home, Ordering, Contact and the Redd page.
- **Specs shared by every frame** (12mm rear thru-axle, 180mm rotors, BSA threaded bottom bracket, 31.6mm seatpost, full internal routing, UDH or optional all-carbon pivoting UDH dropout): each model page's spec list and the "All three" row of the Bikes comparison table.
- **Dropper travel** (Redd and Anadromous 125mm on XS and S, 150mm on M to XL; Hookset up to 175mm): spec lists, the model cards on Home and Bikes, the Bikes table, and the Anadromous and Hookset key facts. The Redd and Anadromous numbers also live in `assets/geo.js`.

- **Prices:** "frames start at $4,000, complete bikes at $7,000" appears on the Home page and the Ordering page, and the frame price ("About $4,000") is the first package in each model page's price box. Change all five together. The frame price does not include a fork, headset or bottom bracket.
- **Price estimates by package:** the "What a ... costs" box near the bottom of each model page (`bikes/redd/`, `bikes/anadromous/`, `bikes/hookset/`). Four packages (Frame, Mechanical, Electronic, Top), each with a rounded price. They are plain HTML, so edit the numbers in each page; no JavaScript involved. Keep the frame price in step with Home and Ordering.
- **Build time (estimated 8 weeks), deposit (about 50%, not refundable, only taken once both sides are ready to start) and shipping (worldwide, included in the estimate):** Ordering page and the Start a build page.
- **Guarantee:** Ordering page only.
- **Wood and damping explanation:** Why Wood only. **Process:** Workshop only.

## Still to add

- **Photos.** Still wanted for the Workshop page: the finished pivoting dropout (the "Dropouts and alignment" step shows a wax dropout mold). Unused photos kept for later: `shop-name-cut-*` (old Tooling).
- **Cross-section photo** for Why Wood, "The wall". It currently shows a machined shell half; a cut tube would show the wood, carbon/Kevlar and hollow layers directly.
- **Hookset geometry.** Add a `hookset` entry to `assets/geo.js` (copy the Redd one), add a `#geometry` section like the Redd's, and point the Hookset Sizing panel's link at `#geometry`.
- **Bikes available now.** The Ordering page has an "Ask what's available" button (opens the contact form with "Bike available now" filled in). When bikes are in stock, list them in the `#available` section with this template, pasted after the section's `.cta` div:

```text
     To list a bike, copy the <div class="models"> block below into the "Bikes available now" section
     just above (between its last </div> and </section>, outside this comment) and fill in the CAPS fields. One <a class="card wide"> per bike.
     Photo: put a side-view photo in assets/photos/ (about 1600px wide plus an 800px copy). Keep the alt text factual.
     The button opens the contact form with the bike named in the "Which bike?" field (use %20 for spaces).
     When the bike sells, delete its card. With no cards left, the section still shows the "Ask what's available" button.

<div class="models" style="margin-top:16px">
  <a class="card wide" href="../contact/?model=MODEL%20SIZE%20available%20now">
    <div class="photo has-img"><img src="../assets/photos/FILE-1600.jpg" srcset="../assets/photos/FILE-800.jpg 800w, ../assets/photos/FILE-1600.jpg 1600w" sizes="(max-width:820px) 100vw, 780px" alt="MODEL, side view, DESCRIBE FINISH AND SETTING" loading="lazy" decoding="async"></div>
    <div class="txt">
      <span class="num">Size SIZE</span><b>MODEL</b><span class="kind">Frame only / Complete bike / Demo bike</span>
      <p class="best">ONE OR TWO SENTENCES: wood species and finish, the build (drivetrain, wheels, tires, fork), and any wear if it's a demo bike.</p>
      <div class="specs"><span>WEIGHT lb frame</span><span>$PRICE, shipping quoted</span></div>
      <span class="go">Ask about this bike</span>
    </div>
  </a>
</div>
```
- **Build-your-price tool (idea, not built).** A buyer picks component packages (wheels, drivetrain, cockpit; suspension fork on the Hookset; for the fork, wood-composite or Celilo carbon on the Anadromous, plus ENVE carbon on the Redd) and sees an estimated price on the Ordering page.
- **Workshop stats.** Settled 2026-12-24: 75+ machining operations per frame (stat and Machining step), and no router-time figure anywhere on the site.

## Design notes and where to link them

Each note lives at `notes/<name>/index.html` and is listed on `notes/index.html`. To surface a note where it matters, add this block next to the relevant text, using the same markup on every page:

```html
<aside class="related"><span class="label">Design note</span><a href="../notes/rocker-dropout/">Spherically indexed rocker dropout</a><span>How the pivoting dropout locates and aligns the rear wheel.</span></aside>
```

The rocker dropout note is linked from Workshop > Dropouts and alignment, the Design notes list and every footer. Other good spots: the Dropouts row on each bike page. Don't link a note until its page has real content.

## Hosting (Cloudflare Workers)

Cloudflare publishes the `main` branch of this repo using `wrangler.jsonc` (no build command; the project name in Cloudflare must be `celilo-cycles`). `.assetsignore` lists the files that aren't served. celilocycles.com and www.celilocycles.com are Custom Domains on that project, which needs the domain's DNS to be at Cloudflare. The Google Workspace email records (MX, SPF, DKIM) live there too, so don't delete them.

### Previews

Merging to `main` changes the live site. To look at a change first, push it to any other branch: Cloudflare builds that branch and serves it at `https://<branch>-celilo-cycles.caleb-a14.workers.dev`, updated on every push. On a pull request, Cloudflare also comments with the link. Keep branch names short, in lowercase letters, numbers and hyphens.

- This needs **Settings > Build > Branch control > Enable Preview Builds** turned on in Cloudflare.
- Anyone with the link can open a preview. `_headers` tells search engines not to list any workers.dev address; celilocycles.com is not affected.
- The forms on a preview are real: anything sent is emailed to Scott.
