import { EnquiryForm } from "@/components/EnquiryForm";
import { Map } from "@/components/Map";
import { PageHero } from "@/components/PageHero";
import { Reach } from "@/components/Reach";
import { RichText } from "@/components/RichText";
import { enquiryChoices } from "@/lib/choices";
import { isDate } from "@/lib/dates";
import { getSettings } from "@/lib/hotel";
import { hotelFacts, JsonLd, pageMeta } from "@/lib/seo";
export const generateMetadata = () => pageMeta("/contact");
export default async function Contact({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const [s, choices, asked] = await Promise.all([getSettings(), enquiryChoices(), searchParams]);
  // Dates chosen on the landing page arrive in the address.
  const start: Record<string, string> = {};
  for (const k of ["checkIn", "checkOut"]) if (typeof asked[k] === "string" && isDate(asked[k])) start[k] = asked[k];
  if (typeof asked.guests === "string" && /^[1-9]\d?$/.test(asked.guests)) start.guests = asked.guests;
  return (
    <>
      <JsonLd data={await hotelFacts()} />
      <PageHero page="contact" title={s.booking_title || "Contact"} text={s.booking_text} />
      <section className="band">
        <div className="split">
          <div className="panel"><EnquiryForm kind="contact" {...choices} start={start} /></div>
          <div>
            <h2>Reach <em>the hotel</em></h2>
            <Reach s={s} times />
            {s.map_query && <Map place={s.map_query} />}
            {s.directions && <div className="below"><h2>How to <em>get here</em></h2><RichText text={s.directions} /></div>}
          </div>
        </div>
      </section>
    </>
  );
}
