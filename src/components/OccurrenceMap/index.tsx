import type { Map } from 'leaflet';
import { useState } from 'react';
import {
  MdAdd,
  MdOutlineLocationOn,
  MdOutlineMap,
  MdRemove,
} from 'react-icons/md';
import { MapContainer, TileLayer } from 'react-leaflet';

import { occurrenceFilters, occurrences } from '../../data/occurrences';
import OccurrenceMarker from './OccurrenceMarker';

import 'leaflet/dist/leaflet.css';
import './OccurrenceMap.css';

const ALL = 'Todas';
const MAP_BOUNDS = occurrences.map(({ position }) => position);

export default function OccurrenceMap() {
  const [map, setMap] = useState<Map | null>(null);
  const [filter, setFilter] = useState(ALL);
  const [selectedId, setSelectedId] = useState(occurrences[0]?.id);
  const [hasTileError, setHasTileError] = useState(false);

  const visible = occurrences.filter(
    ({ type }) => filter === ALL || type === filter
  );
  const selected = visible.find(({ id }) => id === selectedId) ?? visible[0];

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
          {[ALL, ...occurrenceFilters].map((option) => (
            <button
              key={option}
              type='button'
              className='map-filter label-md'
              aria-pressed={filter === option}
              onClick={() => setFilter(option)}
            >
              {option}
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
          <TileLayer
            url='https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            maxZoom={19}
            eventHandlers={{
              loading: () => setHasTileError(false),
              tileerror: () => setHasTileError(true),
            }}
          />
          {visible.map((occurrence) => (
            <OccurrenceMarker
              key={occurrence.id}
              occurrence={occurrence}
              onSelect={setSelectedId}
            />
          ))}
        </MapContainer>

        {hasTileError && (
          <p className='map-error label-md' role='status'>
            Não foi possível carregar parte do mapa. Verifique sua conexão.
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
              <p className='title-md'>{selected.location}</p>
              <p className='label-md text-secondary'>{selected.type}</p>
              <p className='label-sm text-muted'>
                {selected.reportedAt} • Registrado anonimamente
              </p>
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
