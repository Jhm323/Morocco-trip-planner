import { MapContainer, Polyline, TileLayer } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import type { LatLng } from "../../data/geo";
import { IDEA_LOCATIONS } from "../../data/ideaLocations";
import { OPTIONAL_STOP, ROUTE } from "../../data/route";
import { locateIdeas, uniqueStops } from "../../lib/mapPoints";
import { timelinePath, type TimelineEntry } from "../../lib/timeline";
import type { Idea, Place } from "../../types";
import { ActivityPin } from "./ActivityPin";
import { MapClickPlacer } from "./MapClickPlacer";
import { StopMarker } from "./StopMarker";
import "./MapPin.css";
import "./TripMap.css";

interface TripMapProps {
  ideas: Idea[];
  timeline: TimelineEntry[];
  placing: boolean;
  onPlace: (coords: LatLng) => void;
  onMovePin: (ideaId: string, coords: LatLng) => void;
  onSelectPlace: (place: Place) => void;
}

const LINE = {
  route: { color: "#1f6f6b", weight: 3 },
  coast: { color: "#7a6a5f", weight: 2, dashArray: "6 6" },
  timeline: { color: "#c0583a", weight: 3, dashArray: "2 8", lineCap: "round" as const },
};

const routeLine: LatLng[] = ROUTE.map((stop) => stop.coords);
const marrakech = ROUTE[0]?.coords;
const coastLine: LatLng[] = marrakech ? [marrakech, OPTIONAL_STOP.coords] : [];
const stops = [...uniqueStops(ROUTE), OPTIONAL_STOP];
const initialBounds: LatLng[] = stops.map((stop) => stop.coords);

const MapLegend = () => (
  <ul className="trip-map__legend">
    <li className="trip-map__legend-item trip-map__legend-item--stop">Overnight stop</li>
    <li className="trip-map__legend-item trip-map__legend-item--scheduled">Scheduled (in order)</li>
    <li className="trip-map__legend-item trip-map__legend-item--activity">Idea</li>
    <li className="trip-map__legend-item trip-map__legend-item--timeline">Activity timeline</li>
  </ul>
);

export const TripMap = ({ ideas, timeline, placing, onPlace, onMovePin, onSelectPlace }: TripMapProps) => {
  const orderById = new Map(timeline.map((entry) => [entry.idea.id, entry.order]));

  return (
    <div className={`trip-map${placing ? " trip-map--placing" : ""}`}>
      <MapContainer
        bounds={initialBounds}
        boundsOptions={{ padding: [30, 30] }}
        scrollWheelZoom={false}
        className="trip-map__canvas"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Polyline positions={routeLine} pathOptions={LINE.route} />
        <Polyline positions={coastLine} pathOptions={LINE.coast} />
        <Polyline positions={timelinePath(timeline)} pathOptions={LINE.timeline} />
        {stops.map((stop) => (
          <StopMarker key={stop.name} stop={stop} onSelect={() => onSelectPlace(stop.place)} />
        ))}
        {locateIdeas(ideas, IDEA_LOCATIONS).map((located) => (
          <ActivityPin
            key={located.idea.id}
            located={located}
            order={orderById.get(located.idea.id)}
            onMove={(coords) => onMovePin(located.idea.id, coords)}
          />
        ))}
        {placing && <MapClickPlacer onPlace={onPlace} />}
      </MapContainer>
      <MapLegend />
    </div>
  );
};
