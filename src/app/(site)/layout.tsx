import type { Metadata } from "next";
import Link from "next/link";
import "../globals.css";
import { Loader } from "@/components/Loader";
import { Header } from "@/components/Menu";
import { Visit } from "@/components/Visit";
import { getLeftovers, getPlaces, getRooms, getSettings, lines, photosOf } from "@/lib/hotel";

// Until the made-up details are replaced, search engines are asked not to list the site.
export async function generateMetadata(): Promise<Metadata> {
  return (await getLeftovers()).length ? { robots: { index: false } } : {};
}
export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const [s, leftovers, logo, rooms, places] = await Promise.all([getSettings(), getLeftovers(), photosOf("brand:logo"), getRooms(), getPlaces()]);
  const whatsapp = s.whatsapp.replace(/\D/g, "");
  const social = [["Facebook", s.facebook], ["Instagram", s.instagram], ["TikTok", s.tiktok], ["Google", s.google_business]].filter(([, url]) => url);
  return (
    <>
      <Loader />
      <a className="skip" href="#main">Skip to the page content</a>
      <Header logo={logo.length ? `/photos/${logo.at(-1)!.id}` : undefined} />
      <main id="main">{children}</main>
      <footer className="foot">
        <div className="foot-in">
          <div className="foot-hotel">
            <p className="logo"><em>Hotel</em> Danfe</p>
            <p>{s.hero_text}</p>
            <p className="lines">{lines(s.address).join("\n")}</p>
            <p>{s.phone && <a href={`tel:${s.phone.replace(/[^+\d]/g, "")}`}>{s.phone}</a>}<br />{s.email && <a href={`mailto:${s.email}`}>{s.email}</a>}</p>
          </div>
          <nav aria-label="Rooms"><h2>Rooms</h2>{rooms.slice(0, 5).map((r) => <Link key={r.id} href={`/rooms/${r.slug}`}>{r.name}</Link>)}<Link href="/packages">Packages</Link></nav>
          <nav aria-label="Places"><h2>Explore Doti</h2>{places.slice(0, 5).map((p) => <Link key={p.id} href={`/explore/${p.slug}`}>{p.name}</Link>)}</nav>
          <nav aria-label="The hotel"><h2>The hotel</h2><Link href="/about">About</Link><Link href="/dining">Dining and events</Link><Link href="/gallery">Gallery</Link><Link href="/blog">Blog</Link><Link href="/faqs">FAQs</Link><Link href="/contact">Contact</Link>{social.map(([name, url]) => <a key={name} href={url} rel="noopener">{name}</a>)}</nav>
        </div>
        <div className="foot-end">
          <p>© {new Date().getFullYear()} Hotel Danfe, Silgadhi, Doti</p>
          {leftovers.length > 0 && <p>Preview. Some details and photos are samples.</p>}
          <nav aria-label="Rules"><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link><Link href="/cancellation">Cancellation</Link><a href="/admin" rel="nofollow">Staff sign-in</a></nav>
        </div>
      </footer>
      {whatsapp.length > 6 && <a className="whatsapp" href={`https://wa.me/${whatsapp}`} rel="noopener">WhatsApp</a>}
      <Visit />
    </>
  );
}
