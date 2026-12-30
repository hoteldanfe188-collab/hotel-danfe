import Link from "next/link";
import { Price } from "@/components/Cards";
import { EnquiryForm } from "@/components/EnquiryForm";
import { PageHero } from "@/components/PageHero";
import { RoomShow } from "@/components/RoomShow";
import { enquiryChoices } from "@/lib/choices";
import { getRooms, getSettings } from "@/lib/hotel";
import { breadcrumbs, JsonLd, pageMeta } from "@/lib/seo";
export const generateMetadata = () => pageMeta("/rooms");
export default async function Rooms() {
  const [rooms, s, choices] = await Promise.all([getRooms(), getSettings(), enquiryChoices()]);
  return (
    <>
      <JsonLd data={breadcrumbs([["Home", "/"], ["Rooms", "/rooms"]])} />
      <PageHero page="rooms" title={s.rooms_title || "Rooms"} />
      {rooms.length === 0 ? <section className="band"><p>Rooms will be listed here soon. Please <Link href="/contact">contact the hotel</Link> in the meantime.</p></section>
        : <section className="band"><RoomShow rooms={rooms} currency={s.currency} /></section>}
      {rooms.length > 1 && (
        <section className="band flush">
          <h2>Compare <em>the rooms</em></h2>
          <div className="scroll"><table>
            <thead><tr><th scope="col">Room</th><th scope="col">Beds</th><th scope="col">Guests</th><th scope="col">Starting price</th></tr></thead>
            <tbody>{rooms.map((r) => <tr key={r.id}><th scope="row"><Link href={`/rooms/${r.slug}`}>{r.name}</Link></th><td>{r.beds}</td><td>Up to {r.max_guests}</td><td><Price amount={r.price} currency={s.currency} after="a night" /></td></tr>)}</tbody>
          </table></div>
        </section>
      )}
      {rooms.length > 0 && <section className="band mist"><div className="aside"><div><h2>Ask about <em>a room</em></h2><p>{s.booking_text}</p></div><div className="panel"><EnquiryForm kind="room" {...choices} chosen={`room:${rooms[0].id}`} /></div></div></section>}
    </>
  );
}
