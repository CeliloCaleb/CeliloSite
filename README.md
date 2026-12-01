# Celilo Cycles site

Plain static site for GitHub Pages. No build step, no dependencies. Edit the HTML files and push.

## Files

- `index.html`: home page (hero, bikes, why wood, workshop, ordering and guarantee, contact)
- `hookset.html`, `redd.html`, `anadromous.html`: one page per model
- `styles.css`: all styling, light and dark
- `site.js`: **the three settings you must fill in** (Stripe deposit link, form endpoint, contact email), plus tiny helper code
- `assets/`: photos, geometry charts, video

## Before it goes live

1. **Deposits.** Create a Stripe Payment Link (or Checkout link) and paste it into `depositUrl` in `site.js`. Every "Place a deposit" button uses it. Until it is set, those buttons jump to the contact form.
2. **Contact form.** Make a free form endpoint with Formspree or Web3Forms (it emails each submission to you) and paste its URL into `formEndpoint` in `site.js`. Until it is set, the form shows a message asking people to email instead.
3. **Email.** Put the public address in `email` in `site.js`. It shows under the form as a fallback and stays hidden while empty.
4. **Photos and captions.** Dashed boxes mark every photo slot. Put image files in `assets/`, replace each `<div class="ph">` with an `<img src="assets/name.jpg" alt="...">`, and keep the one-line factual caption under it.
5. **Lumber-rack video.** Add the clip as `assets/lumber-rack.mp4` and replace the placeholder in the Why Wood section with a `<video controls src="assets/lumber-rack.mp4">`.
6. **Geometry charts.** Add the Small, Medium and Large images for the Hookset and Redd. Check that the Redd charts are labeled Gravel, not Hardtail. The Anadromous has none yet.
7. **Design notes.** Link the rocker dropout write-up in the Workshop section.
8. **Prices.** The home page says frames start at $4,000 and complete bikes at $7,000. Update it there when prices change.

## Hosting

Settings > Pages > deploy from the branch you choose. To use celilocycles.com, add a `CNAME` file containing `celilocycles.com` and point the domain's DNS at GitHub Pages. Do that only when you are ready to switch from Carrd.
