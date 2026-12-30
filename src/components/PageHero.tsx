import Link from "next/link";
import { photosOf, type Photo } from "@/lib/hotel";
import { Picture } from "./Picture";
import { Title } from "./Title";
import { Wave } from "./Wave";

/** The photo header of every page except the landing page. Without its own photo, a page uses the landing page's. */
export async function PageHero({ page, photo, title, text, trail, to = "parchment", children }: {
  page?: string; photo?: Photo; title: string; text?: string; trail?: [string, string]; to?: string; children?: React.ReactNode;
}) {
  const shown = photo ?? (page ? (await photosOf(`top:${page}`)).at(-1) : undefined) ?? (await photosOf("top:home")).at(-1);
  return (
    <header className="hero small">
      {shown && <Picture photo={shown} sizes="100vw" first className="hero-photo" decorative />}
      <div className="hero-in">
        {trail && <p className="trail"><Link href={trail[0]}>{trail[1]}</Link></p>}
        <Title as="h1" text={title} />
        {text && <p className="hero-text">{text}</p>}
        {children}
      </div>
      <Wave to={to} />
    </header>
  );
}
