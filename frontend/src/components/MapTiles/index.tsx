import { TileLayer } from 'react-leaflet';

import 'leaflet/dist/leaflet.css';

interface MapTilesProps {
  onErrorChange?: (hasError: boolean) => void;
}

/** OpenStreetMap images, with the attribution required by its license. */
export default function MapTiles({ onErrorChange }: MapTilesProps) {
  return (
    <TileLayer
      url='https://tile.openstreetmap.org/{z}/{x}/{y}.png'
      attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
      maxZoom={19}
      eventHandlers={{
        loading: () => onErrorChange?.(false),
        tileerror: () => onErrorChange?.(true),
      }}
    />
  );
}
