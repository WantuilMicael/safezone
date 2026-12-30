import { divIcon } from 'leaflet';
import { useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import type { IconType } from 'react-icons';
import {
  MdDirectionsWalk,
  MdOutlineDirectionsCar,
  MdOutlineShoppingBag,
  MdOutlineWarningAmber,
} from 'react-icons/md';
import { Circle, Marker } from 'react-leaflet';

import {
  OCCURRENCE_TYPES,
  type OccurrenceType,
} from '../../services/occurrences';
import type { Area } from './areas';

const HEAT_COLORS = { high: '#9f1f1f', alert: '#103964' };

const TYPE_ICONS: Record<OccurrenceType, IconType> = {
  VEHICLE_ROBBERY: MdOutlineDirectionsCar,
  MASS_ROBBERY: MdOutlineWarningAmber,
  THEFT: MdOutlineShoppingBag,
  PEDESTRIAN_ROBBERY: MdDirectionsWalk,
};

interface OccurrenceMarkerProps {
  area: Area;
  onSelect: (id: string) => void;
}

export default function OccurrenceMarker({
  area,
  onSelect,
}: OccurrenceMarkerProps) {
  const { id, latest, level, position } = area;
  // Leaflet owns the marker element, so React draws the icon through a portal
  const [container] = useState(() => document.createElement('span'));
  const icon = useMemo(
    () =>
      divIcon({
        html: container,
        className: `map-marker map-marker--${level}`,
        iconSize: [36, 36],
      }),
    [container, level]
  );
  const Icon = TYPE_ICONS[latest.type];

  return (
    <>
      {/* The radius covers the difference to the exact position */}
      <Circle
        center={position}
        radius={800}
        interactive={false}
        pathOptions={{
          stroke: false,
          fillColor: HEAT_COLORS[level],
          fillOpacity: 0.18,
        }}
      />
      <Marker
        position={position}
        icon={icon}
        title={`${OCCURRENCE_TYPES[latest.type]}: ${latest.neighborhood}`}
        eventHandlers={{
          click: () => onSelect(id),
          keydown: ({ originalEvent }) => {
            if (originalEvent.key === 'Enter') {
              onSelect(id);
            }
          },
        }}
      />
      {createPortal(<Icon size={16} aria-hidden />, container)}
    </>
  );
}
