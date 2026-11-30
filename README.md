# ADESMY Fiber Optics Website

Static multi-page website for **ADESMY Fiber Optics Resources and Collection Limited**, structured for clean maintenance and direct deployment to **Netlify**.

## Project Structure

```text
.
├── index.html          # Home page (/)
├── about.html          # About Us page (/about)
├── services.html       # Services page (/services)
├── gallery.html        # Project Gallery page (/gallery)
├── reviews.html        # Client Reviews page (/reviews)
├── contact.html        # Contact & Quote page (/contact)
├── 404.html            # Custom 404 error page
├── netlify.toml        # Netlify build, Pretty URLs, redirects, and headers
├── robots.txt          # Search engine crawl rules
├── sitemap.xml         # Sitemap with clean slash URLs
├── ade.pdf             # Downloadable company profile
├── css/
│   ├── base.css        # Design tokens (colors/radii), reset, typography, buttons
│   ├── layout.css      # Header, sticky navigation, mobile drawer, grids, footer
│   └── components.css  # Hero, stats, service cards, checklist, gallery, forms, CTA, 404
└── js/
    ├── config.js       # Contact channels (WhatsApp/email) & legacy hash route map
    ├── main.js         # Mobile menu toggle, active nav sync, legacy #/ redirects
    └── contact.js      # WhatsApp & email quote message builder (contact page)
```

## Netlify Deployment & Slash Routing

1. Push this repository to GitHub/GitLab/Bitbucket and connect it to Netlify (or drag-and-drop the folder into Netlify Drop).
2. No build step is required (`netlify.toml` sets `publish = "."` and `pretty_urls = true`).
3. Netlify automatically serves each HTML file at its clean slash URL:
   - `/` &rarr; `index.html`
   - `/about` &rarr; `about.html`
   - `/services` &rarr; `services.html`
   - `/gallery` &rarr; `gallery.html`
   - `/reviews` &rarr; `reviews.html`
   - `/contact` &rarr; `contact.html`
4. Helpful aliases are permanently redirected (`301`) in `netlify.toml` (e.g., `/home`, `/about-us`, `/our-services`, `/projects`, `/testimonials`, `/contact-us`, `/quote`, `/profile`).
5. Legacy single-page hash links (such as `/#/services` or `/#/contact`) are automatically redirected to their clean slash URLs by `js/main.js`.

## Local Preview

To test clean slash URLs locally (matching Netlify):

```bash
npx serve .
```

Or with the Netlify CLI (also tests `netlify.toml` redirects):

```bash
npx netlify dev
```
