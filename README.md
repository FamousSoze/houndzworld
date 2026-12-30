# HOUNDZWORLD.NET (staging skeleton, Phase 1)

ONLYROUGH presents HOUNDZWORLD. This is the Phase 1 skeleton: design system, nebula background,
main menu, simple view, placeholder home and shop pages, and shells for the other sections.
Nothing here is connected to Shopify, Stripe or any data source yet.

## Run it

    npm install
    npm run dev        # http://localhost:3000
    npm run build && npm start   # production check

Needs Node 20 or newer.

## Where things live

- `src/app/globals.css`     design tokens (colours, fonts, spacing) and all styles
- `src/lib/sections.ts`     the seven menu sections, labels and blurbs
- `src/content/placeholder.ts`  every piece of placeholder content, in one place
- `src/components/`         background, menu, header, footer, slots, cubes
- `public/brand/`           logos (HOUNDZWORLD SVG traced from your PNG, ONLYROUGH SVGs optimised)
- `public/fonts/`           Roboto (variable), Silkscreen (pixel placeholder), Michroma (display stand-in)

## Fonts and licences

- **Display font swap point:** `--font-display` at the top of `globals.css`. Change it in one place.
- **MataBold** is a private placeholder only. Its licence is not cleared for public use. The file sits in
  `public/fonts-private/display.woff2`, which is git-ignored. Do not commit it, and do not deploy the site
  publicly with it: anything in `public/` is served to visitors. Delete the file before any public deploy and the
  site falls back to the open-licence Michroma stand-in automatically.
- Roboto, Silkscreen and Michroma are SIL Open Font Licence.
- Silkscreen is a proposal for the pixel font, not a final choice.

## Staging rules

- The site sets `noindex` so search engines ignore it. Remove that only at launch (Phase 4).
- Simple view (header button) turns off the animated background and all motion. Reduced-motion settings are respected.
