# Car Accessories — Design & Product Brief

## Purpose
Create a focused e‑commerce experience for car accessories inspired by modern product sites (Bolt, Mobbin, automotive retailers). Emphasize fast discovery, clear product detail, and confident purchase flows.

## Guiding principles
- Purposeful components, minimal friction
- Mobile-first, fast interactions
- High signal product pages (photos, fitment, reviews)
- Trust: warranties, returns, clear shipping

## Target users
- DIY vehicle owners looking for parts & styling
- Enthusiasts seeking performance or aesthetic upgrades
- Gift shoppers and fleet operators

## Core features
- Home / category discovery feed with curated collections
- Robust filtering: make/model/year fitment, category, price, brand
- Product detail: gallery, fitment checker, specs, installation guides, reviews
- Quick add to cart, saved builds/wishlist, bundles & upsells
- Account dashboard: orders, vehicles, saved fitments
- Checkout: address autofill, shipping options, promo codes

## Information architecture (top-level)
- Home
- Shop (by category)
- Fitment lookup
- New / Featured / Collections
- Brands
- How-to / Install guides
- Cart / Checkout
- Account / Orders

## Component inventory (inspired patterns)
- Hero with curated collection cards
- Product card (image, short title, price, rating, quick-fit badge)
- Grid with infinite scroll / pagination toggle
- Persistent filter rail (mobile: bottom sheet)
- PDP: gallery, fitment selector, highlights strip (free shipping, warranty), CTA
- Sticky add-to-cart bar on mobile
- Modal quick view
- Toast notifications and inline validation

## Visual language & content
- Clean, automotive-focused imagery with context (installed shots + detail)
- Palette: neutral base + 1–2 accent colors for calls-to-action
- Typography: geometric sans for headings, legible body
- Tight spacing system, 8px baseline
- Iconography for categories & trust signals

## Interactions & microcopy
- Progressive disclosure for specs and compatibility
- Clear CTA hierarchy: Primary (Buy), Secondary (Save/Compare), Tertiary (Ask)
- Error states that suggest fixes (e.g., "Select vehicle to check fitment")
- Loading skeletons for lists and PDP media

## Commerce considerations
- SKU + compatibility matrix per product
- Variant rules (size, color, material)
- Cross-sell (bundle builder) and post‑purchase recommendations
- Returns, warranty, and installation policy pages

## Accessibility & performance
- Keyboard & screen reader support for key flows
- High-contrast CTAs and focus states
- Optimize images (responsive, lazy load), minimize JS on critical paths

## Metrics & analytics
- Conversion rate by category and vehicle fit
- Add-to-cart and checkout abandonment
- Search and filter conversion
- Repeat purchase and LTV by product type

## Next steps (MVP)
1. Define product data model (fitment, variants, assets, specs).
2. Create component library: product card, PDP shell, filter system.
3. Build mobile-first product listing and fitment flow.
4. Prototype checkout with saved vehicles and quick-fit validation.
5. Run usability tests with target users.

Notes: Keep inspiration high-level. Avoid copying exact layouts; adapt patterns that improve clarity and buy flow for accessories.
## Phased roadmap (updated)

### Phase 1 — Static website with WhatsApp ordering (MVP)
- Hard-coded product catalog and curated collections (no backend cart).
- Every product and variant exposes a WhatsApp order CTA that opens a prefilled chat to sales:
    - Use wa.me or https://api.whatsapp.com/send?phone=<PHONE>&text=<URLENCODED_MESSAGE>
    - Prefill message template: "Hi — I'd like to order: {Product name} (SKU: {SKU}), Variant: {variant}, Qty: {n}. Vehicle: {make} {model} {year}. Shipping: {address / city}. Ref: {page URL}"
- Mobile-first UX: sticky WhatsApp FAB on product pages and a sticky add-to-order bar on mobile.
- Track clicks and opened chats (analytics event: whatsapp_order_initiated), include product metadata in data attributes for later migration.
- Minimal server assets: static site hosting, images optimized and lazy-loaded.

### Phase 2 — Web application (future)
- Introduce product data model, server-side APIs, cart, account, saved vehicles, and order management.
- Migrate WhatsApp preorders into order records and optionally allow converting WhatsApp requests into internal orders.
- Replace hard-coded links with API-backed product pages, search service, and dashboard for sales.

## Global search & UX improvements
- Single global search bar visible on all pages (desktop header + mobile sticky/search icon).
- Core behaviors:
    - Instant autocomplete (typeahead) with top suggestions: product SKUs, product names, categories, fitment matches (Make/Model/Year).
    - Fuzzy matching and synonyms (e.g., "tail light" → "taillight").
    - Prioritize results by fitment relevance, popularity, and stock status.
    - Keyboard-first: focus with "/" shortcut, arrow navigation, Enter to open, Esc to close.
    - Show result types with clear badges: Product, Category, Guide, Brand.
    - Deep links: clicking a product opens PDP; on Phase 1 it opens PDP with WhatsApp CTA or directly prefill WhatsApp if desired.
- UX details:
    - Show vehicle-aware suggestions when user has selected a saved or session vehicle (e.g., "Brake Pads — Fits: Honda Civic 2016–2018").
    - Recent searches, popular queries, and trending parts in suggestions.
    - Highlight matched text in results and show reason for ranking (fitment match, popular).
    - Mobile: full-screen search overlay with large tappable results and bottom sheet fitment filters.

## Accessibility & performance for search
- ARIA roles for searchbox and listbox; announce number of results to screen readers.
- Debounce network calls (150–250ms) and show skeleton results.
- Progressive enhancement: search works client-side on static dataset; later swap to server search service.

## Implementation notes (Phase 1 specifics)
- Data model (static JSON) should include id, sku, title, variants, price, images, tags, fitment array, description.
- Render data-* attributes with SKU and variant IDs so analytics and future migration can read them.
- WhatsApp link template example:
    - https://api.whatsapp.com/send?phone=15551234567&text=Hi%2C%20I%27d%20like%20to%20order%3A%20{URL_ENCODED_PRODUCT_LINE}
- Prefill components: product title, SKU, variant label, price, product URL, suggested quantity, vehicle fields.
- Consider a quick "Order via WhatsApp" modal letting user confirm/adjust quantity, add vehicle/notes before opening WhatsApp.

## Developer checklist (MVP)
- [ ] Build static product JSON and components (product card, PDP shell).
- [ ] Implement WhatsApp CTA with URL-encoded message template.
- [ ] Add global search component with client-side autocomplete on the static dataset.
- [ ] Mobile sticky WhatsApp FAB and sticky add-to-order bar.
- [ ] Analytics events for search_impression, search_select, whatsapp_order_initiated.
- [ ] Accessibility: keyboard shortcuts, ARIA, announcements.
- [ ] Document data attributes and mapping for future migration to API/cart.

Notes: keep all WhatsApp integration opt-in (sales phone number privacy) and surface a clear expectation that orders originate via WhatsApp. Prepare data attributes and events now to make Phase 2 migration straightforward.