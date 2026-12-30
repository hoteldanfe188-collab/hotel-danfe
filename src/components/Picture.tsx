import type { Photo } from "@/lib/hotel";
import { photoSet, photoSrc } from "@/lib/photo";

/** Phones get a small copy, and the size is known up front so the page does not jump. */
export function Picture({ photo, sizes = "(max-width: 700px) 100vw, 640px", first, className, decorative }: { photo: Photo; sizes?: string; first?: boolean; className?: string; decorative?: boolean }) {
  return (
    <img className={className} src={photoSrc(photo)} srcSet={photoSet(photo)} sizes={sizes} width={photo.width} height={photo.height}
      alt={decorative ? "" : photo.alt} loading={first ? "eager" : "lazy"} fetchPriority={first ? "high" : undefined} decoding="async" />
  );
}
/** Holds the place of a photo that has not been added yet. */
export function Cover({ photo, first, className = "", sizes }: { photo?: Photo; first?: boolean; className?: string; sizes?: string }) {
  return photo ? <Picture photo={photo} first={first} sizes={sizes} className={`cover ${className}`} /> : <span className={`cover empty ${className}`} aria-hidden="true">Hotel <em>Danfe</em></span>;
}
