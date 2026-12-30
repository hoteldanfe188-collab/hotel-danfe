"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const pages = [["/rooms", "Rooms"], ["/packages", "Packages"], ["/explore", "Explore"], ["/dining", "Dining"], ["/gallery", "Gallery"], ["/blog", "Blog"], ["/about", "About"], ["/contact", "Contact"]];

/** Clear over the photo at the top of a page, and solid once the page is scrolled. */
export function Header({ logo }: { logo?: string }) {
  const path = usePathname();
  const [open, setOpen] = useState(false), [solid, setSolid] = useState(false);
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    const look = () => setSolid(scrollY > 40);
    look();
    addEventListener("scroll", look, { passive: true });
    return () => removeEventListener("scroll", look);
  }, []);
  useEffect(() => {
    if (!open) return;
    const close = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    addEventListener("keydown", close);
    document.body.style.overflow = "hidden";
    return () => { removeEventListener("keydown", close); document.body.style.overflow = ""; };
  }, [open]);
  return (
    <header className={solid || open ? "top solid" : "top"}>
      <Link className="logo" href="/" onClick={() => setOpen(false)}>{logo ? <img src={logo} alt="Hotel Danfe" height={44} /> : <><em>Hotel</em> Danfe</>}</Link>
      <button className="menu-button" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>{open ? "Close" : "Menu"}</button>
      <nav id="menu" className={open ? "menu open" : "menu"} aria-label="Main">
        {pages.map(([href, name]) => <Link key={href} href={href} onClick={() => setOpen(false)} aria-current={path.startsWith(href) ? "page" : undefined}>{name}</Link>)}
        <Link className="button outline" href="/contact" onClick={() => setOpen(false)}>Book a stay</Link>
      </nav>
    </header>
  );
}
