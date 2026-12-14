import { useState } from 'react';
import { Polyline, useMapEvents } from 'react-leaflet';

// react-leaflet passes useMapEvents and eventHandlers objects straight to layer.on(...).
export function TrackLayer({ positions, onMove }) {
  const [hover, setHover] = useState(false);
  const mouseover = () => setHover(true);
  const mouseout = () => setHover(false);
  useMapEvents({
    mousemove(e) {
      onMove(e.latlng);
    },
    click() {},
  });
  return (
    <Polyline
      positions={positions}
      pathOptions={{ weight: hover ? 4 : 2 }}
      eventHandlers={{ mouseover, mouseout }}
    />
  );
}
