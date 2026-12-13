import L from 'leaflet';
import { createControlComponent } from '@react-leaflet/core';

// A custom control written the Leaflet 1 way, wrapped for react-leaflet.
const Locate = L.Control.extend({
  options: { position: 'topleft' },
  onAdd(map) {
    const button = L.DomUtil.create('button', 'leaflet-bar locate');
    button.title = 'Show my location';
    L.DomEvent.disableClickPropagation(button);
    L.DomEvent.on(button, 'click', () => map.locate({ setView: true }));
    return button;
  },
});

export const LocateControl = createControlComponent((props) => new Locate(props));
export const ScaleControl = createControlComponent((props) => L.control.scale(props));
