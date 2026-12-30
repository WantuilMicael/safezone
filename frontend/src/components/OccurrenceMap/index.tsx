import type { Map } from 'leaflet';
import { useEffect, useMemo, useState } from 'react';
import {
  MdAdd,
  MdOutlineLocationOn,
  MdOutlineMap,
  MdRemove,
} from 'react-icons/md';
import { MapContainer } from 'react-leaflet';

import { useOccurrences } from '../../contexts/occurrences-context';
import {
  OCCURRENCE_TYPES,
  type OccurrenceType,
} from '../../services/occurrences';
import { formatTimeAgo } from '../../utils/format';
import MapTiles from '../MapTiles';
import { groupByArea } from './areas';
import OccurrenceMarker from './OccurrenceMarker';

import './OccurrenceMap.css';

const FILTERS: { type: OccurrenceType | null; label: string }[] = [
  { type: null, label: 'Todas' },
  { type: 'VEHICLE_ROBBERY', label: OCCURRENCE_TYPES.VEHICLE_ROBBERY },
  { type: 'MASS_ROBBERY', label: OCCURRENCE_TYPES.MASS_ROBBERY },
];

// São Gonçalo and the neighborhoods around it
const MAP_BOUNDS: [number, number][] = [
  [-22.8411, -43.1019],
  [-22.8731, -43.0138],
];

export default function OccurrenceMap() {
  const { occurrences, statistics, hasError } = useOccurrences();
  const [map, setMap] = useState<Map | null>(null);
  const [filter, setFilter] = useState<OccurrenceType | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [hasTileError, setHasTileError] = useState(false);

  const areas = useMemo(
    () =>
      groupByArea(
        occurrences.filter(({ type }) => filter === null || type === filter)
      ),
    [occurrences, filter]
  );
  const selected = areas.find(({ id }) => id === selectedId) ?? areas[0];
  const selectedArea = selected?.id;
  const message = getMessage();

  // Moves the map only when the area shown in the detail card is out of sight
  useEffect(() => {
    if (map && selectedArea) {
      const [latitude, longitude] = selectedArea.split(',').map(Number);
      map.panInside([latitude, longitude], { padding: [48, 48] });
    }
  }, [map, selectedArea]);

  function getMessage() {
    if (hasError) {
      return 'Não foi possível atualizar as ocorrências.';
    }

    if (hasTileError) {
      return 'Não foi possível carregar parte do mapa. Verifique sua conexão.';
    }

    if (statistics && areas.length === 0) {
      return 'Nenhuma ocorrência registrada.';
    }

    return null;
  }

  return (
    <div className='occurrence-map card'>
      <div className='map-toolbar'>
        <h2 id='map-heading' className='map-heading title-md'>
          <MdOutlineMap size={18} aria-hidden />
          Mancha Criminal em Tempo Real — São Gonçalo e Região
        </h2>
        <div
          className='map-filters'
          role='group'
          aria-label='Filtrar ocorrências no mapa'
        >
          {FILTERS.map(({ type, label }) => (
            <button
              key={label}
              type='button'
              className='map-filter label-md'
              aria-pressed={filter === type}
              onClick={() => setFilter(type)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className='map-canvas'>
        <MapContainer
          ref={setMap}
          bounds={MAP_BOUNDS}
          boundsOptions={{ padding: [24, 48], maxZoom: 13 }}
          zoomControl={false}
          scrollWheelZoom={false}
          className='map-leaflet'
        >
          <MapTiles onErrorChange={setHasTileError} />
          {areas.map((area) => (
            <OccurrenceMarker
              key={area.id}
              area={area}
              onSelect={setSelectedId}
            />
          ))}
        </MapContainer>

        {message && (
          <p className='map-message label-md' role='status'>
            {message}
          </p>
        )}

        {selected && (
          <div className='map-detail' aria-live='polite'>
            <MdOutlineLocationOn
              size={18}
              className='text-secondary'
              aria-hidden
            />
            <div>
              <p className='title-md'>
                {selected.latest.neighborhood} — {selected.latest.city}
              </p>
              <p className='label-md text-secondary'>
                {OCCURRENCE_TYPES[selected.latest.type]}
              </p>
              <p className='label-sm text-muted'>
                {formatTimeAgo(selected.latest.createdAt)} • Registrado
                anonimamente
              </p>
              {selected.count > 1 && (
                <p className='label-sm text-muted'>
                  {selected.count} registros nesta área
                </p>
              )}
            </div>
          </div>
        )}

        <div className='map-controls'>
          <ul className='map-legend label-sm'>
            <li className='map-legend-item'>Alta incidência</li>
            <li className='map-legend-item map-legend-item--alert'>
              Alerta local
            </li>
          </ul>
          <div className='map-zoom'>
            <button
              type='button'
              aria-label='Aumentar zoom'
              onClick={() => map?.zoomIn()}
            >
              <MdAdd size={16} />
            </button>
            <button
              type='button'
              aria-label='Diminuir zoom'
              onClick={() => map?.zoomOut()}
            >
              <MdRemove size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
