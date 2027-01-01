# ipig.me

Personal portfolio website of **iPig** — a 15-year-old developer from Taiwan.

Built with [Next.js](https://nextjs.org) (Pages Router, static export) and
[Mantine v7](https://mantine.dev).

## Development

Requires Node.js `>=22.22.2` (see `.nvmrc` — Cloudflare Pages reads this).

```bash
yarn dev      # start the dev server
yarn build    # static export to ./out
yarn lint     # eslint
```

Deployed on Cloudflare Pages: build command `yarn build`, output directory `out`.

## Structure

```
pages/            Next.js pages (_app, _document, index)
components/       UI sections (header, hero, about, skills, projects, contact, footer)
data/site.ts      ← All site content lives here — edit this file to update the site
styles/           Global styles + effects CSS module
theme.ts          Mantine theme (colors, fonts, radii)
public/           Static assets (avatar, images)
```

To update any text, projects, skills or links, edit `data/site.ts` —
the rest of the site reads from it.
