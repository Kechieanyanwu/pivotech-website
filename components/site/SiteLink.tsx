import Link from "next/link";
import type { ReactNode } from "react";

/**
 * Opens other websites in a new tab, and everything on ours in place.
 * Links to a section are plain anchors: Next's Link does not scroll again when
 * the address already ends in that section, so a second click would do nothing.
 */
export default function SiteLink({
  href,
  className = "text-link",
  current = false,
  children,
}: {
  href: string;
  className?: string;
  /** Marks the link to the page you are already on. */
  current?: boolean;
  children: ReactNode;
}) {
  if (/^https:/.test(href)) {
    return (
      <a href={href} className={className} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    );
  }

  return href.includes("#") ? (
    <a href={href} className={className}>
      {children}
    </a>
  ) : (
    <Link href={href} className={className} aria-current={current ? "page" : undefined}>
      {children}
    </Link>
  );
}
