"use client";

import { useState } from "react";
import type { NewHomepage } from "@/lib/sanity/new-site";
import Picture from "./Picture";
import SiteLink from "./SiteLink";

/** Photos are black and white until their theme opens. */
export default function Themes({ items }: { items: NewHomepage["themes"] }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="themes">
      {items.map((item, index) => {
        const isOpen = index === open;
        return (
          <article key={item.title} className="theme" data-open={isOpen}>
            <Picture
              photo={item.photo}
              className="theme-photo"
              sizes="(max-width: 860px) 100vw, 45vw"
            />
            <div className="theme-words">
              <h3>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`theme-${index}`}
                  onClick={() => setOpen(isOpen ? -1 : index)}
                >
                  <span>{item.title}</span>
                  <svg aria-hidden="true" viewBox="0 0 24 24">
                    <path d="M12 3v18M3 12h18" />
                  </svg>
                </button>
              </h3>
              <p className="lead">{item.question}</p>
              <div className="theme-more" id={`theme-${index}`}>
                <div>
                  <p>{item.body}</p>
                  <SiteLink href={item.link.href}>{item.link.label}</SiteLink>
                </div>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
