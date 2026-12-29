---
name: pivotech-brand-ui
description: Apply Pivotech's existing brand and product design patterns to website work.
---

# Pivotech brand and UI

Use this skill when creating or editing member-facing or admin website UI.

## Public site

- The public site (`app/(site)`) uses the 2027 design. Colours, type sizes and spacing are in `app/(site)/tokens.css`; plain classes are in `app/(site)/site.css`; reusable parts are in `components/site`. Reuse them before adding anything.
- Headlines are Roboto Serif at its narrow width, reading text is EB Garamond, labels and buttons are Hanken Grotesk. Use sentence case, square corners, thin rules, and one clear next step per section.
- Photos come from Sanity only, never this public repository. Every section must look right without one.

## Member area language

- Use the existing palette and typography defined in `app/globals.css`: the member admin uses warm beige `#f4eee1`, deep navy `#16203a`, blue `#2d4bd4`, light blue `#7fa0e8`, and restrained gold `#e2ae63`.
- Use the Newsreader display face and Hanken Grotesk body face. Keep display copy editorial and concise.
- Prefer quiet borders, generous whitespace, clear labels, and useful empty/loading/error states over dense dashboard chrome.
- The member area is an internal tool: make privacy status and the sign-out action visible without presenting it as public marketing content.

## Accessibility and responsive behavior

- Use semantic headings, labels, buttons, table/list structure, keyboard-focusable controls, and visible status feedback.
- Include accessible names for filters, toggles, diagrams, and icon controls.
- Make the directory, profile, and intersection view usable on narrow screens; no essential data should require hover.
- Keep color contrast readable and do not use color as the only signal for status.

## Implementation

- Reuse the current Next.js App Router conventions and existing site styles.
- Avoid new dependencies for small admin interactions.
- Do not alter the public site's branding or layout as a side effect of admin work.
