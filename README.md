# Sable - clothing store front-end

A portfolio-grade store front-end: minimal-luxury clothing brand, mock catalogue, no backend.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000. For a production build: `npm run build && npm start`.

## Stack

- Next.js 15 (App Router) + TypeScript
- Tailwind v4 (`@theme` tokens in `app/globals.css`)
- Motion (`motion/react`) for every animation
- Lenis for smooth scroll (skipped under `prefers-reduced-motion`)
- Zustand + `persist` for the cart (localStorage key `sable-cart`)

## Pages

- `/` editorial home: full-bleed hero with a masked line-by-line headline reveal and a slow image scale, new arrivals, collection split, studio statement, editorial band
- `/shop` client-side filters (collection, size, colour), sort control, result count
- `/product/[slug]` gallery with thumbnail cross-fade and hover zoom, size selector, add to cart, details accordion, related pieces
- cart drawer: line items, quantity, subtotal, mock checkout and confirmation
- `/about` studio page

## The product transition

Clicking a product card runs a shared-element transition. The grid thumbnail rect is captured, an overlay image mounts in a persistent layer in the root layout, and once the product page reports where its hero image sits, the overlay flies from the thumbnail into that frame while the page fades up underneath. It is Motion-driven and FLIP-based rather than `layoutId`-based, because Motion pairs `layoutId` elements unreliably across App Router route boundaries (the outgoing tree unmounts before the incoming one mounts). The overlay lands exactly on the hero frame and the real image takes over, so there is no visible swap. Under `prefers-reduced-motion` the flight is skipped.

Files: `components/flight/flight-provider.tsx`, `components/product-card.tsx`, `components/product/product-gallery.tsx`.

## Where to change things

- Catalogue: `lib/products.ts` (products, collections, colours, sizes, copy)
- Palette and type: `app/globals.css` (`@theme`)
- Fonts: `app/layout.tsx` (Inter Tight for UI, Instrument Serif for headlines)

## Photography

All photography comes from Unsplash and is loaded from their CDN through `next/image`. To swap one, replace the `id` in `lib/products.ts` with your own Unsplash id or a local file in `public/`, and keep the `alt` text accurate.

| Product | Slug | Unsplash photo ids |
| --- | --- | --- |
| Long Line Coat | `long-line-coat` | `photo-1744707850576-7e31b3ce5021`<br>`photo-1539533113208-f6df8cc8b543`<br>`photo-1653875842174-429c1b467548` |
| Belted Trench | `belted-trench` | `photo-1633821879282-0c4e91f96232`<br>`photo-1608635680046-aebf91c1a9c8`<br>`photo-1573545289441-827c028f7a3b` |
| Oversized Overcoat | `oversized-overcoat` | `photo-1680690395101-1b2a56c0ac21`<br>`photo-1680690599369-8878cf3eeb59`<br>`photo-1755214832310-074c4cc45372` |
| Wrap Coat | `wrap-coat` | `photo-1550872199-63f4382fe925`<br>`photo-1728507523169-7e2278089d6b`<br>`photo-1728507523256-47e4caeed925` |
| Double-Faced Coat | `double-faced-coat` | `photo-1739301722226-b60b59c3590a`<br>`photo-1764298493462-071f7e39b02c`<br>`photo-1613915617430-8ab0fd7c6baf` |
| Wide Leg Trouser | `wide-leg-trouser` | `photo-1632282005753-29f80ed13c93`<br>`photo-1668952135120-7d997b1b3778`<br>`photo-1627130697816-4d71dbfe6a5b` |
| Relaxed Blazer | `relaxed-blazer` | `photo-1668952135120-7d997b1b3778`<br>`photo-1659522761084-79196b64abe4`<br>`photo-1623421536280-fa8ae906ed1d` |
| Sleeveless Silk Shirt | `sleeveless-silk-shirt` | `photo-1770294758906-c8762abb2c8b`<br>`photo-1605084198811-7a358b91dc15`<br>`photo-1621341103818-01dada8c6ef8` |
| Oversized Poplin Shirt | `oversized-poplin-shirt` | `photo-1603252109303-2751441dd157`<br>`photo-1621072156002-e2fccdc0b176`<br>`photo-1580682312385-e94d8de1cf3c` |
| Merino Crew | `merino-crew` | `photo-1766056278792-d5b15656b7e8`<br>`photo-1542219550-2da790bf52e9`<br>`photo-1625899845678-3fad6a4a1846` |
| Ribbed Wool Knit | `ribbed-wool-knit` | `photo-1571513800374-df1bbe650e56`<br>`photo-1557303696-f0a415dc1b3e`<br>`photo-1773747203069-50170091264e` |
| Brushed Scarf | `brushed-scarf` | `photo-1554967651-3997ad1c43b0`<br>`photo-1666112514265-a432cd607ce1`<br>`photo-1666112514180-193096c14938` |
| Cotton Jersey Tee | `cotton-jersey-tee` | `photo-1521572163474-6864f9cf17ab`<br>`photo-1651761179569-4ba2aa054997`<br>`photo-1622445275463-afa2ab738c34` |
| Loopback Sweatshirt | `loopback-sweatshirt` | `photo-1578681994506-b8f463449011`<br>`photo-1620799140408-edc6dcb6d633`<br>`photo-1618354691373-d851c5c3a990` |
| Leather Tote | `leather-tote` | `photo-1760624294582-5341f33f9fa4`<br>`photo-1624687943971-e86af76d57de`<br>`photo-1637759292654-a12cb2be085e` |

Editorial images:

| Where | Unsplash photo id |
| --- | --- |
| Home hero | `photo-1573545289441-827c028f7a3b` |
| Collection split, Long Line | `photo-1633821879282-0c4e91f96232` |
| Collection split, Warm Ground | `photo-1766056278792-d5b15656b7e8` |
| Home editorial band | `photo-1558769132-cb1aea458c5e` |
| Studio page, opening image | `photo-1627130697816-4d71dbfe6a5b` |
| Studio page, closing image | `photo-1572705824045-3dd0c9a47945` |

URL pattern: `https://images.unsplash.com/<photo-id>?auto=format&fit=max&q=80&w=<width>`. Unsplash licence: free to use, attribution not required (https://unsplash.com/license).

## Notes

- The cart, checkout and order confirmation are mock. Nothing is charged and nothing ships.
- Product photos are placeholder stock, so a product's three images are three different garments in the same colour story rather than one piece shot three ways. Replace them with your own shoot.
- Secondary grid images and duplicate gallery images use `alt=""` with `aria-hidden`, so a screen reader announces each product once.
