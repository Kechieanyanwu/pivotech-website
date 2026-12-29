import Image from "next/image";
import type { Photo } from "@/lib/sanity/new-site";

/** A photo that fills its frame. Nothing is drawn until there is a photo. */
export default function Picture({
  photo,
  className,
  sizes,
  eager = false,
}: {
  photo?: Photo;
  className: string;
  sizes: string;
  eager?: boolean;
}) {
  if (!photo) return null;
  return (
    <div className={`picture ${className}`}>
      <Image
        src={photo.url}
        alt={photo.alt}
        fill
        sizes={sizes}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : undefined}
        style={{ objectPosition: photo.position }}
      />
    </div>
  );
}
