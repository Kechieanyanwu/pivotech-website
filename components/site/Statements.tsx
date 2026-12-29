"use client";

import { useState } from "react";
import type { NewHomepage } from "@/lib/sanity/new-site";
import Picture from "./Picture";
import SiteLink from "./SiteLink";

/** The opening lines of the homepage. One is always open. */
export default function Statements({
  items,
}: {
  items: NewHomepage["doorways"];
}) {
  const [open, setOpen] = useState(0);
  return items.map((item, index) => {
    const isOpen = index === open;
    return (
      <div
        key={item.title}
        className="statement"
        data-open={isOpen}
        data-photo={Boolean(item.photo)}
      >
        <div className="statement-words">
          <h2>
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={`statement-${index}`}
              onClick={() => setOpen(index)}
            >
              {item.title}
            </button>
          </h2>
          <div className="statement-under" id={`statement-${index}`}>
            {item.body && <p>{item.body}</p>}
            <SiteLink href={item.link.href}>{item.link.label}</SiteLink>
          </div>
        </div>
        <Picture
          photo={item.photo}
          className="statement-photo"
          sizes="(max-width: 760px) 100vw, 50vw"
          eager={index === 0}
        />
      </div>
    );
  });
}
