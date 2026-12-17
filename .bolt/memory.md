# Project memory

## Product intent & audience

- Site includes a `/price-guide` page presenting garden/urban room pricing tiers ("Which sounds most like your project?" section, now 3 price cards).
- Pricing tiers are size-based (m²) with a plumbing upgrade option; prices displayed as ranges with "+ VAT" suffix and en dash separators (e.g. "£28,000 – £35,000 + VAT").
- Some customer-stat figures on the page remain placeholders (e.g. "XX%") pending real values.

## Brand personality & voice

- Pricing copy uses descriptive tier labels (e.g. "Up to 30m²", "With plumbing") and named product tiers (e.g. "Urban Space Plus").

## Visual design & UX direction

- Price cards: consistent structure of tier label, H3 heading, blurb text, image, price, and button; card order is significant.
- En dash (–) is the preferred separator in price ranges.

## Decisions, constraints & rationale

- The fourth price card ("Large or Bespoke Build") was removed entirely; the section now shows three cards (Garden Office or Studio, Garden Room, Urban Space Plus). Card button logic is generic, so no other code changes were needed.
- Earlier pricing edits were strictly scoped: only tier labels, one heading, and prices changed; layout, styling, images, blurbs, buttons, and order untouched.
- Build verification performed after edits; passes with no errors.

## Open questions & assumptions

- Exact brand/site identity and full site scope are not yet established.
- Placeholder customer-stat values ("XX%") need real data.