import { MapContainer, TileLayer } from "react-leaflet";
import { useLeafletContext } from '@react-leaflet/core';
import { useEffect } from "react";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
// types
import type { Extent } from "../types";

interface MapProps {
  bounds: Extent
}

export default function MainMap({ bounds }: MapProps) {
  return (
    <div className="h-full min-h-0 flex-1">
      <MapContainer
        id="main-map"
        center={[38.8419, -96.0249]}
        zoom={5}
        scrollWheelZoom={false}
        className="h-full w-full"
        style={{ height: "100%", }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <MapRect bounds={bounds}/>
      </MapContainer>
    </div>
  );
}

function MapRect({bounds}: MapRectProps) {
  const context = useLeafletContext();

  useEffect(() => {
    if (bounds.east !== null && bounds.west !== null && bounds.north !== null && bounds.south !== null) {
      const corner1 = L.latLng(bounds.south, bounds.west);
      const corner2 = L.latLng(bounds.north, bounds.east);
      const rectBounds = L.latLngBounds(corner1, corner2);
      const rect = new L.Rectangle(rectBounds);
      const container = context.layerContainer || context.map;
      container.addLayer(rect);
      // zoom
      const map = context.map;
      map.fitBounds(rectBounds, {padding: [70, 70]})

      return () => {
        container.removeLayer(rect);
      }
    }
  });

  return null;
}

interface MapRectProps {
  bounds: Extent,
}