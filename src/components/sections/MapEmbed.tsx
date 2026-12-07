/**
 * Google Maps embed with configurable location.
 * Uses NEXT_PUBLIC_MAP_EMBED_URL when supplied (Google Maps → Share → Embed),
 * otherwise falls back to a lat/lng query embed that requires no API key.
 */
export function MapEmbed({ embedUrl, lat, lng, title = "Company location" }: { embedUrl?: string; lat?: string; lng?: string; title?: string }) {
  const src = embedUrl || `https://www.google.com/maps?q=${encodeURIComponent(`${lat ?? 24.4539},${lng ?? 54.3773}`)}&z=14&output=embed`;
  return (
    <div className="overflow-hidden rounded-lg shadow-card ring-1 ring-slate-100">
      <iframe
        title={title}
        src={src}
        width="100%"
        height="420"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
        className="block w-full border-0"
      />
    </div>
  );
}
