/** The browser loads the map only once a visitor scrolls near it. */
export function Map({ place }: { place: string }) {
  const q = encodeURIComponent(place);
  return (
    <div className="map">
      <iframe title={`Map of ${place}`} src={`https://www.google.com/maps?q=${q}&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
      <a href={`https://www.google.com/maps/dir/?api=1&destination=${q}`} rel="noopener">Get directions</a>
    </div>
  );
}
