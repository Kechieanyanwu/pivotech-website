# Join page launch notes

`/join` is implemented for local review. Keep it unpublished until the form destination and the voluntary arrangement have been reviewed.

## Expression-of-interest submissions

The existing Google Form is for talk proposals, so the join page uses a separate Google Sheets destination rather than reusing it. Before enabling submissions:

1. Create a new, access-restricted Google spreadsheet for core team expressions of interest. Do not use the member directory spreadsheet.
2. Share the spreadsheet with the existing Google Sheets service account as Editor.
3. Set `GOOGLE_TEAM_INTERESTS_SPREADSHEET_ID` in local development and the production host. Optionally set `GOOGLE_TEAM_INTERESTS_SHEET_NAME`; the default is `Expressions of Interest`.
4. Confirm who can access submissions, how long they will be kept, and how requests to remove a response will be handled. The route creates the tab and column headers on first successful submission.
5. Make a real submission in a controlled environment and verify it reaches the restricted sheet before launch.

Until the dedicated spreadsheet ID is configured, the API returns an explicit unavailable error and the form directs people to Pivotech's LinkedIn page. It does not claim to have received a response.

The form asks for name, email, an optional profile link and location, area of interest, three short written responses and optional availability. It sends those answers only to the dedicated sheet, not Sanity or the browser. The route validates fields server-side, checks request origin, has a honeypot and applies a best-effort in-memory rate limit. Review spam controls against the production hosting setup before launch.

## Content and launch checks

- Review the wording for voluntary, unpaid participation with appropriate UK employment/minimum-wage advice before publication.
- Confirm the data-use wording with Pivotech's privacy information and add a link if the site has a privacy notice.
- The repository has no authentic salon, Lagos, Build Session or Demo Day photography. The page uses an original typographic illustration in the existing palette rather than stock imagery. Add approved Pivotech photos before launch if available.
- The current Build Session products are marked in development and private/stealth on the site. The join page refers to the Demo Day totals from the supplied brief without linking to unreleased products.
- Recheck all external activity links and the 2026 event details before publication.
