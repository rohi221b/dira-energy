# Refresh visual assets and mobile experience

Status: resolved

## Comments

Removed the mobile-only rule that hid FOM/Bio-Fertilizer. The supplied source consists of page-design references, not standalone high-resolution image assets, so current approved site imagery is retained pending owner-provided assets.

## Goal

Align the review site with the supplied visual designs and make every page usable on mobile.

## Scope

- Replace current low-resolution generic imagery where higher-quality supplied/approved assets are available.
- Apply consistent typography, spacing, cards, and visual hierarchy based on the supplied designs.
- Test navigation, grids, cards, and all content at phone, tablet, and desktop widths.
- Ensure FOM/Bio-Fertilizer and every approved service remains visible on mobile.

## Acceptance criteria

- No approved content is hidden only because of viewport width.
- Images are appropriately sized and do not appear visibly pixelated in their rendered contexts.
- Mobile navigation and all page layouts work without horizontal scrolling.
- Desktop and mobile visual checks pass for every route.

## Dependencies

- 02-add-approved-company-business-and-urban-content
- 03-build-projects-portfolio
- 04-build-investors-and-technical-partners-page
- 05-build-careers-insights-and-contact-pages
