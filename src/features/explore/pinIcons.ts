import { divIcon, type DivIcon } from "leaflet";

// Icons are built from numbers only, never from user text, so the HTML is safe.
export const numberedPinIcon = (order: number): DivIcon =>
  divIcon({
    className: "map-pin map-pin--numbered",
    html: `<span class="map-pin__label">${Math.trunc(order)}</span>`,
    iconSize: [26, 26],
    iconAnchor: [13, 13],
    popupAnchor: [0, -12],
  });

export const dotPinIcon: DivIcon = divIcon({
  className: "map-pin map-pin--dot",
  iconSize: [14, 14],
  iconAnchor: [7, 7],
  popupAnchor: [0, -6],
});
