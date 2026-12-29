import type { ReactNode } from 'react';
import { IoIosCloseCircle } from 'react-icons/io';

import './Modal.css';

interface ModalProps {
  children: ReactNode;
  onClose: () => void;
}

export default function Modal({ children, onClose }: ModalProps) {
  return (
    <div className='popup-overlay'>
      <div className='popup'>
        <button className='close-button' aria-label='Fechar' onClick={onClose}>
          <IoIosCloseCircle size={30} />
        </button>
        {children}
      </div>
    </div>
  );
}
