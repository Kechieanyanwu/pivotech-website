"use client";

import { useState } from "react";
import type { NewHomepage } from "@/lib/sanity/new-site";
import Picture from "./Picture";
import SiteLink from "./SiteLink";

/** The opening lines of the homepage. All start closed, and one opens at a time. */
export default function Statements({
  items,
}: {
  items: NewHomepage["doorways"];
}) {
  const [open, setOpen] = useState(-1);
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
              onClick={() => setOpen(isOpen ? -1 : index)}
            >
              <span>{item.title}</span>
              <svg aria-hidden="true" viewBox="0 0 24 24">
                <path d="M12 3v18M3 12h18" />
              </svg>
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
