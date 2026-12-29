export interface Occurrence {
  id: number;
  type: string;
  level: 'high' | 'alert';
  location: string;
  reportedAt: string;
  position: [latitude: number, longitude: number];
}

// Sample data from the layout. It will be replaced by the API.
export const occurrences: Occurrence[] = [
  {
    id: 1,
    type: 'Roubo de Veículo',
    level: 'high',
    location: 'Tribobó — RJ-100',
    reportedAt: 'Há 18 min',
    position: [-22.8582, -43.029],
  },
  {
    id: 2,
    type: 'Arrastão',
    level: 'high',
    location: 'Colubandê — Av. José Mendonça',
    reportedAt: 'Há 42 min',
    position: [-22.8411, -43.0138],
  },
  {
    id: 3,
    type: 'Tentativa de Assalto',
    level: 'alert',
    location: 'Barreto — Rua Dr. March',
    reportedAt: 'Há 1 hora',
    position: [-22.8651, -43.1019],
  },
  {
    id: 4,
    type: 'Furto de Carga',
    level: 'high',
    location: 'Maria Paula — Estrada Velha',
    reportedAt: 'Há 2 horas',
    position: [-22.8731, -43.0194],
  },
];

export const occurrenceFilters = ['Roubo de Veículo', 'Arrastão'];
