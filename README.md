# Aryan Choudhary, portfolio

Personal portfolio of a product designer and UX team lead. Built with Next.js and React; every page is made ahead of time as static HTML. The molecule, lift and journey animations are hand-written WebGL, Canvas and CSS, with no animation library.

## Run it

Needs Node.js 20.9 or newer.

```
npm install
npm run dev
```

Opens on http://localhost:4173. For the real build: `npm run build`, then `npm start`.

## Where things are

- `app/`: the pages and `globals.css`
- `components/`: the header, footer, cards, lift and other parts of a page
- `content/`: all text and settings. Contact details and the form are in `content/config.js`
- `effects/`: animations and interactions, started by `components/effects/`
- `media/`: original pictures. After changing one, run `npm run images`
- `public/assets/`: what visitors download (made from `media/`), fonts and the resume

`npm run resume` makes the resume PDF again. `npm run screens` draws the illustrative case study screens again. Both need Chrome.

## Hosting

Vercel builds and publishes every push to `main`.
