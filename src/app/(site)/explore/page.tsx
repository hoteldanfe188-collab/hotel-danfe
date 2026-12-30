import Link from "next/link";
import { categoriesOf, Filters, PlaceCards } from "@/components/Cards";
import { Map } from "@/components/Map";
import { PageHero } from "@/components/PageHero";
import { cells, getPlaces, getSettings, pairs } from "@/lib/hotel";
import { breadcrumbs, JsonLd, pageMeta, siteUrl } from "@/lib/seo";
export const generateMetadata = () => pageMeta("/explore");
export default async function Explore({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const [all, s, { category }] = await Promise.all([getPlaces(), getSettings(), searchParams]);
  const options = categoriesOf(all), chosen = options.includes(category ?? "") ? category! : "";
  const [quote, quoteEnd] = s.explore_quote.split("|");
  return (
    <>
      <JsonLd data={{ "@graph": [breadcrumbs([["Home", "/"], ["Explore", "/explore"]]), { "@type": "ItemList", itemListElement: all.map((p, i) => ({ "@type": "ListItem", position: i + 1, name: p.name, url: `${siteUrl()}/explore/${p.slug}` })) }] }} />
      <PageHero page="explore" title="Explore | Doti" text="Temples, valleys and the walk to Khaptad, all within reach of Silgadhi" />
      <section className="band">
        <Filters base="/explore" options={options} chosen={chosen} label="Kind of place" />
        {all.length === 0 ? <p>Places will be listed here soon.</p> : <PlaceCards places={all.filter((p) => !chosen || p.category === chosen)} />}
      </section>
      {quote && <section className="band forest quote"><p>{quote} {quoteEnd && <em>{quoteEnd.trim()}</em>}</p></section>}
      {s.seasons && <section className="band white"><div className="aside"><h2>When <em>to come</em></h2><ul className="seasons">{cells(s.seasons).map(([months, name, text]) => <li key={name}><p className="soft">{months}</p><h3>{name}</h3><p>{text}</p></li>)}</ul></div></section>}
      {s.tips && <section className="band mist"><h2>Before <em>you set out</em></h2><dl className="tips">{pairs(s.tips).map((t) => <div key={t.title}><dt>{t.title}</dt><dd>{t.text}</dd></div>)}</dl></section>}
      <section className="band white"><div className="split"><div><h2>Stay close <em>to it all</em></h2><p className="lines">{s.address}</p><p className="actions"><Link className="button" href="/contact">Send an enquiry</Link><Link className="button plain" href="/rooms">See the rooms</Link></p></div>{s.map_query && <Map place={s.map_query} />}</div></section>
    </>
  );
}
