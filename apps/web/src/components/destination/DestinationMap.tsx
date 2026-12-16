import { lazy, Suspense, useState } from 'react';
import { Link } from 'react-router-dom';
import type { PinFragment } from '@/graphql/generated';
const Canvas = lazy(() => import('./MapCanvas'));
const enabled =
  import.meta.env.VITE_OSM_TILES === 'true' ||
  (import.meta.env.DEV && import.meta.env.VITE_OSM_TILES !== 'false');
export function DestinationMap({
  points,
  preview = false,
}: {
  points: PinFragment[];
  preview?: boolean;
}) {
  const [open, setOpen] = useState(false);
  if (!points.length) return null;
  const label = preview ? 'city map' : 'world map';
  return (
    <div className="my-5 space-y-3">
      <button
        className="rounded-full bg-primary px-5 py-3 font-semibold text-white"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {open ? 'Hide ' : 'Show '}
        {label}
      </button>
      {open && (
        <>
          {enabled ? (
            <Suspense fallback={<p role="status">Loading map...</p>}>
              <Canvas points={points} />
            </Suspense>
          ) : (
            <p>Map tiles disabled. Browse destinations below.</p>
          )}
          <p className="text-sm">
            Locations from{' '}
            <a className="underline" href="https://www.geonames.org/">
              GeoNames
            </a>{' '}
            and city records.{' '}
            {!preview &&
              'C marks a country at a representative city. Dots mark cities. Select a cluster to expand it.'}
          </p>
          <details open={preview}>
            <summary className="cursor-pointer font-semibold">
              Map destinations ({points.length})
            </summary>
            <ul className="grid max-h-72 overflow-auto sm:grid-cols-3">
              {points.map((p) => (
                <li key={p.path}>
                  <Link className="block p-2 underline" to={p.path}>
                    {p.name} ({p.country ? 'country' : 'city'})
                  </Link>
                </li>
              ))}
            </ul>
          </details>
        </>
      )}
    </div>
  );
}
