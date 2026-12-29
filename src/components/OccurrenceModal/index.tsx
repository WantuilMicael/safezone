import Modal from '../Modal';

import './OccurrenceModal.css';

interface OccurrenceModalProps {
  onClose: () => void;
}

export default function OccurrenceModal({ onClose }: OccurrenceModalProps) {
  return (
    <Modal onClose={onClose}>
      <h2 className='popup-title'>Registro de Ocorrência</h2>

      <div className='popup-content'>
        <div className='input-row'>
          <div className='input-group'>
            <label>CEP</label>
            <input type='text' placeholder='Ex: 12.345-678' />
          </div>

          <div className='input-group address-input'>
            <label>Endereço</label>
            <input type='text' placeholder='Rua, Avenida, etc.' />
          </div>
        </div>

        <div className='input-row-triple'>
          <div className='input-group'>
            <label>Bairro</label>
            <input type='text' placeholder='Nome do bairro' />
          </div>

          <div className='input-group'>
            <label>Município</label>
            <input type='text' placeholder='Cidade' />
          </div>

          <div className='input-group'>
            <label>Estado</label>
            <input type='text' placeholder='UF' maxLength={2} />
          </div>
        </div>

        <div className='input-row'>
          <div className='input-group'>
            <label>Tipo de Ocorrência</label>
            <select>
              <option value=''>Selecione...</option>
              <option value='Roubo'>Roubo</option>
              <option value='Furto'>Furto</option>
              <option value='Sequestro'>Sequestro</option>
              <option value='Outros'>Outros</option>
            </select>
          </div>
        </div>

        <div className='input-row'>
          <div className='input-group'>
            <label>Descrição da Ocorrência</label>
            <textarea placeholder='Descreva a ocorrência'></textarea>
          </div>
        </div>

        <button className='register-button'>Registrar</button>
      </div>
    </Modal>
  );
}
