# Content sources

## Events

The homepage shows the next event under “What’s going on right now”, and changes by itself when that event ends. With nothing coming up, it links to the Luma calendar. Luma is the source of event titles, dates, end times, registration links, and cancellations. The public calendar subscription is configured in `app/config.ts`. No API key or paid Luma API is required.

The server parses ICS with ical.js and caches **validated** results in the Next.js Data Cache for 12 hours (the feed's advertised interval). Failed background refreshes preserve the previous cache value. A cold-cache failure uses the verified events in `lib/events.ts`; these expire like normal events. A successful empty feed is authoritative and never replaced with seed data. The fallback is a snapshot and cannot know about subsequent cancellations while Luma is unreachable.

The homepage uses five-minute, request-driven revalidation to age out events independently of feed refresh. The first visit after the interval may receive the previous page while regeneration runs; subsequent requests receive the refreshed page. This is not a background scheduler and an already-open browser tab does not update itself.

Luma's current feed exports UTC dates without city labels or original timezone names. `eventLocations` in `lib/events.ts` annotates stable feed UIDs with the city and IANA timezone. Add an annotation for a new event; unannotated events still appear, without a city. Sanity can also manage these annotations, without duplicating Luma's date fields. Never infer a venue from coordinates: Luma may deliberately obscure it.

Timed events remain listed until DTEND; without DTEND they remain through the local calendar day. All-day events show "Time to be announced" and respect exclusive DTEND semantics. TENTATIVE events are displayed (Luma currently marks all entries this way); CANCELLED entries are excluded. Recurring and floating-time feed formats require explicit support and currently fail validation to retain cached data rather than display misleading times.

## Verification

Run `npm test`, `npm run lint`, `npx tsc --noEmit`, and `npm run build`. Verify the homepage at desktop/mobile widths and that the event links to the corresponding registration page. Date behavior is tested with fixed clocks, independent of the real date.

## Writing

Substack remains the publisher. The site reads `https://pivotech.substack.com/feed` on the server, normalizes titles/HTTPS article URLs/publication dates, deduplicates canonical URLs and shows the latest three non-future entries. This includes article/podcast posts exposed by the publication's RSS, not Substack Notes, private feeds or scraped paywalled bodies.

Validated entries use Next's persistent cache with hourly request-driven refresh. A failed refresh retains the last good result. With no successful cache, the page shows a publication link rather than the old hardcoded essays. A valid empty feed shows the same neutral fallback. The five-minute page cache can add another refresh interval before updated feed data is visible; this is not an exact hourly background schedule.

The homepage shows only the newest essay.

## Website forms

The bottom of the homepage has three forms, one open at a time (`components/site/WaysIn.tsx`): Join us, Give a talk and Share a field note. Work with us has its own form, and `/submit` shows the same Give a talk form. Links open the right one: `#join`, `#give-a-talk`, `#field-note`, and `#field-note-relationships`, `#field-note-money` or `#field-note-home` to choose a theme as well.

Answers are saved by `app/(site)/actions.ts` as plain text in the member spreadsheet, in tabs of their own: “Website: join us”, “Website: give a talk”, “Website: field notes” and “Website: work with us”. Each tab is created by its first answer. The People and raw export tabs are never touched, so moving someone into the member directory stays a deliberate step.

They use the same Google settings as the member directory (`GOOGLE_SHEETS_*`), and the service account needs Editor access. Without them, people see a message that keeps their answers and points to Luma. Vercel previews never save anything. Nobody is notified automatically; Google Sheets’ own notification rules can do that. Answers are never logged. A hidden field catches simple bots; there is no rate limit.

Talk offers used to go to a Google form. The website saves them under the same questions, and the member directory lists both: the website’s first, then the earlier Google ones. The Google form itself is unchanged, so links already shared still work.
