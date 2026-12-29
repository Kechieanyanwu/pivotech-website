import Link from "next/link";
import type { ReactNode } from "react";

/** Opens other websites in a new tab, and everything on ours in place. */
export default function SiteLink({
  href,
  className = "text-link",
  children,
}: {
  href: string;
  className?: string;
  children: ReactNode;
}) {
  return /^https:/.test(href) ? (
    <a href={href} className={className} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  ) : (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}
