import { taverna } from '../content/taverna';
import { mapEmbedUrl } from '../lib/maps';

/**
 * Google Maps embed for the taverna's address. Lazy-loaded, so pages only contact Google when
 * the map scrolls into view. Dark mode softens the map with --map-filter (tailwind.input.css).
 */
export function GoogleMap({ address, className = '' }: { address: string; className?: string }) {
  return (
    <div className={`map ${className}`}>
      <iframe
        src={mapEmbedUrl(address)}
        title={`Map showing ${taverna.name} at ${address}`}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
    </div>
  );
}
