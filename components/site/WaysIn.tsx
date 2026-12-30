"use client";

import { useEffect, useRef } from "react";
import { FIELD_NOTE_THEMES } from "@/lib/website-forms";
import { FieldNoteForm, JoinForm, TalkForm } from "./Forms";

const ways = [
  {
    id: "join-us",
    title: "Join us",
    body: "Meet people, come along and build with us.",
    Form: JoinForm,
  },
  {
    id: "give-a-talk",
    title: "Give a talk",
    body: "Show the room something you’re building, learning or curious about.",
    Form: TalkForm,
  },
  {
    id: "field-note",
    title: "Share a field note",
    body: "Researching or building around one of our themes? Tell us what you’re finding.",
    Form: FieldNoteForm,
  },
];

/**
 * Three ways to take part, one open at a time. Links open the right one:
 * #join, #give-a-talk, #field-note, and #field-note-money to choose a theme too.
 * They are plain <details>, so they also open without JavaScript.
 */
export default function WaysIn() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const open = (hash: string) => {
      const id = hash === "#join" ? "join-us" : hash.slice(1);
      const way = ways.find((item) => id === item.id || id.startsWith(`${item.id}-`));
      const panel = way && root.current?.querySelector<HTMLDetailsElement>(`#${way.id}`);
      if (!panel) return false;
      panel.open = true;
      const theme = id.slice(way.id.length + 1);
      if (Object.hasOwn(FIELD_NOTE_THEMES, theme))
        panel.querySelector<HTMLInputElement>(`input[value="${theme}"]`)?.click();
      return true;
    };
    const arrive = () => {
      if (open(location.hash))
        document.getElementById(location.hash.slice(1))?.scrollIntoView();
    };
    // Clicking a link to the section you are already in does not change the
    // address, so clicks are followed too. The browser then does the scrolling.
    const follow = (event: MouseEvent) => {
      const link = (event.target as Element).closest?.("a[href*='#']");
      if (link instanceof HTMLAnchorElement && link.pathname === location.pathname)
        open(link.hash);
    };
    arrive();
    window.addEventListener("hashchange", arrive);
    document.addEventListener("click", follow);
    return () => {
      window.removeEventListener("hashchange", arrive);
      document.removeEventListener("click", follow);
    };
  }, []);

  return (
    <div className="ways" ref={root}>
      {ways.map(({ id, title, body, Form }) => (
        <details key={id} id={id} name="ways-in" className="way">
          <summary>
            {id === "field-note" &&
              Object.keys(FIELD_NOTE_THEMES).map((theme) => (
                <span key={theme} id={`${id}-${theme}`} />
              ))}
            <h3 className="title-large">{title}</h3>
            <svg aria-hidden="true" viewBox="0 0 24 24">
              <path d="M12 3v18M3 12h18" />
            </svg>
            <p>{body}</p>
          </summary>
          <Form />
        </details>
      ))}
    </div>
  );
}
