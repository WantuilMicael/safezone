import { useState } from 'react';
import { GoogleMap, LoadScript, Marker } from '@react-google-maps/api';

import OccurrenceModal from '../OccurrenceModal';

import './MapSection.css';

const RIO_DE_JANEIRO = { lat: -22.9068, lng: -43.1729 };
const MAP_CONTAINER_STYLE = { height: '400px', width: '100%' };

export default function MapSection() {
  const [isOccurrenceOpen, setIsOccurrenceOpen] = useState(false);

  return (
    <div className='map-section'>
      <h2 className='map-title'>Mapa</h2>
      <div className='map-button'>
        <button onClick={() => setIsOccurrenceOpen(true)}>
          Registrar Ocorrência
        </button>
      </div>
      <LoadScript
        googleMapsApiKey={import.meta.env.VITE_GOOGLE_MAPS_API_KEY ?? ''}
      >
        <GoogleMap
          mapContainerStyle={MAP_CONTAINER_STYLE}
          center={RIO_DE_JANEIRO}
          zoom={12}
        >
          <Marker position={RIO_DE_JANEIRO} />
        </GoogleMap>
      </LoadScript>

      <div className='map-info'>
        <div className='tables-container'>
          <div className='table'>
            <div className='table-row'>
              <div className='table-cell'>Total de registros</div>
            </div>
            <div className='table-row second-row'>
              <div className='table-cell'>1.683</div>
            </div>
          </div>
          <div className='table'>
            <div className='table-row'>
              <div className='table-cell'>
                População do estado do Rio de Janeiro
              </div>
            </div>
            <div className='table-row second-row'>
              <div className='table-cell'>16.054.524</div>
            </div>
          </div>
          <div className='table'>
            <div className='table-row'>
              <div className='table-cell'>Eventos por habitantes (%)</div>
            </div>
            <div className='table-row second-row'>
              <div className='table-cell'>1,4%</div>
            </div>
          </div>
        </div>
      </div>

      {isOccurrenceOpen && (
        <OccurrenceModal onClose={() => setIsOccurrenceOpen(false)} />
      )}
    </div>
  );
}
