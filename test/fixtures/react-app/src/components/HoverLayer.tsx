import type { LeafletMouseEvent } from 'leaflet';
import { GeoJSON, useMapEvents } from 'react-leaflet';

// react-leaflet hands eventHandlers and useMapEvents straight to layer.on(...).
export function HoverLayer({ data, onMove }: { data: GeoJSON.FeatureCollection; onMove: (e: LeafletMouseEvent) => void }) {
  useMapEvents({
    mousemove: onMove,
  });
  return (
    <GeoJSON
      data={data}
      eventHandlers={{
        mouseover: (e) => e.target.setStyle({ weight: 4 }),
        mouseout: (e) => e.target.setStyle({ weight: 1 }),
      }}
    />
  );
}
