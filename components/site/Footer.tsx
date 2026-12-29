import Image from "next/image";
import Link from "next/link";
import { getSiteContent } from "@/lib/sanity/content";
import SiteLink from "./SiteLink";

export default async function Footer() {
  const { settings } = await getSiteContent();
  return (
    <footer className="site-footer gutter">
      <Link href="/" className="site-logo">
        <Image
          src="/pivotech-logo-white.png"
          alt="Pivotech home"
          width={676}
          height={92}
          unoptimized
        />
      </Link>
      <nav aria-label="More from Pivotech">
        <SiteLink href="/submit" className="">Give a talk</SiteLink>
        <SiteLink href={settings.instagram} className="">Instagram</SiteLink>
        <SiteLink href={settings.linkedin} className="">LinkedIn</SiteLink>
        <SiteLink href={settings.substack} className="">Substack</SiteLink>
        <SiteLink href={settings.youtube} className="">YouTube</SiteLink>
      </nav>
    </footer>
  );
}
