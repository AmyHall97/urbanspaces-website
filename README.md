# urban-spaces-website

Two-page guide-price lead funnel for **Urban Spaces** (garden rooms & annexes).
Live at **https://price-guide.urban-spaces.uk**.

| URL | File | Purpose |
| --- | --- | --- |
| `/` | `index.html` | Page 1: opt-in with the GHL survey |
| `/price-guide` | `price-guide.html` | Page 2: guide-price cards and the GHL calendar |
| `/guide-price` | `guide-price.html` | Redirects to `/price-guide` |
| any unknown URL | `404.html` | Not-found page |

Shared styles: `styles.css`. Page 2 script: `price-guide.js`.
All files sit at the top level (no folders) and use relative paths (`./logo-white.svg`).

## Commands

```bash
npm install
npm run dev       # local dev / Bolt preview (Page 2 at /price-guide)
npm run build     # builds to ./dist
npm run preview   # serves the built ./dist
```

Cloudflare Worker: build command `npm run build`, deploy command `npx wrangler deploy`.
`wrangler.jsonc` serves `./dist` as static assets (`auto-trailing-slash`, `404-page`).

## Placeholders to replace (Page 2 only)

Search `PLACEHOLDER` in `price-guide.html`:

- 4 guide prices: `£XX,XXX – £XX,XXX` (tiers 1–3) and `From £XX,XXX` (tier 4)
- 3 sales stats: `XX% of our customers choose…`
- VAT note: confirm whether guide prices are shown + VAT

For reference, these are the project prices published on urban-spaces.uk (Dec 2026, + VAT where shown).
Use them to set the ranges, then confirm with the client:

- Garden offices: 24m² £44,000 · 29.8m² £57,000
- Gyms and games rooms: 27–29m² £44,000–£61,000
- Studio and wellness rooms: 28–29m² £63,000–£66,000
- Annexes: 24m² £48,000 · 30m² £77,000
- Large entertaining room: 70m² £132,000

## Verified sources for trust claims (urban-spaces.uk)

- 30-year structural warranty
- Quote within 48 hours of the design visit
- Business Awards UK 2026 winner
- In-house carpenters, plumbers and electricians
- Small deposits
- Testimonials quoted word for word from the homepage

## Rules (do not break when editing)

- No phone, email, address, `tel:` or `mailto:` anywhere.
- Nav has only the logo and one CTA. Page 1: "Get Your Free Price Guide" → `#form`. Page 2: "Book My Call" → `#calendar`.
- Page 1: every link goes to `#form`, and there are no prices.
- Footer: plain text only, no links, no coverage area.
- The GHL embeds are pasted word for word. Don't edit them.
- The Page 2 calendar section is always visible.
