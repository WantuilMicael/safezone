import { latLngBounds, type Map } from 'leaflet';
import { useEffect, useState } from 'react';
import {
  CircleMarker,
  MapContainer,
  useMapEvents,
  ZoomControl,
} from 'react-leaflet';

import MapTiles from '../MapTiles';

import './LocationPicker.css';

export type Position = [latitude: number, longitude: number];

const SAO_GONCALO: Position = [-22.8268, -43.0634];

// Same limits accepted by the API
const STATE_BOUNDS = latLngBounds([-23.4, -44.9], [-20.7, -40.9]);

interface LocationPickerProps {
  position: Position | null;
  onChange: (position: Position) => void;
}

function ClickHandler({ onChange }: Pick<LocationPickerProps, 'onChange'>) {
  useMapEvents({
    click: ({ latlng }) => {
      if (STATE_BOUNDS.contains(latlng)) {
        onChange([latlng.lat, latlng.lng]);
      }
    },
  });

  return null;
}

export default function LocationPicker({
  position,
  onChange,
}: LocationPickerProps) {
  const [map, setMap] = useState<Map | null>(null);

  // The map is created before the dialog opens, when it still has no size
  useEffect(() => {
    if (!map) {
      return;
    }

    const observer = new ResizeObserver(() => map.invalidateSize());
    observer.observe(map.getContainer());

    return () => observer.disconnect();
  }, [map]);

  const markCenter = () => {
    if (map) {
      const { lat, lng } = map.getCenter();
      onChange([lat, lng]);
    }
  };

  return (
    <div
      className='location-picker'
      role='group'
      aria-labelledby='location-label'
      aria-describedby='location-hint'
    >
      <div className='location-header'>
        <span id='location-label' className='label-md'>
          Local no Mapa
        </span>
        <button
          type='button'
          className='location-center label-md'
          onClick={markCenter}
        >
          Marcar o centro do mapa
        </button>
      </div>
      <MapContainer
        ref={setMap}
        center={SAO_GONCALO}
        zoom={12}
        minZoom={8}
        maxBounds={STATE_BOUNDS}
        maxBoundsViscosity={1}
        zoomControl={false}
        scrollWheelZoom={false}
        className='location-map'
      >
        <MapTiles />
        <ZoomControl zoomInTitle='Aumentar zoom' zoomOutTitle='Diminuir zoom' />
        <ClickHandler onChange={onChange} />
        {position && (
          <CircleMarker
            center={position}
            radius={9}
            interactive={false}
            pathOptions={{
              color: '#ffffff',
              weight: 2,
              fillColor: '#9f1f1f',
              fillOpacity: 1,
            }}
          />
        )}
      </MapContainer>
      <p className='label-sm text-muted' role='status'>
        {position
          ? 'Local marcado. Clique em outro ponto para mudar.'
          : 'Clique no mapa para marcar o local.'}
      </p>
      <p id='location-hint' className='label-sm text-muted'>
        O público vê somente o tipo, o bairro, o município, a data e uma posição
        aproximada.
      </p>
    </div>
  );
}
