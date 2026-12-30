import type { Settings } from "@/lib/hotel";
/** Address, phone, email and times, as set in the admin panel. */
export function Reach({ s, times }: { s: Settings; times?: boolean }) {
  const whatsapp = s.whatsapp.replace(/\D/g, "");
  return (
    <dl className="facts">
      <div><dt>Address</dt><dd className="lines">{s.address}</dd></div>
      {s.phone && <div><dt>Phone</dt><dd><a href={`tel:${s.phone.replace(/[^+\d]/g, "")}`}>{s.phone}</a></dd></div>}
      {whatsapp.length > 6 && <div><dt>WhatsApp</dt><dd><a href={`https://wa.me/${whatsapp}`} rel="noopener">{s.whatsapp}</a></dd></div>}
      {s.email && <div><dt>Email</dt><dd><a href={`mailto:${s.email}`}>{s.email}</a></dd></div>}
      {times && s.check_in_time && <div><dt>Check-in</dt><dd>{s.check_in_time}</dd></div>}
      {times && s.check_out_time && <div><dt>Check-out</dt><dd>{s.check_out_time}</dd></div>}
    </dl>
  );
}
