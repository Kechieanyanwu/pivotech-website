# Sanity setup and handover

The project and production dataset are configured, the seven starting documents are imported, and Studio is hosted at https://pivotech.sanity.studio. Local editing/preview works. An isolated hidden-record check verified that drafts remain private and published content is publicly readable; the test records were removed. The website is deployed on Vercel at https://pivotech.io with the production Sanity settings. Live checks verified public rendering, authenticated preview without fallback, valid webhook acceptance, invalid signature rejection, and successful Sanity publish/delete delivery (HTTP 200). Hosted iframe preview exit also expires the partitioned session cookies. Until public project/dataset configuration exists, the website uses the approved local copy and event annotations without contacting Sanity.

`npm run studio:deploy` targets the registered Studio application and sets its preview URL to https://pivotech.io. Local Studio still uses `SANITY_STUDIO_PREVIEW_URL` from `.env` or `.env.local`, normally http://localhost:3000. Keep private tokens out of all `SANITY_STUDIO_*` variables.

## Sources of truth

- Luma: event titles, dates, end times, cancellation and registration links.
- Sanity: homepage/ ecosystem copy, community projects, stats, public site links, and city/timezone annotations keyed by Luma feed UID.
- Substack: articles, exposed through RSS.
- The member spreadsheet: every website form, including talk offers. Never store responses, private contacts or confidential project information in the public Sanity dataset.

## Owner setup

1. Create a Pivotech-owned project at https://www.sanity.io/manage and a public dataset named `production`. Record the owner and recovery/admin arrangements. Free is suitable for a pilot with Administrator/Viewer roles; reassess the plan if separate Editor permissions are required. Do not depend on temporary trial features.
2. Copy `.env.example` to `.env.local`. Set the project ID and dataset for both `NEXT_PUBLIC_SANITY_*` and `SANITY_STUDIO_*`. Those values are public identifiers, not secrets. Leave them unset to keep the local fallback.
3. Create a **Viewer** API token for previews and store it as `SANITY_API_READ_TOKEN` in local/hosting environment settings. Never give it a `NEXT_PUBLIC_` or `SANITY_STUDIO_` prefix. Do not paste tokens into tickets or commit them.
4. Set `SANITY_STUDIO_PREVIEW_URL` to the frontend origin (`http://localhost:3000` for the documented preview, then the approved deployed origin). Add the frontend and Studio origins under Sanity API CORS settings, allowing credentials only for those exact trusted origins. Do not use a wildcard.
5. Start the site with `npm run dev` and the editor with `npm run studio:dev`. The singleton Homepage entry edits document `homepage`. Seed the approved copy and event annotations using the file below before editing; do not overwrite existing edited documents.
6. After sign-in and selecting the intended project, import `sanity/seed.ndjson` with `npx sanity dataset import sanity/seed.ndjson production --missing`. The stable IDs make repeated imports skip existing documents. Review the project/dataset before running a mutation. Keep production and test datasets distinct.
7. Deploy the Studio using `npm run studio:deploy` only after verifying ownership, access and the target hostname. This is a separate hosting step from the website. Configure the website environment on the chosen host and redeploy once to activate the adapter.

## Publishing and previews

Studio's Presentation tool enables draft mode through `/api/draft-mode/enable`, using next-sanity's validated preview handshake. Anonymous requests always query `perspective: published`; drafts use a server-only token, `perspective: drafts`, and no cache. The root layout mounts Sanity’s `VisualEditing` connection only in authenticated Draft Mode so Presentation can communicate with the website. Draft preview currently requires refreshing the preview after edits; click-to-edit overlays/live subscriptions are intentionally not implemented. The preview banner has an Exit preview action. Verify exiting preview works in the hosted Studio's iframe as well as a top-level tab before activation.

Create a webhook targeting `https://YOUR-WEBSITE/api/sanity/revalidate`, method POST, for create/update/delete of published content. Filter:

```groq
_type in ["homepage", "eventAnnotation", "siteSettings", "communityProject", "newHomepage", "workWithUs", "aboutPage", "talk"] && !(_id in path("drafts.**"))
```

Projection: `{_type}`. Keep draft events disabled. Generate a random signing secret and put the same value in the webhook secret setting and the website's server-only `SANITY_REVALIDATE_SECRET`. The handler rejects unsigned/invalid requests and unknown document types, then expires only the site-content cache. It does not accept a caller-selected URL/tag. The server queries Sanity directly (`useCdn: false`) to avoid CDN lag. Published content is also revalidated hourly as a backup; updates are request-driven, not a scheduled process.

## Before marking the CMS ticket complete

- Create the project, configure ownership/editor access, import the seed and verify a clean Studio build.
- Preview an unpublished wording change, confirm an anonymous browser cannot see it, then publish and verify the public page updates without redeployment.
- Verify unpublish/delete restores intended fallback behavior and city labels change without changing Luma's dates.
- Verify valid webhooks work; unsigned and wrong-secret requests are rejected without invalidating content.
- Verify invalid CMS values fail validation and cannot overwrite the cache with broken content; test provider outages and cold-cache fallback.
- Coordinate an editor handover and record who owns content review. Live authentication, successful webhooks and publishing cannot be verified until the real project exists.

## Backup and rollback

Before migration, export the dataset through Sanity's dataset export command and store it in a private owner-controlled location. Keep exports out of this repository. For a quick frontend rollback, unset the two `NEXT_PUBLIC_SANITY_*` settings and redeploy to restore local content. Retain the dataset and export; do not delete the project or reset edited content to roll back the frontend. Failed background refreshes retain the previous cached response; cold-cache failures use local content, which may be older than CMS edits.

Sources: https://www.sanity.io/docs/nextjs/visual-editing-with-next-js-app-router and https://www.sanity.io/docs/nextjs/validating-sanity-webhooks-nextjs.

## Dependency verification

The foundation updates Next.js/eslint-config-next to 16.3.6 and React/React DOM to 19.2.8. The previously reported Next.js critical advisory is resolved. At preparation time, npm audit still reports 14 transitive findings (3 high, 11 moderate) in Sanity CLI/build dependencies (adm-zip, js-yaml, smol-toml, uuid and their dependants). Compatible fixes were applied; npm's remaining suggested fix downgrades Sanity across a major version and was not forced. Review upstream fixes before deploying the editor; these findings are not a claim that the public website exposes the affected CLI operations.


## Homepage content migration

The seed file includes the current homepage copy, four ecosystem descriptions, the three public stealth project descriptions, the 47/3/6 community stats and existing public links. Import with `--missing` so existing edited records are preserved. If the foundation's homepage document already exists, missing new fields fall back to the current ecosystem copy/heading; edit them through Studio to make those fields explicit. Do not use `--replace` on live edited content.

A successful query returning zero visible projects hides the projects section. An empty stats array removes the stats while keeping upcoming event information. Missing singleton documents use local defaults; a provider outage uses the complete local snapshot if there is no successful cache. Configure and seed a test dataset before switching the production website to a fresh dataset.

Project documents have a public name/description, development or launched status, display order, visibility, optional HTTPS link and optional image with required alt text. Stealth presentation suppresses name/link/image in the rendered data, but the dataset is public: never store confidential names, descriptions or assets there. The image optimizer allows only the configured project's dataset on Sanity's image CDN.

The site settings links control navigation/footer/calendar fallback destinations. They intentionally do not change the server's trusted Luma/RSS fetch URLs. Changing publishers/providers requires a reviewed configuration change.

Before publication, the content owner should verify community counts and the wording “Products launched from the community” against the cards currently marked “In development.” The migration preserves these claims rather than inventing replacements. Review stats and project status after each event, and check external links monthly. Live image upload, hide/reorder/publish workflows, and editor acceptance remain pending the real project.

## Local preview troubleshooting

Keep both servers running: `npm run dev` serves the website at http://localhost:3000 and `npm run studio:dev` serves Studio at http://localhost:3333. Presentation embeds the website, so stopping the website server breaks the preview even while Studio still loads. Set `SANITY_STUDIO_PREVIEW_URL=http://localhost:3000`, restart Studio after changing it, and reopen Presentation. If Presentation retains the old port in its URL/address field, reset it to http://localhost:3000.

## Redesigned site content

`sanity/schemaTypes/new-site.ts` adds the content for the homepage, Work with us and About pages: `newHomepage`, `workWithUs` and `aboutPage` (one document each) and `talk` (one per talk). The site reads them through `lib/sanity/new-site-content.ts`. Until a page is published, or if it is unfinished, visitors see the approved words in `content/new-site.ts`. Photos and talks only ever come from Sanity: a missing photo leaves no gap, and the talks section stays hidden until one talk is published. The older `homepage` and `communityProject` types, and the figures in `siteSettings`, are no longer shown.

Event dates, titles and registration links still come from Luma, and the latest essay from Substack. Form responses never belong in this dataset.

After deploying the Studio, the approved copy can be imported from its private file with `npx sanity dataset import <file> production --missing`. Keep that file out of this repository, which is public. Every document in it is a draft, so nothing becomes public until someone adds its photos in Studio and publishes it. Before publishing a talk, check the speaker is happy with their photo and description. Add the three new types to the webhook filter above.
