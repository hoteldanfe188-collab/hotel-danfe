import Link from "next/link";
import { Facilities } from "@/components/Facilities";
import { Gallery } from "@/components/Gallery";
import { Map } from "@/components/Map";
import { PageHero } from "@/components/PageHero";
import { RichText } from "@/components/RichText";
import { getSettings, pairs, photosOf } from "@/lib/hotel";
import { breadcrumbs, JsonLd, pageMeta } from "@/lib/seo";
export const generateMetadata = () => pageMeta("/about");
export default async function About() {
  const [s, photos] = await Promise.all([getSettings(), photosOf("page:about")]);
  return (
    <>
      <JsonLd data={breadcrumbs([["Home", "/"], ["About", "/about"]])} />
      <PageHero page="about" title="About | the hotel" text={s.hero_text} />
      <section className="band">
        <div className="split">
          <div>{s.about_story && <RichText text={s.about_story} />}{photos.length > 0 && <Gallery photos={photos} filters={false} />}</div>
          {s.about_team && <div className="panel"><h2>The <em>team</em></h2><dl className="facts">{pairs(s.about_team).map((p, i) => <div key={i}><dt>{p.text}</dt><dd>{p.title}</dd></div>)}</dl></div>}
        </div>
      </section>
      {s.amenities && <section className="band white"><div className="aside"><h2>Facilities <em>for guests</em></h2><Facilities text={s.amenities} /></div></section>}
      <section className="band mist"><div className="split"><div><h2>Where <em>we are</em></h2><p className="lines">{s.address}</p><p><Link className="button" href="/contact">Contact the hotel</Link></p></div>{s.map_query && <Map place={s.map_query} />}</div></section>
    </>
  );
}
