import { useEffect, useId, useRef, type ReactNode } from 'react';
import { MdClose } from 'react-icons/md';

import './Modal.css';

interface ModalProps {
  title: string;
  description?: string;
  icon?: ReactNode;
  children: ReactNode;
  onClose: () => void;
}

export default function Modal({
  title,
  description,
  icon,
  children,
  onClose,
}: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;

    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className='modal'
      aria-labelledby={titleId}
      onClose={onClose}
    >
      <header className='modal-header'>
        <div>
          <h2 id={titleId} className='modal-title headline-md'>
            {icon}
            {title}
          </h2>
          {description && <p className='modal-description'>{description}</p>}
        </div>
        <button
          type='button'
          className='modal-close'
          aria-label='Fechar janela'
          onClick={() => dialogRef.current?.close()}
        >
          <MdClose size={18} />
        </button>
      </header>
      {children}
    </dialog>
  );
}
