<template>
  <l-tile-layer url="https://tile.openstreetmap.org/{z}/{x}/{y}.png" :options="{ detectRetina: true }" />
  <l-geo-json :geojson="data" @mouseover="highlight" @mouseout="reset" />
</template>

<script setup>
import { LTileLayer, LGeoJson } from '@vue-leaflet/vue-leaflet';

// vue-leaflet passes :options to the layer and forwards @mouseover / @mouseout to layer.on(...).
defineProps({ data: Object });
const highlight = (e) => e.target.setStyle({ weight: 4 });
const reset = (e) => e.target.setStyle({ weight: 1 });
</script>
