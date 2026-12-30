"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import SiteLink from "./SiteLink";

const links = [
  { label: "What’s on", href: "/#on" },
  { label: "Themes", href: "/#themes" },
  { label: "Get inspired", href: "/#inspired" },
  { label: "Work with us", href: "/work-with-us" },
  { label: "Give a talk", href: "/submit" },
  { label: "About", href: "/about" },
];

export default function Header({ current }: { current?: string }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [open]);

  return (
    <header className="site-header gutter" data-open={open}>
      <Link href="/" className="site-logo">
        <Image
          src="/pivotech-logo.png"
          alt="Pivotech home"
          width={676}
          height={92}
          loading="eager"
          unoptimized
        />
      </Link>
      <SiteLink href="/#join" className="button">
        Join us
      </SiteLink>
      {/* On phones only. Wider screens always show the links. */}
      <button
        type="button"
        className="menu-button"
        aria-label="Menu"
        aria-expanded={open}
        aria-controls="site-menu"
        onClick={() => setOpen(!open)}
      >
        <svg aria-hidden="true" viewBox="0 0 24 24">
          <path d={open ? "M5 5l14 14M19 5L5 19" : "M3 8h18M3 16h18"} />
        </svg>
      </button>
      {/* Choosing a link closes the menu, also when it leads to this page. */}
      <nav id="site-menu" aria-label="Main" onClick={() => setOpen(false)}>
        {links.map(({ label, href }) => (
          <SiteLink
            key={href}
            href={href}
            className=""
            current={href === current}
          >
            {label}
          </SiteLink>
        ))}
      </nav>
    </header>
  );
}
