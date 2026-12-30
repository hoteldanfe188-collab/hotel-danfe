"use client";
import Link from "next/link";
import { useRef, useState } from "react";
import type { Room } from "@/lib/hotel";
import { Price, Sample } from "./Cards";
import { Cover } from "./Picture";
/** One room at a time, with tabs to move between them. */
export function RoomShow({ rooms, currency }: { rooms: Room[]; currency: string }) {
  const [at, setAt] = useState(0), tabs = useRef<HTMLDivElement>(null);
  const go = (i: number) => { const n = (i + rooms.length) % rooms.length; setAt(n); (tabs.current?.children[n] as HTMLElement)?.focus(); };
  return (
    <div className="show">
      <div className="show-photos"><div className="strip" style={{ transform: `translateX(-${at * 100}%)` }}>{rooms.map((r, i) => <Cover key={r.id} photo={r.photos[0]} first={i === 0} sizes="(max-width: 960px) 100vw, 720px" />)}</div></div>
      <div className="show-side">
        <div className="tabs" role="tablist" aria-label="Rooms" ref={tabs} onKeyDown={(e) => { if (e.key === "ArrowRight") go(at + 1); if (e.key === "ArrowLeft") go(at - 1); }}>
          {rooms.map((r, i) => <button key={r.id} role="tab" id={`tab-${r.id}`} aria-controls={`room-${r.id}`} aria-selected={i === at} tabIndex={i === at ? 0 : -1} onClick={() => setAt(i)}>{r.name}</button>)}
        </div>
        {rooms.map((r, i) => (
          <div key={r.id} role="tabpanel" id={`room-${r.id}`} aria-labelledby={`tab-${r.id}`} hidden={i !== at} className="show-room">
            {r.kind && r.kind.toLowerCase() !== r.name.toLowerCase() && <p className="soft">{r.kind}</p>}
            <h2>{r.name} <Sample on={r.is_sample} /></h2>
            <p>{r.summary}</p>
            <ul className="ticks">{[r.beds, ...r.features.split("\n")].map((f) => f.trim()).filter(Boolean).map((f) => <li key={f}>{f}</li>)}</ul>
            <p className="price"><Price amount={r.price} currency={currency} after="a night" /></p>
            <p className="actions"><Link className="button" href={`/rooms/${r.slug}#enquiry`}>Ask for this room</Link><Link className="button plain" href={`/rooms/${r.slug}`}>Room details</Link></p>
          </div>
        ))}
      </div>
    </div>
  );
}
