<template>
  <div class="map-wrap">
    <!-- vue-leaflet components: <l-map>, <l-tile-layer>, <l-marker> -->
    <l-map ref="map" v-model:zoom="zoom" :center="center" :use-global-leaflet="false" @ready="onReady">
      <l-tile-layer url="https://tile.openstreetmap.org/{z}/{x}/{y}.png" layer-type="base" name="OpenStreetMap" />
      <l-marker v-for="p in places" :key="p.id" :lat-lng="p.latlng" @click="select(p)" />
      <l-circle :lat-lng="center" :radius="200" />
      <l-control-zoom position="bottomright" />
    </l-map>
  </div>
</template>

<script setup>
import 'leaflet/dist/leaflet.css';
import { LMap, LTileLayer, LMarker, LCircle, LControlZoom } from '@vue-leaflet/vue-leaflet';
import { ref } from 'vue';
import { addLocateControl } from './locate';

defineProps({ places: { type: Array, default: () => [] } });
const zoom = ref(13);
const center = ref([51.505, -0.09]);
const emit = defineEmits(['select']);
const select = (p) => emit('select', p);
function onReady(map) {
  addLocateControl(map);
  map.setView(center.value, zoom.value, true);
}
</script>

<style scoped>
.map-wrap { height: 400px; }
.map-wrap :deep(.leaflet-control-layers-list section) { padding: 0; }
</style>
