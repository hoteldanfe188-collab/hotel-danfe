import Link from "next/link";
import { PageHero } from "@/components/PageHero";
export const metadata = { title: "Page not found" };
export default function NotFound() {
  return (
    <PageHero title="Page | not found" text="The address may have a typing mistake, or the page was removed.">
      <p className="actions"><Link className="button bright" href="/">Go to the home page</Link><Link className="button outline" href="/contact">Contact the hotel</Link></p>
    </PageHero>
  );
}
