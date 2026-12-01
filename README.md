# Biru Security

Live site: https://biru-security-compro.fajaraji2515.workers.dev/

Bilingual company profile built with Astro.

## Development

```sh
npm ci
npm run dev
npm run build
```

Deploy the built `dist` directory with `wrangler deploy`. The Worker configuration binds D1 as `DB` and R2 as `MEDIA`; the current static site does not use them.

Project images under `public/images` are served from the site's MEDIA bucket at the same paths; when an object is absent the Worker falls back to bundled assets. Upload changed images to matching `images/...` keys before deployment. Local Astro development serves the bundled files.
