/** Only editors see this, while previewing drafts from Sanity. */
export default function PreviewNotice({
  preview,
  available,
  unfinished,
}: {
  preview: boolean;
  available: boolean;
  unfinished: string[];
}) {
  if (!preview) return null;
  return (
    <aside className="preview-notice gutter">
      {!available
        ? "Your drafts could not be loaded, so this shows the approved words."
        : unfinished.length
          ? `Draft preview. Still unfinished, so not shown yet: ${unfinished.join(", ")}.`
          : "Draft preview. Refresh to see your latest edits."}{" "}
      {/* A plain link: this address clears a cookie, so it must not be prefetched. */}
      <a href="/api/draft-mode/disable">Exit preview</a>
    </aside>
  );
}
