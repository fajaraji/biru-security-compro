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
