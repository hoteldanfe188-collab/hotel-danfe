import Link from "next/link";
import { RichText } from "@/components/RichText";
import { PageHero } from "@/components/PageHero";
import { getSettings } from "@/lib/hotel";
import { pageMeta } from "@/lib/seo";
export const generateMetadata = () => pageMeta("/cancellation");
export default async function Cancellation() {
  const text = (await getSettings()).policy_cancellation;
  return <><PageHero title="Cancellation | policy" /><section className="band narrow">{text ? <RichText text={text} /> : <p>Please <Link href="/contact">ask the hotel</Link> about this.</p>}</section></>;
}
