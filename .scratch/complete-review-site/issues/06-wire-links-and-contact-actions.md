# Wire page links and contact actions

Status: resolved

## Comments

Audited and wired all former one-page anchors to their dedicated routes. Phone and email actions remain direct `tel:` and `mailto:` links.

## Goal

Make all navigation, project/partner calls to action, phone, and email interactions work in the review site.

## Scope

- Audit and fix all internal links.
- Add `mailto:` links for approved email addresses and `tel:` links for the approved phone number.
- Remove the old contact form JavaScript and any dead/placeholder actions.

## Acceptance criteria

- No visible call to action leads to a missing page, unrelated section, or non-functional form.
- Phone links open a dial action and email links open a mail action.
- Automated link checking reports no broken internal links.

## Dependencies

- 02-add-approved-company-business-and-urban-content
- 03-build-projects-portfolio
- 04-build-investors-and-technical-partners-page
- 05-build-careers-insights-and-contact-pages
