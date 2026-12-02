# Core team page launch notes

`/core-team` ("Build with us") is an **unlisted** recruitment page for the three voluntary core team opportunities:

- Innovation & Venture Building (`#venture`)
- Media & Creative Direction (`#media`)
- Community & Experiences (`#community`)

## How it is kept unlisted

- It sets `robots: { index: false, follow: false }` in its page metadata.
- It is not in `app/sitemap.ts` and not linked from the nav or the footer.
- `app/robots.ts` is deliberately left unchanged. A `Disallow` rule would advertise the URL.
- Unlisted is not private. Anyone with the link can open it.

## Sharing links

| Link | What it does |
|---|---|
| `/core-team` | The whole page |
| `/core-team#media` | Jumps to one role section |
| `/core-team?interest=media#interest` | Opens the form with that area pre-ticked. Multiple areas can be comma-separated, e.g. `?interest=venture,community`. |

## Editing copy and photos

- All copy lives in `content/core-team.ts`.
- To add photos:
  1. Put approved images in `public/core-team/`.
  2. List up to three in `coreTeam.images` as `{ src, alt }`.
- With no images, the hero shows a typographic fallback.
- Use photos of people laughing, connecting, thinking and making. Get consent from anyone identifiable.

## Expression-of-interest submissions

The form posts to `/api/team-interest`. That route appends to a **separate, access-restricted** spreadsheet, not the member directory sheet.

To enable it:

1. Create the spreadsheet.
2. Share it with the existing Google Sheets service account as Editor.
3. Set `GOOGLE_TEAM_INTERESTS_SPREADSHEET_ID`. Optionally set `GOOGLE_TEAM_INTERESTS_SHEET_NAME`, which defaults to `Expressions of Interest`.

The route creates the tab and these header columns on the first submission:

`Submitted At, Name, Email, Profile Link, Areas of Interest, About, Curious About, Would Love To Explore / Create, Previously Built`

If you created the tab with the earlier `/join` headers (Location, Availability, …), delete or rename that tab first. Existing headers are not overwritten.

Until the spreadsheet ID is set, the API returns a friendly 503 and points people to LinkedIn. It never claims a response was received.

The route also has these protections:

- server-side zod validation
- a same-origin check
- a size limit
- a honeypot field
- a best-effort in-memory rate limit

## Before sharing widely

- Review the voluntary/unpaid wording against UK employment and minimum-wage guidance.
- Confirm the data-use wording, and link a privacy notice if one exists.
- Make one real test submission and check it lands in the restricted sheet.
- The hardware example is labelled as illustrative. Keep it that way until such a programme exists.
