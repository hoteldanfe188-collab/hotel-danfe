import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { PlaceCards } from "@/components/Cards";
import { Gallery } from "@/components/Gallery";
import { PageHero } from "@/components/PageHero";
import { RichText } from "@/components/RichText";
import { getPlaces, movedTo, pairs } from "@/lib/hotel";
import { breadcrumbs, itemMeta, JsonLd, siteUrl } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = (await getPlaces()).find((r) => r.slug === slug);
  return item ? itemMeta("/explore", item) : { title: "Place not found" };
}
export default async function PlacePage({ params }: Props) {
  const { slug } = await params;
  const all = await getPlaces(), place = all.find((r) => r.slug === slug);
  if (!place) {
    const moved = await movedTo(`/explore/${slug}`);
    if (moved) permanentRedirect(moved);
    notFound();
  }
  const others = all.filter((p) => p.id !== place.id).slice(0, 3);
  return (
    <>
      <JsonLd data={{ "@graph": [breadcrumbs([["Home", "/"], ["Explore", "/explore"], [place.name, `/explore/${slug}`]]), {
        "@type": "TouristAttraction", name: place.name, description: place.summary, url: `${siteUrl()}/explore/${slug}`, image: place.photos[0] && `${siteUrl()}/photos/${place.photos[0].id}`,
      }] }} />
      <PageHero title={place.name} text={place.summary} photo={place.photos[0]} trail={["/explore", "Explore Doti"]} />
      <article className="band">
        <div className="split wide-left">
          <div><RichText text={place.description} /><Gallery photos={place.photos} filters={false} /></div>
          <div className="panel"><h2>Good <em>to know</em></h2>
            <dl className="facts">{pairs(place.facts).map((f) => <div key={f.title}><dt>{f.title}</dt><dd>{f.text}</dd></div>)}</dl>
            <p><Link className="button" href="/contact">Stay nearby</Link></p></div>
        </div>
      </article>
      {others.length > 0 && <section className="band mist"><h2>More <em>places</em></h2><PlaceCards places={others} /></section>}
    </>
  );
}
