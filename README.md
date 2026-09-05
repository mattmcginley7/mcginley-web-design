# McGinley Web Design

The portfolio for Matt McGinley: independent web design and development for local businesses in Oxford, Pennsylvania and beyond.

## Deploy on Netlify

Connect this GitHub repository to Netlify and select `main`.

- Build command: `npm run build`
- Publish directory: `out`
- Node version: `22`

These settings are included in `netlify.toml`. The site exports to plain HTML, CSS, JavaScript, fonts, and images; no server or Netlify Next.js adapter is needed.

For a manual deploy, run `npm ci` and `npm run build`, then drag the generated `out` folder into Netlify. Upload the built folder, not the source repository ZIP.

## Development

Requires Node 22.13 or newer.

```sh
npm ci
npm run dev
```

`npm test` builds the production export and verifies core portfolio content, inquiry fields, local assets, and section links.

## Content and functionality

- Four project examples, with restaurant and salon redesign concepts labeled as concepts.
- New websites, redesigns, and ongoing care services.
- Original full portrait of Matt, about section, and four-step process.
- Email and phone links plus an inquiry form that prepares a draft in the visitor’s email application. Visitors must send that draft themselves; there is no backend form submission service.
- Responsive layouts, keyboard focus states, skip navigation, and reduced-motion support.

Page content lives in `app/page.tsx`, styling in `app/globals.css`, and the inquiry form in `app/inquiry-form.tsx`. Images are in `public/`.

The September 2026 redesign uses near-black and white surfaces, electric lime accents, oversized typography, and project screenshot compositions. Pricing remains private and individually quoted.
