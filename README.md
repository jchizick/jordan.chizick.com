# Jordan Chizick

Source for Jordan Chizick’s portfolio at [jordan.chizick.com](https://jordan.chizick.com/).

## Local development

Use Node.js 24, then run:

```sh
npm ci
npm run dev
```

Open the URL reported by Vite. The portfolio is at `/`, five case studies live under `/projects/`, and the illustration gallery is at `/hairline/`.

## Production build

`npm run build` type-checks the source and writes the static site to `dist/`. `npm run preview` serves that output locally. For deployment, publish `dist/` at the domain root with directory index pages enabled.

The old `/jordan/` page URLs forward to their current pages along with their query strings and fragments. Portfolio media and standalone Hairline studies retain their `/jordan/` asset URLs. The [Hairline studies](public/jordan/hairline/studies) also open directly as HTML files. Font and Hairline license notices are included with their respective assets.
