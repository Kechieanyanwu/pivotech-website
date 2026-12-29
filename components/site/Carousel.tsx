"use client";

import { useRef, type ReactNode } from "react";

export default function Carousel({
  heading,
  label,
  children,
}: {
  heading: ReactNode;
  label: string;
  children: ReactNode;
}) {
  const row = useRef<HTMLDivElement>(null);
  const move = (direction: 1 | -1) => {
    const element = row.current;
    const card = element?.firstElementChild;
    if (!element || !card) return;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    element.scrollBy({
      left: direction * (card.getBoundingClientRect().width + 20),
      behavior: calm ? "auto" : "smooth",
    });
  };
  return (
    <>
      <div className="carousel-top gutter">
        {heading}
        <div className="carousel-arrows">
          <button
            type="button"
            className="arrow-button"
            aria-label={`Previous ${label}`}
            onClick={() => move(-1)}
          >
            <svg aria-hidden="true" viewBox="0 0 24 24">
              <path d="M14.5 5l-7 7 7 7" />
            </svg>
          </button>
          <button
            type="button"
            className="arrow-button"
            aria-label={`More ${label}`}
            onClick={() => move(1)}
          >
            <svg aria-hidden="true" viewBox="0 0 24 24">
              <path d="M9.5 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
      <div
        ref={row}
        className="carousel-row"
        role="region"
        aria-label={label}
        tabIndex={0}
      >
        {children}
      </div>
    </>
  );
}
