import Link from "next/link";
import { PackageCards, PostCards } from "@/components/Cards";
import { Dates } from "@/components/Dates";
import { EnquiryForm } from "@/components/EnquiryForm";
import { Facilities } from "@/components/Facilities";
import { Gallery } from "@/components/Gallery";
import { Map } from "@/components/Map";
import { Picture } from "@/components/Picture";
import { PlaceShow } from "@/components/PlaceShow";
import { Reach } from "@/components/Reach";
import { RichText } from "@/components/RichText";
import { Title } from "@/components/Title";
import { Voices } from "@/components/Voices";
import { Wave } from "@/components/Wave";
import { enquiryChoices } from "@/lib/choices";
import { getPackages, getPhotos, getPlaces, getPosts, getReviews, getSettings, pairs } from "@/lib/hotel";
import { hotelFacts, JsonLd, pageMeta, siteUrl } from "@/lib/seo";
export const generateMetadata = () => pageMeta("/");

export default async function Home() {
  const [s, packages, photos, places, posts, reviews, choices] = await Promise.all([
    getSettings(), getPackages(), getPhotos(), getPlaces(), getPosts(), getReviews(), enquiryChoices()]);
  const featured = packages.filter((p) => p.is_featured).slice(0, 3), gallery = photos.filter((p) => p.in_gallery).slice(0, 5);
  const top = photos.filter((p) => p.place === "top:home").at(-1), beside = photos.find((p) => p.place === "page:home");
  return (
    <>
      <JsonLd data={{ "@graph": [await hotelFacts(), { "@type": "WebSite", "@id": `${siteUrl()}/#website`, name: "Hotel Danfe", url: siteUrl(), publisher: { "@id": `${siteUrl()}/#hotel` } }] }} />
      <section className="hero">
        {top && <Picture photo={top} sizes="100vw" first className="hero-photo" decorative />}
        <div className="hero-in">
          {s.hero_eyebrow && <p className="hero-place">{s.hero_eyebrow}</p>}
          <Title as="h1" text={s.hero_title} />
          {s.hero_tagline && <p className="hero-text">{s.hero_tagline}</p>}
          <div className="actions"><Link className="button bright" href="/rooms">See the rooms</Link><Link className="button outline" href="/explore">Explore Doti</Link></div>
        </div>
        <Wave to="white" />
      </section>
      <div className="dates-row"><Dates today={choices.today} /></div>

      <section className="band white">
        <div className={beside ? "split centre rise" : "rise"}>
          <div>
            <Title text={s.story_title} />
            <RichText text={s.story_text} />
            <dl className="stats">{pairs(s.stats).map((x) => <div key={x.text}><dt>{x.text}</dt><dd>{x.title}</dd></div>)}</dl>
            <p><Link className="more" href="/about">More about the hotel</Link></p>
          </div>
          {beside && <div className="leaf"><Picture photo={beside} sizes="(max-width: 960px) 100vw, 560px" /></div>}
        </div>
      </section>

      {featured.length > 0 && <>
        <div className="white"><Wave to="mist" shape={1} /></div>
        <section className="band mist rise">
          <div className="heading"><Title text={s.packages_title} /><Link className="more" href="/packages">All packages</Link></div>
          <PackageCards packages={featured} currency={s.currency} />
        </section>
        <div className="mist"><Wave to="white" shape={2} /></div>
      </>}

      {s.amenities && <section className="band white"><div className="aside rise"><Title text={s.amenities_title} /><Facilities text={s.amenities} /></div></section>}

      {places.length > 0 && (
        <section className="band mist rise">
          <div className="heading"><Title text={s.explore_title} /><Link className="more" href="/explore">The full guide</Link></div>
          <PlaceShow places={places.slice(0, 5)} />
        </section>
      )}
      {gallery.length > 0 && (
        <section className="band white rise">
          <div className="heading"><Title text={s.gallery_title} /><Link className="more" href="/gallery">Open the gallery</Link></div>
          <Gallery photos={gallery} filters={false} mosaic />
        </section>
      )}
      {reviews.length > 0 && <>
        <div className="white"><Wave to="forest" shape={1} /></div>
        <section className="band forest"><div className="aside"><Title text={s.reviews_title} /><Voices reviews={reviews.slice(0, 8)} /></div></section>
        <div className="forest"><Wave to="parchment" shape={2} /></div>
      </>}
      {posts.length > 0 && (
        <section className="band rise">
          <div className="heading"><Title text="From | the blog" /><Link className="more" href="/blog">All posts</Link></div>
          <PostCards posts={posts.slice(0, 3)} />
        </section>
      )}
      <section className={posts.length || reviews.length ? "band flush" : "band"} id="book">
        <div className="split">
          <div>
            <Title text={s.booking_title} />
            <p>{s.booking_text}</p>
            <Reach s={s} />
            {s.map_query && <Map place={s.map_query} />}
          </div>
          <div className="panel"><EnquiryForm kind="contact" {...choices} /></div>
        </div>
      </section>
    </>
  );
}
