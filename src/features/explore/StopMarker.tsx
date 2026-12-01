import { CircleMarker, Popup, Tooltip } from "react-leaflet";
import type { RouteStop } from "../../data/route";

interface StopMarkerProps {
  stop: RouteStop;
  onSelect: () => void;
}

export const StopMarker = ({ stop, onSelect }: StopMarkerProps) => (
  <CircleMarker
    center={stop.coords}
    radius={10}
    pathOptions={{ color: "#fff", weight: 2, fillColor: "#c0583a", fillOpacity: 1 }}
    eventHandlers={{ click: onSelect }}
  >
    <Tooltip
      direction={stop.labelBelow ? "bottom" : "top"}
      offset={[0, stop.labelBelow ? 8 : -8]}
      permanent
      className="trip-map__label"
    >
      {stop.name}
    </Tooltip>
    <Popup>
      <strong>{stop.name}</strong>
      <br />
      {stop.days}
    </Popup>
  </CircleMarker>
);
