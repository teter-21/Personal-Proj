# Lester Lerios — Portfolio

A responsive, dependency-free HTML/CSS/JavaScript portfolio built from the original personal site. It retains the existing work, about, education, and contact sections.

## What changed

- Responsive navigation with an accessible light/dark theme toggle (saved in `localStorage`, system preference on first visit).
- Light scroll-reveal transitions and scroll-aware navigation indicators, with reduced-motion support.
- A **View resume** and **Download PDF** action in the hero.
- Interactive in-page live previews for all six projects using a native `<dialog>` and `<iframe>`, with click-outside / Escape / close support, loading feedback, and direct links when embedding is blocked.
- Tasktervity replaces To-Do List, using the provided cover screenshot and Render link.
- Grouped frontend, backend, and hosting skills.
- GitHub, LinkedIn, and Facebook links; working `mailto:` and one-click copy-email control.

## How to preview locally

Run a local static server from the project directory:

```bash
python -m http.server 5500
```

Visit `http://localhost:5500`. Alternatively, publish the contents of this folder to any static host; no build step is necessary.

## Files

- `index.html` — page structure and accessible dialog.
- `styles.css` — original editorial design plus light/dark design tokens, responsive styles, and motion.
- `main.js` — interaction logic and explicit project preview URLs.
- `Images/tasktervity-cover.png` — provided Tasktervity screenshot.
- `Images/social-*.png` — provided social icons.
- `assets/Lester-Lerios-Resume.pdf` — previously supplied resume PDF.

## Verification

Check both themes and keyboard navigation, the project filters, responsive mobile menu, and live preview modal. For the modal, try a project that permits embedding and one that does not. An iframe `load` event cannot reliably distinguish a successful load from an `X-Frame-Options` / CSP refusal, so the direct link remains visible at all times.

The clipboard action works best on HTTPS or localhost; on browsers without the Clipboard API, a local copy fallback is attempted.

## Privacy before publishing

Review the resume PDF and project screenshots: they may include personal email addresses, a phone number, or account details that will become publicly downloadable when the portfolio is deployed.
