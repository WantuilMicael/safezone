import { divIcon } from 'leaflet';
import { useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import type { IconType } from 'react-icons';
import {
  MdOutlineDirectionsCar,
  MdOutlineLocalShipping,
  MdOutlineShield,
  MdOutlineWarningAmber,
} from 'react-icons/md';
import { Circle, Marker } from 'react-leaflet';

import type { Occurrence } from '../../data/occurrences';

const HEAT_COLORS = { high: '#9f1f1f', alert: '#103964' };

const TYPE_ICONS: Record<string, IconType> = {
  'Roubo de Veículo': MdOutlineDirectionsCar,
  'Furto de Carga': MdOutlineLocalShipping,
  'Tentativa de Assalto': MdOutlineShield,
};

interface OccurrenceMarkerProps {
  occurrence: Occurrence;
  onSelect: (id: number) => void;
}

export default function OccurrenceMarker({
  occurrence,
  onSelect,
}: OccurrenceMarkerProps) {
  const { id, level, location, position, type } = occurrence;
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
  const Icon = TYPE_ICONS[type] ?? MdOutlineWarningAmber;

  return (
    <>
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
        title={`${type}: ${location}`}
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
