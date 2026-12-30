import type { Photo } from "./hotel";
// Uploaded photos live in the database. The first version's stock photos stay on Unsplash until they are replaced.
export const isStock = (url: string) => url.startsWith("https://images.unsplash.com/");
/** Unsplash cuts and shrinks a picture to the size in its address, so phones download a small file. */
export const sized = (url: string, w: number, width: number, height: number) => (isStock(url) ? `${url}?auto=format&fit=crop&q=75&w=${w}&h=${Math.round((w * height) / width)}` : url);
export const photoSrc = (p: Photo) => (p.url ? sized(p.url, p.width, p.width, p.height) : `/photos/${p.id}`);
export function photoSet(p: Photo) {
  if (p.url) return isStock(p.url) ? [480, 800, 1200, p.width].filter((w, i, all) => w <= p.width && all.indexOf(w) === i).map((w) => `${sized(p.url, w, p.width, p.height)} ${w}w`).join(", ") : undefined;
  const small = Math.round(p.width * Math.min(1, 640 / Math.max(p.width, p.height)));
  return `/photos/${p.id}?size=small ${small}w, /photos/${p.id} ${p.width}w`;
}
