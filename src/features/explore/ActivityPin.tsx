import { Marker, Popup } from "react-leaflet";
import { ExternalLink } from "../../components/ExternalLink/ExternalLink";
import type { LatLng } from "../../data/geo";
import type { LocatedIdea } from "../../lib/mapPoints";
import { dotPinIcon, numberedPinIcon } from "./pinIcons";

interface ActivityPinProps {
  located: LocatedIdea;
  order: number | undefined;
  onMove: (coords: LatLng) => void;
}

export const ActivityPin = ({ located, order, onMove }: ActivityPinProps) => {
  const { idea, location } = located;
  return (
    <Marker
      position={location.coords}
      icon={order ? numberedPinIcon(order) : dotPinIcon}
      zIndexOffset={order ? 1000 : 0}
      draggable
      eventHandlers={{
        dragend: (event) => {
          const { lat, lng } = event.target.getLatLng();
          onMove([lat, lng]);
        },
      }}
    >
      <Popup>
        <span className="trip-map__popup-place">
          {location.name}
          {idea.day && ` · Day ${idea.day}`}
        </span>
        <br />
        <strong>{idea.title}</strong>
        {idea.url && (
          <>
            <br />
            <ExternalLink url={idea.url} />
          </>
        )}
        <br />
        <span className="trip-map__popup-hint">Drag the pin to move it.</span>
      </Popup>
    </Marker>
  );
};
