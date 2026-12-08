# Advocate Aman Soni — Website

A plain **HTML, CSS and JavaScript** informational website for Advocate Aman
Soni (Hansi, Haryana), built as the final Web Development project for the
IIM Bangalore BBA DBE programme.

No build step, no framework, no dependencies to install. Open the file or
host it anywhere that serves static files.

## Business overview

| | |
|---|---|
| Professional | Advocate Aman Soni |
| Profession | Advocate (not a Chartered Accountant) |
| Category | Legal & Professional Services |
| Location | Near Nirankari Bhawan, Hansi, Haryana *(complete address to be confirmed)* |
| Phone / WhatsApp | +91 84210 40000 |

The practice covers two areas: **GST & Indirect Tax** and **Trademark**,
across eight services (GST Registration, GST Maintenance, GST Return
Filing, GST Reports, GST Consultation, GST Documentation, Trademark
Registration, Trademark Documentation).

## Technology stack

- **HTML5** — single page, semantic sectioning (`index.html`)
- **CSS3** — one stylesheet, custom properties for the design system, no
  framework (`assets/css/style.css`)
- **Vanilla JavaScript** — no libraries (`assets/js/main.js`), handling:
  - the Bar Council of India (Rule 36) disclaimer gate
  - the sticky/mobile navigation
  - scroll-reveal animations (skipped automatically for
    `prefers-reduced-motion`)
  - the pricing section's draft/hidden state

No npm, no bundler, no Node.js required to run or edit this site.

## Design system

| Colour | Hex |
|---|---|
| Electric Blue | `#3157FF` |
| Warm Cream | `#F7F3EA` |
| Dark Navy | `#14233D` |
| Acid Lime | `#D7F36A` |
| Tangerine Orange | `#FF7547` |

Typography: **Space Grotesk** for display/headings, **Inter** for body
text. Both are self-hosted in `assets/fonts/` (SIL Open Font Licence), so
the site makes no requests to outside servers.

## Project structure

```
IIM-B-Project/
├── index.html              Single-page site: all sections
├── assets/
│   ├── css/style.css        Full design system & responsive layout
│   ├── js/main.js           Disclaimer gate, nav, reveal animations
│   ├── fonts/               Space Grotesk & Inter (woff2) + licences
│   └── img/favicon.svg      Favicon
├── .github/workflows/
│   └── deploy.yml           GitHub Pages deployment workflow
└── README.md
```

## Running locally

No installation needed — just a static file server (opening the file
directly also works, except the fonts' preconnect warnings are harmless).

```bash
# Option 1: Python (already on most systems)
python3 -m http.server 8080
# then open http://localhost:8080

# Option 2: Node, if you have it
npx serve .
```

## Pricing — stored but unpublished

Two prices were supplied for this project:

- **GST Registration & Maintenance** — ₹1,000 **per month** (recurring)
- **Trademark Registration** — ₹899 **+ GST** (per application)

They are written into `index.html` inside the `#pricing` section, but that
section is hidden from every visitor by default
(`style.css`: `.pricing { display: none; }`), so a live, public copy of
this site currently shows **no pricing information**.

To review the pricing section as a **draft** (not published), open the
site with `?draft=1` appended to the URL, e.g.:

```
https://dakshkworks-coder.github.io/IIM-B-Project-WD/?draft=1
```

This reveals the section locally/for review only, with an on-page banner
explaining it is a draft. **Before making it public:**

1. The advocate must confirm both prices and exactly what each package
   includes.
2. The site must be reviewed against the Bar Council of India's Rule 36
   and the applicable website-information provisions.
3. Only then should `data-pricing-published="false"` be changed to
   `"true"` in `index.html` **and** the `.pricing { display: none; }`
   rule removed from `style.css`.

## Deployment (GitHub Pages — free)

This repo includes a ready-to-use GitHub Actions workflow
(`.github/workflows/deploy.yml`) that publishes the site to GitHub Pages
on every push to `main`. Since this is a plain static site, the workflow
does no build step — it publishes the repository's files directly.

**One-time setup, after pushing this repo to GitHub:**

1. Go to the repository on GitHub → **Settings → Pages**.
2. Under **Build and deployment → Source**, choose **GitHub Actions**.
3. Push to `main` (or re-run the workflow from the **Actions** tab).
4. The site will be published at:
   `https://dakshkworks-coder.github.io/IIM-B-Project-WD/`

Since this project uses no bundler, there is no base-path configuration
to adjust — the plain file paths in `index.html` (`assets/...`) already
work from a project-pages subpath.

## Testing performed

- Verified at four widths: desktop (1440px), laptop (1280px), tablet
  (834px), and mobile (390px)
- Mobile navigation (hamburger → full-screen drawer) opens and closes
  correctly
- `tel:+918421040000` and `https://wa.me/918421040000` links verified
- No broken in-page anchor links
- No console or page errors
- `prefers-reduced-motion` respected (marquee and scroll-reveal both
  disable themselves)
- Pricing section confirmed hidden (`display: none`) without `?draft=1`,
  and visible with it

## Compliance notes (Bar Council of India)

This website is built to stay informational rather than promotional:

- No fake testimonials, reviews, statistics, rankings, or claims of
  outcomes/wins
- No discounts, crossed-out prices, or urgency banners
- A Rule 36 disclaimer gate is shown before the site's content, matching
  common practice for Indian advocates' websites
- All professional particulars (qualifications, enrolment number,
  complete office address, professional introduction) are left as
  clearly marked placeholders until the advocate supplies and verifies
  them
- Pricing stays unpublished until confirmed and compliance-reviewed (see
  above)

## What's a placeholder right now

The advocate should supply/verify the following before public launch:

- [ ] Complete office address
- [ ] Professional introduction (text)
- [ ] Academic qualifications
- [ ] Bar Council enrolment number
- [ ] Professional background
- [ ] Confirmation of the two prices and their inclusions
- [ ] Bar Council of India Rule 36 compliance sign-off

These are marked with a dashed-underline *"To be confirmed by the
advocate"* label directly on the page, and as HTML comments in
`index.html` where relevant — search for `TODO` or `placeholder` to find
every one.

---

*Prepared as a student project for IIM Bangalore's BBA DBE Web
Development final assignment.*
