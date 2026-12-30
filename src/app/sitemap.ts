import type { MetadataRoute } from "next";
import { sitePages } from "@/lib/fields";
import { getPackages, getPlaces, getPosts, getRooms } from "@/lib/hotel";
import { siteUrl } from "@/lib/seo";
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [rooms, packages, places, posts] = await Promise.all([getRooms(), getPackages(), getPlaces(), getPosts()]);
  const items = ([["/rooms", rooms], ["/packages", packages], ["/explore", places], ["/blog", posts]] as const).flatMap(([base, list]) =>
    list.map((i) => ({ url: `${siteUrl()}${base}/${i.slug}`, lastModified: i.updated_at, images: i.photos.map((p) => `${siteUrl()}/photos/${p.id}`) })));
  return [...Object.keys(sitePages).map((p) => ({ url: siteUrl() + (p === "/" ? "" : p) })), ...items];
}
