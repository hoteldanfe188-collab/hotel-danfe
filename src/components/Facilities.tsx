import { BedDouble, Bell, Bus, Check, Coffee, Flame, Mountain, ShowerHead, SquareParking, Sunrise, Tv, Utensils, WashingMachine, Wifi } from "lucide-react";
import { pairs } from "@/lib/hotel";
// The icon is chosen from the words, so the admin panel only asks for text.
const icons = [[/wi-?fi|internet/i, Wifi], [/restaurant|food|dining|kitchen/i, Utensils], [/parking/i, SquareParking], [/reception|desk day|service/i, Bell], [/airport|transfer|pick-?up|shuttle/i, Bus],
  [/trek|hik|guide/i, Mountain], [/terrace|view|roof/i, Sunrise], [/laundry|wash/i, WashingMachine], [/tea|coffee|breakfast/i, Coffee], [/shower|hot water|bath/i, ShowerHead], [/tv|television/i, Tv], [/heat/i, Flame], [/room|bed/i, BedDouble]] as const;
export function Facilities({ text }: { text: string }) {
  return (
    <ul className="facilities">
      {pairs(text).map((f) => { const Icon = icons.find(([words]) => words.test(f.title))?.[1] ?? Check; return <li key={f.title}><Icon size={22} strokeWidth={1.5} aria-hidden /><div><h3>{f.title}</h3>{f.text && <p>{f.text}</p>}</div></li>; })}
    </ul>
  );
}
