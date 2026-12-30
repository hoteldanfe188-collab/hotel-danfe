import Link from "next/link";
import { RichText } from "@/components/RichText";
import { PageHero } from "@/components/PageHero";
import { getSettings } from "@/lib/hotel";
import { pageMeta } from "@/lib/seo";
export const generateMetadata = () => pageMeta("/terms");
export default async function Terms() {
  const text = (await getSettings()).policy_terms;
  return <><PageHero title="Booking | terms" /><section className="band narrow">{text ? <RichText text={text} /> : <p>Please <Link href="/contact">ask the hotel</Link> about this.</p>}</section></>;
}
