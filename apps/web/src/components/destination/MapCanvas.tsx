import { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import 'leaflet.markercluster';
import 'leaflet.markercluster/dist/MarkerCluster.css';
import 'leaflet.markercluster/dist/MarkerCluster.Default.css';
import type { PinFragment } from '@/graphql/generated';

export default function MapCanvas({ points }: { points: PinFragment[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    if (!ref.current || !points.length) return;
    const map = L.map(ref.current, {
      scrollWheelZoom: false,
      minZoom: 1,
      maxZoom: 18,
      worldCopyJump: true,
    });
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>',
      maxZoom: 18,
      updateWhenIdle: true,
      referrerPolicy: 'strict-origin-when-cross-origin',
    })
      .on('tileerror', () => setFailed(true))
      .addTo(map);
    const group = L.markerClusterGroup({ maxClusterRadius: 36, showCoverageOnHover: false });
    for (const p of points) {
      const link = document.createElement('a');
      link.href = p.path;
      link.textContent = 'Open ' + p.name + ' guide';
      const title = (p.country ? 'Country: ' : 'City: ') + p.name;
      const icon = L.divIcon({
        className: '',
        iconSize: [24, 24],
        html:
          '<span style="display:block;text-align:center;color:white;font:bold 14px/20px sans-serif;border:2px solid white;border-radius:50%;box-shadow:0 1px 6px #333;background:' +
          (p.country ? '#a04419' : '#135744') +
          '">' +
          (p.country ? 'C' : '&bull;') +
          '</span>',
      });
      const marker = L.marker([p.latitude, p.longitude], { icon, title, alt: title }).bindPopup(
        link,
      );
      marker.on('add', () => marker.getElement()?.setAttribute('aria-label', title));
      group.addLayer(marker);
    }
    map.addLayer(group);
    map.fitBounds(group.getBounds(), { padding: [24, 24], maxZoom: points.length === 1 ? 11 : 7 });
    const obs = new ResizeObserver(() => map.invalidateSize());
    obs.observe(ref.current);
    return () => {
      obs.disconnect();
      map.remove();
    };
  }, [points]);
  return (
    <>
      <div
        aria-label="Destination map"
        role="region"
        ref={ref}
        className="relative isolate z-0 h-80 rounded-2xl sm:h-96"
      />
      {failed && (
        <p role="status">Some map tiles could not load. Use the destination links below.</p>
      )}
    </>
  );
}
