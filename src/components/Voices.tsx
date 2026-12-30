"use client";
import { useState } from "react";
import type { Review } from "@/lib/hotel";
export function Voices({ reviews }: { reviews: Review[] }) {
  const [at, setAt] = useState(0), r = reviews[at], many = reviews.length > 1;
  return (
    <div className="voices">
      <figure key={r.id} aria-live="polite"><blockquote>{r.description}</blockquote><figcaption>{r.name}{r.source && <>, {r.source}</>}</figcaption></figure>
      {many && <div className="voices-bar"><button className="button outline" onClick={() => setAt((at + reviews.length - 1) % reviews.length)}>Previous</button><span>{at + 1} of {reviews.length}</span><button className="button outline" onClick={() => setAt((at + 1) % reviews.length)}>Next</button></div>}
    </div>
  );
}
