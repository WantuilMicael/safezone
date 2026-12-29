import { useState, type FormEvent } from 'react';

import Modal from '../Modal';

import './OccurrenceModal.css';

interface OccurrenceModalProps {
  onClose: () => void;
}

export default function OccurrenceModal({ onClose }: OccurrenceModalProps) {
  const [notice, setNotice] = useState('');

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    setNotice('O registro de ocorrências ainda não está disponível.');
  };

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
            />
          </label>
          <label className='field occurrence-address label-md'>
            Endereço
            <input
              type='text'
              name='address'
              placeholder='Rua Treze de Maio'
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
              required
            />
          </label>
          <label className='field label-md'>
            Município
            <input
              type='text'
              name='city'
              defaultValue='São Gonçalo'
              required
            />
          </label>
          <label className='field label-md'>
            Estado
            <input
              type='text'
              name='state'
              defaultValue='Rio de Janeiro'
              required
            />
          </label>
        </div>
        <label className='field label-md'>
          Tipo de Ocorrência
          <select name='type'>
            <option>Roubo de Veículo</option>
            <option>Arrastão</option>
            <option>Furto</option>
            <option>Assalto a Pedestre</option>
          </select>
        </label>
        <label className='field label-md'>
          Descrição da Ocorrência
          <textarea
            name='description'
            rows={3}
            placeholder='Descreva brevemente o horário, sentido da via e características relevantes...'
          />
        </label>
        {notice && (
          <p className='form-notice' role='status'>
            {notice}
          </p>
        )}
        <div className='occurrence-actions'>
          <button
            type='button'
            className='button button--outline label-lg'
            onClick={(event) => event.currentTarget.closest('dialog')?.close()}
          >
            Cancelar
          </button>
          <button type='submit' className='button button--secondary label-lg'>
            Registrar
          </button>
        </div>
      </form>
    </Modal>
  );
}
