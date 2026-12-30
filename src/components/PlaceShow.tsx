"use client";
import Link from "next/link";
import { useState } from "react";
import type { Place } from "@/lib/hotel";
import { Cover } from "./Picture";
/** A list of places beside one large photo, which changes with the place under the pointer or keyboard focus. */
export function PlaceShow({ places }: { places: Place[] }) {
  const [at, setAt] = useState(0);
  return (
    <div className="places">
      <ol>
        {places.map((p, i) => (
          <li key={p.id} className={i === at ? "on" : undefined} onPointerEnter={() => setAt(i)} onFocus={() => setAt(i)}>
            <Cover photo={p.photos[0]} className="thumb" sizes="88px" />
            <div><h3><Link href={`/explore/${p.slug}`}>{p.name}</Link></h3><p>{p.summary}</p></div>
          </li>
        ))}
      </ol>
      <div className="places-photo" aria-hidden="true">{places.map((p, i) => <Cover key={p.id} photo={p.photos[0]} className={i === at ? "on" : ""} sizes="(max-width: 960px) 1px, 600px" />)}</div>
    </div>
  );
}
