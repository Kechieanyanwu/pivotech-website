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
  return (
    <header className="site-header gutter">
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
      <nav aria-label="Main">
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
      <SiteLink href="/#join" className="button">
        Join us
      </SiteLink>
    </header>
  );
}
