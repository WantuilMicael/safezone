import { useState, type FormEvent, type MouseEvent } from 'react';

import { useOccurrences } from '../../contexts/occurrences-context';
import { getErrorMessage } from '../../services/api';
import {
  OCCURRENCE_TYPES,
  type OccurrenceType,
} from '../../services/occurrences';
import Modal from '../Modal';
import LocationPicker, { type Position } from './LocationPicker';

import './OccurrenceModal.css';

interface OccurrenceModalProps {
  onClose: () => void;
}

export default function OccurrenceModal({ onClose }: OccurrenceModalProps) {
  const { register } = useOccurrences();
  const [position, setPosition] = useState<Position | null>(null);
  const [error, setError] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [isRegistered, setIsRegistered] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!position) {
      setError('Marque no mapa o local da ocorrência.');
      return;
    }

    const data = new FormData(event.currentTarget);
    const read = (name: string) => String(data.get(name)).trim();
    const [latitude, longitude] = position;

    setIsSending(true);
    setError('');

    try {
      await register({
        type: read('type') as OccurrenceType,
        description: read('description') || undefined,
        zipCode: read('zipCode') || undefined,
        address: read('address'),
        neighborhood: read('neighborhood'),
        city: read('city'),
        state: read('state'),
        latitude,
        longitude,
      });
      setIsRegistered(true);
    } catch (submitError) {
      setError(getErrorMessage(submitError));
      setIsSending(false);
    }
  };

  const changePosition = (newPosition: Position) => {
    setPosition(newPosition);
    setError('');
  };

  const closeDialog = (event: MouseEvent<HTMLButtonElement>) =>
    event.currentTarget.closest('dialog')?.close();

  if (isRegistered) {
    return (
      <Modal title='Registro de Ocorrência' onClose={onClose}>
        <div className='form'>
          <p className='form-notice' role='status'>
            Ocorrência registrada. Ela já aparece no mapa, sem identificar você.
          </p>
          <div className='occurrence-actions'>
            <button
              type='button'
              className='button label-lg'
              onClick={closeDialog}
            >
              Fechar
            </button>
          </div>
        </div>
      </Modal>
    );
  }

  return (
    <Modal
      title='Registro de Ocorrência'
      description='Seu relato é anônimo e atualiza a mancha criminal em tempo real.'
      onClose={onClose}
    >
      <form className='form' onSubmit={handleSubmit}>
        <div className='occurrence-row'>
          <label className='field label-md'>
            CEP
            <input
              type='text'
              name='zipCode'
              className='mono-sm'
              inputMode='numeric'
              placeholder='24445-670'
              pattern='[0-9]{5}-?[0-9]{3}'
              title='Informe os 8 números do CEP'
            />
          </label>
          <label className='field occurrence-address label-md'>
            Endereço
            <input
              type='text'
              name='address'
              placeholder='Rua Treze de Maio'
              maxLength={200}
              required
            />
          </label>
        </div>
        <div className='occurrence-row'>
          <label className='field label-md'>
            Bairro
            <input
              type='text'
              name='neighborhood'
              placeholder='Tribobó'
              maxLength={120}
              required
            />
          </label>
          <label className='field label-md'>
            Município
            <input
              type='text'
              name='city'
              defaultValue='São Gonçalo'
              maxLength={120}
              required
            />
          </label>
          <label className='field label-md'>
            Estado
            <input
              type='text'
              name='state'
              defaultValue='Rio de Janeiro'
              maxLength={60}
              required
            />
          </label>
        </div>
        <LocationPicker position={position} onChange={changePosition} />
        <label className='field label-md'>
          Tipo de Ocorrência
          <select name='type'>
            {Object.entries(OCCURRENCE_TYPES).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </label>
        <label className='field label-md'>
          Descrição da Ocorrência
          <textarea
            name='description'
            rows={3}
            maxLength={2000}
            placeholder='Descreva brevemente o horário, sentido da via e características relevantes...'
          />
        </label>
        {error && (
          <p className='form-notice form-notice--error' role='alert'>
            {error}
          </p>
        )}
        <div className='occurrence-actions'>
          <button
            type='button'
            className='button button--outline label-lg'
            onClick={closeDialog}
          >
            Cancelar
          </button>
          <button
            type='submit'
            className='button button--secondary label-lg'
            disabled={isSending}
          >
            Registrar
          </button>
        </div>
      </form>
    </Modal>
  );
}
