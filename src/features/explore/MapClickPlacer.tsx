import { useMapEvents } from "react-leaflet";
import type { LatLng } from "../../data/geo";

// While placing a pin, the next map click sets its location.
export const MapClickPlacer = ({ onPlace }: { onPlace: (coords: LatLng) => void }) => {
  useMapEvents({
    click: (event) => onPlace([event.latlng.lat, event.latlng.lng]),
  });
  return null;
};
