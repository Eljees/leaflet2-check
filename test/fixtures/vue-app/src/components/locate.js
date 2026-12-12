import * as L from 'leaflet';

// A custom control added from the @ready handler of <l-map>.
const Locate = L.Control.extend({
  options: { position: 'topleft' },
  initialize(options) {
    L.setOptions(this, options);
  },
  onAdd(map) {
    const button = L.DomUtil.create('button', 'leaflet-bar locate');
    L.DomUtil.addClass(button, 'is-ready');
    L.DomEvent.on(button, 'click', () => map.locate({ setView: true }));
    return button;
  },
});

export function addLocateControl(map) {
  return new Locate().addTo(map);
}
