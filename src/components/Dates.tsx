"use client";
import { useState } from "react";
import { addDays, isDate } from "@/lib/dates";
/** The short form on the landing page. It opens the Contact page with the dates filled in. */
export function Dates({ today }: { today: string }) {
  const [from, setFrom] = useState("");
  return (
    <form className="dates" action="/contact" method="get">
      <label>Check-in<input type="date" name="checkIn" min={today} required onChange={(e) => setFrom(e.target.value)} /></label>
      <label>Check-out<input type="date" name="checkOut" min={addDays(isDate(from) ? from : today, 1)} required /></label>
      <label>Guests<input type="number" name="guests" min="1" max="99" defaultValue="2" required /></label>
      <button className="button">Ask for these dates</button>
    </form>
  );
}
