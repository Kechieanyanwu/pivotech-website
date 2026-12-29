import Image from "next/image";
import Link from "next/link";

const links = [
  { label: "What’s on", href: "/#on" },
  { label: "Themes", href: "/#themes" },
  { label: "Get inspired", href: "/#inspired" },
  { label: "Work with us", href: "/work-with-us" },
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
          <Link
            key={href}
            href={href}
            aria-current={href === current ? "page" : undefined}
          >
            {label}
          </Link>
        ))}
      </nav>
      <Link href="/#join" className="button">
        Join us
      </Link>
    </header>
  );
}
