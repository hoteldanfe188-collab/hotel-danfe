import Link from "next/link";
import { Gallery } from "@/components/Gallery";
import { PageHero } from "@/components/PageHero";
import { getPhotos } from "@/lib/hotel";
import { pageMeta } from "@/lib/seo";
export const generateMetadata = () => pageMeta("/gallery");
export default async function GalleryPage() {
  const photos = (await getPhotos()).filter((p) => p.in_gallery);
  return (
    <>
      <PageHero page="gallery" title="The | gallery" />
      <section className="band">
      {photos.length === 0 ? <p>Photos of the hotel are on their way. Until then, <Link href="/contact">ask the hotel</Link> anything you would like to know.</p> : <Gallery photos={photos} />}
      </section>
    </>
  );
}
