# Project memory

## Product intent & audience

- Multi-page static site (HTML) including a `/price-guide` page presenting garden/urban room pricing tiers ("Which sounds most like your project?" section, 4 price cards).
- Pricing tiers are size-based (m²) with a plumbing upgrade option; a fourth "Bespoke Build" tier covers fully custom projects (any size/layout, priced at consultation).
- Prices displayed as ranges with "+ VAT" suffix and en dash separators; bespoke tier uses a "£85,000+" style figure.
- Some customer-stat figures on the page remain placeholders ("XX%") pending real values.
- Site includes a redirect page and a 404 page alongside main and price-guide pages.

## Brand personality & voice

- Pricing copy uses descriptive tier labels (e.g. "Up to 30m²", "With plumbing", "Fully bespoke") and named product tiers (e.g. "Urban Space Plus").
- Bespoke tier replaces the "XX% of customers" line with "Priced at your design consultation" — an accepted variant for custom tiers.

## Visual design & UX direction

- Price cards: consistent structure of tier label, H3 heading, blurb text, image, guide price box, underline below price box, and "Book My Call" button; card order is significant.
- Card images come from an existing pool of garden room images (e.g. `tier-bespoke.webp`); avoid reusing the same image across cards.
- Responsive card grid: 4 in one centred row on large desktop (equal width/height), 2 per row on laptops/tablets, 1 per row on mobile; cards centred at all breakpoints.
- En dash (–) is the preferred separator in price ranges.

## Decisions, constraints & rationale

- A fourth price card ("Bespoke Build") was re-added after previously being removed; section shows four cards (Garden Office or Studio, Garden Room, Urban Space Plus, Bespoke Build).
- Earlier pricing edits were strictly scoped: only tier labels, one heading, and prices changed; layout, styling, images, blurbs, buttons, and order untouched.
- A Google Tag Manager tracking snippet (user-supplied script with container ID) is now embedded in the `<head>` of every page, including redirect and 404 pages, placed consistently before the closing head tag. Snippet source is authoritative from user input; container ID lives in the HTML files, not in memory.
- Build verification performed after edits; passes with no errors.

## Open questions & assumptions

- Exact brand/site identity and full site scope are not yet established.
- Placeholder customer-stat values ("XX%") need real data (bespoke card intentionally uses the consultation line instead).
- GTM tag is a partial/embedded setup (loads GTM and initializes dataLayer); whether a full `gtm.js` iframe noscript fallback or additional tag configuration is wanted is unconfirmed.