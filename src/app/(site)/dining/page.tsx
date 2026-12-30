import Link from "next/link";
import { Gallery } from "@/components/Gallery";
import { PageHero } from "@/components/PageHero";
import { RichText } from "@/components/RichText";
import { cells, getSettings, photosOf } from "@/lib/hotel";
import { breadcrumbs, JsonLd, pageMeta } from "@/lib/seo";
export const generateMetadata = () => pageMeta("/dining");
export default async function Dining() {
  const [s, dining, events] = await Promise.all([getSettings(), photosOf("page:dining"), photosOf("page:events")]);
  return (
    <>
      <JsonLd data={breadcrumbs([["Home", "/"], ["Dining and events", "/dining"]])} />
      <PageHero page="dining" title="Dining | and events" />
      {(s.dining || s.menu) && <section className="band"><div className="split"><div><h2>The <em>restaurant</em></h2><RichText text={s.dining} /></div>
        {s.menu && <dl className="dishes">{cells(s.menu).map(([dish, what, price]) => <div key={dish}><dt>{dish}{price && <span>{price}</span>}</dt><dd>{what}</dd></div>)}</dl>}</div>
        {dining.length > 0 && <Gallery photos={dining} filters={false} />}</section>}
      {s.events && <section className="band mist"><div className="aside"><h2>Halls <em>and events</em></h2><div><RichText text={s.events} /><p><Link className="button" href="/contact">Ask about an event</Link></p>{events.length > 0 && <Gallery photos={events} filters={false} />}</div></div></section>}
      {!s.dining && !s.menu && !s.events && <section className="band"><p>This page will be filled in soon.</p></section>}
    </>
  );
}
