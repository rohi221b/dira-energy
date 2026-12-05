# Create multi-page architecture and navigation

Status: ready-for-agent

## Goal

Replace the current single-page-only structure with a clear, reusable multi-page website shell and working primary/footer navigation.

## Scope

- Add routes/pages for Home, About Us, Urban Waste Processing, Our Business, Projects, Investors & Technical Partners, Careers, News & Insights, and Contact.
- Make the header, footer, page titles, navigation states, and shared styles consistent across pages.
- Preserve clean static-site deployment through Vercel.

## Acceptance criteria

- Every primary-navigation and footer destination resolves to the intended page.
- No navigation link points to an obsolete one-page anchor where a dedicated page exists.
- Browser title and page description are specific to each page.
- The existing home page remains available at the root URL.

## Dependencies

None.
