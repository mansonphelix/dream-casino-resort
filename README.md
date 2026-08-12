# Dream Casino Resort — Static Website

A fully static, production-ready multi-page website for a licensed casino / hotel / restaurant complex in Accra, Ghana.

## Features

- **Pages:** Home, Casino, Restaurant, Hotel, Gallery, Contact, 404, Terms, Privacy
- **Compliance:** Age gate (18+) on casino page, responsible gambling notice sitewide, Gaming Commission of Ghana licence display, Terms & Privacy
- **Cookie consent banner** (optional analytics)
- **SEO:** Per-page meta, Open Graph, Twitter Cards, JSON-LD structured data (`LodgingBusiness`, `Casino`, `Restaurant`, `Hotel`), `sitemap.xml`, `robots.txt`
- **Accessibility:** Semantic HTML, ARIA labels, keyboard-friendly gallery & nav, focus styles
- **Performance-oriented:** Minimal CSS/JS, lazy-loaded images, system + Google Fonts with `display=swap`
- **Security:** CSP meta tag, `rel="noopener noreferrer"` on external links, no secrets in client JS
- **Dynamic content:** Menu & room data loaded from editable JSON (`assets/data/`)
- **Forms:** Contact form ready for Formspree / EmailJS (demo mode included)
- **Map:** Sandboxed Google Maps iframe embed (no API key)
- **CI/CD:** GitHub Actions workflows for Pages deploy + Lighthouse CI

## Quick Start

1. Unzip / clone this repository.
2. Open `index.html` in a browser, or serve locally:
   ```bash
   npx serve .
   ```
3. Replace placeholder images in `assets/img/` with optimised WebP + JPG.
4. Update domain references (`dreamcasino.gh`) and contact details.
5. Connect the contact form to Formspree or EmailJS.
6. Push to `main` and enable GitHub Pages (Actions source).

## Editing Content Without Rebuild

- **Menu:** edit `assets/data/menu.json`
- **Rooms:** edit `assets/data/rooms.json`
- Copy, hours, licence number: edit the relevant HTML pages (or extract into JSON later)

## Custom Domain

Add a `CNAME` file at the repo root containing your domain, e.g.:

```
www.dreamcasino.gh
```

Then configure DNS and enable “Enforce HTTPS” in repository Pages settings.

## Licence Notice

Demo content only. Licence number and regulatory references are illustrative. Confirm all compliance requirements with legal counsel and the Gaming Commission of Ghana before launch.

## Structure

```
/
├── index.html, casino.html, restaurant.html, hotel.html, gallery.html, contact.html
├── 404.html, terms.html, privacy.html
├── robots.txt, sitemap.xml
├── assets/css/style.css
├── assets/js/main.js
├── assets/img/
├── assets/data/menu.json, rooms.json
└── .github/workflows/deploy.yml, lighthouse-ci.yml
```

## Image Credits

All photographs are from [Unsplash](https://unsplash.com) and are free to use under the [Unsplash License](https://unsplash.com/license) (no permission required). Replace with your own property photos for production.
