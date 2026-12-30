import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { Price, RoomCards, Sample } from "@/components/Cards";
import { EnquiryForm } from "@/components/EnquiryForm";
import { Gallery } from "@/components/Gallery";
import { PageHero } from "@/components/PageHero";
import { RichText } from "@/components/RichText";
import { enquiryChoices } from "@/lib/choices";
import { getRooms, getSettings, lines, movedTo } from "@/lib/hotel";
import { breadcrumbs, itemMeta, JsonLd, siteUrl } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const room = (await getRooms()).find((r) => r.slug === slug);
  return room ? itemMeta("/rooms", room) : { title: "Room not found" };
}
export default async function RoomPage({ params }: Props) {
  const { slug } = await params;
  const [rooms, s, choices] = await Promise.all([getRooms(), getSettings(), enquiryChoices()]);
  const room = rooms.find((r) => r.slug === slug);
  if (!room) {
    const moved = await movedTo(`/rooms/${slug}`);
    if (moved) permanentRedirect(moved);
    notFound();
  }
  const others = rooms.filter((r) => r.id !== room.id).slice(0, 3);
  return (
    <>
      <JsonLd data={{ "@graph": [breadcrumbs([["Home", "/"], ["Rooms", "/rooms"], [room.name, `/rooms/${slug}`]]), {
        "@type": "HotelRoom", name: room.name, description: room.summary, url: `${siteUrl()}/rooms/${slug}`,
        image: room.photos.length ? room.photos.map((p) => `${siteUrl()}/photos/${p.id}`) : undefined, bed: room.beds || undefined,
        occupancy: { "@type": "QuantitativeValue", maxValue: room.max_guests, unitText: "guests" },
        amenityFeature: lines(room.features).map((name) => ({ "@type": "LocationFeatureSpecification", name, value: true })), containedInPlace: { "@id": `${siteUrl()}/#hotel` },
      }] }} />
      <PageHero title={room.name} text={room.summary} photo={room.photos[0]} trail={["/rooms", "Rooms"]} />
      <article className="band">
        <div className="split wide-left">
          <div>
            {room.description && <RichText text={room.description} />}
            {lines(room.features).length > 0 && <><h2>In <em>the room</em></h2><ul className="ticks">{lines(room.features).map((f) => <li key={f}>{f}</li>)}</ul></>}
            {room.photos.length > 0 && <Gallery photos={room.photos} filters={false} />}
          </div>
          <div className="panel">
            <h2>At <em>a glance</em> <Sample on={room.is_sample} /></h2>
            <dl className="facts">
              {room.beds && <div><dt>Beds</dt><dd>{room.beds}</dd></div>}
              <div><dt>Guests</dt><dd>Up to {room.max_guests}</dd></div>
              <div><dt>Starting price</dt><dd><Price amount={room.price} currency={s.currency} after="a night" /></dd></div>
              {s.check_in_time && <div><dt>Check-in</dt><dd>{s.check_in_time}</dd></div>}
              {s.check_out_time && <div><dt>Check-out</dt><dd>{s.check_out_time}</dd></div>}
            </dl>
            <p><a className="button" href="#enquiry">Ask about this room</a></p>
          </div>
        </div>
      </article>
      <section className="band mist"><div className="aside"><div><h2>Ask about <em>this room</em></h2><p>{s.booking_text}</p></div><div className="panel"><EnquiryForm kind="room" {...choices} chosen={`room:${room.id}`} /></div></div></section>
      {others.length > 0 && <section className="band"><h2>Other <em>rooms</em></h2><RoomCards rooms={others} currency={s.currency} /></section>}
    </>
  );
}
