# Vixara website

40 static pages. The finished website is in `docs/`. The text and data are in `src/`.

## 1. Fill in your details first
Edit `site.config.json`:

| Field | What to enter |
|---|---|
| `legalName` | Name on your GST and IEC records |
| `email` | The address buyers write to |
| `customDomain` | The address set in GitHub Pages. Keep it the same as that setting |
| `phone`, `whatsapp` | With country code, for example `+91...`. The WhatsApp button appears when filled |
| `street`, `postcode` | Business address |
| `formEndpoint` | Optional. A form service address (Formspree or similar), so that enquiries are sent straight from the page |
| `credentials` | Your real IEC, GSTIN and RCMC numbers. Each row appears on the About page only when it has a number |
| `searchConsoleToken` | From Google Search Console, HTML tag method |

Then run `node build.mjs` (Node 20.11 or newer, nothing to install). It rebuilds `docs/` and lists fields that are still empty.

## 2. Put it on GitHub
1. In the `appenthusiastic` account, create a public repository named `vixara`.
2. Upload everything in this folder, or run:
   ```
   git init -b main
   git add .
   git commit -m "Vixara website"
   git remote add origin https://github.com/appenthusiastic/vixara.git
   git push -u origin main
   ```
3. Repository Settings > Pages > Deploy from a branch > `main` and `/docs`.
4. Custom domain: `www.vixara.in`. Tick Enforce HTTPS when it becomes available.

## 3. Point the domain
At the company where you bought vixara.in, keep any email (MX) records and set:

| Type | Name | Value |
|---|---|---|
| CNAME | www | appenthusiastic.github.io |
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |

## 4. Get found
1. Add the site to Google Search Console and Bing Webmaster Tools, and submit `https://www.vixara.in/sitemap.xml`.
2. Create a Google Business Profile for the Surat address.
3. Add real product photos, one real shipment story at a time, and new product pages in `src/products.mjs`.
4. Get links from places that already know you: export council directory, chamber of commerce, suppliers.

## 5. The home page animation
`src/journey.mjs` draws the scene and holds the step text. `src/assets/journey.js` moves it. It pauses when it is off screen, and does not start by itself for visitors who ask their device for less motion.

The fine-line background (`src/assets/note.svg`) is drawn by `tools/note.py`, which also lists the products and places on the seals. Run it only to change the artwork.

## 6. Keep it true
Trade rules are in `src/markets.mjs` and `src/products.mjs`. Check them every month and when an agreement enters into force. Update `factsChecked` in `site.config.json` only after you have checked.
Ask a native speaker to read the German, French, Spanish and Arabic pages in `src/languages.mjs`.
