// react-leaflet components only: nothing here changes in Leaflet 2.
import 'leaflet/dist/leaflet.css';
import { MapContainer, TileLayer, Marker, Popup, Circle, LayersControl, ZoomControl } from 'react-leaflet';
import { redIcon } from '../icons';
import { LocateControl } from './LocateControl';

export default function MapView({ places }) {
  return (
    <MapContainer center={[51.505, -0.09]} zoom={13} zoomControl={false} style={{ height: 400 }}>
      <LayersControl position="topright">
        <LayersControl.BaseLayer checked name="OpenStreetMap">
          <TileLayer url="https://tile.openstreetmap.org/{z}/{x}/{y}.png" attribution="&copy; OpenStreetMap" />
        </LayersControl.BaseLayer>
      </LayersControl>
      {places.map((p) => (
        <Marker key={p.id} position={p.latlng} icon={redIcon} eventHandlers={{ click: () => console.log(p.id) }}>
          <Popup>{p.name}</Popup>
        </Marker>
      ))}
      <Circle center={[51.5, -0.09]} radius={200} />
      <ZoomControl position="bottomright" />
      <LocateControl position="topleft" />
    </MapContainer>
  );
}
