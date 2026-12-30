import { useId, useState, type InputHTMLAttributes } from 'react';
import { MdOutlineVisibility, MdOutlineVisibilityOff } from 'react-icons/md';

import './PasswordField.css';

interface PasswordFieldProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'id' | 'type'
> {
  label: string;
}

export default function PasswordField({ label, ...input }: PasswordFieldProps) {
  const id = useId();
  const [isVisible, setIsVisible] = useState(false);
  const action = isVisible ? 'Ocultar senha' : 'Mostrar senha';

  return (
    <div className='field label-md'>
      <label htmlFor={id}>{label}</label>
      <div className='password-field'>
        <input {...input} id={id} type={isVisible ? 'text' : 'password'} />
        <button
          type='button'
          className='password-field-toggle'
          aria-label={action}
          aria-controls={id}
          title={action}
          onClick={() => setIsVisible(!isVisible)}
        >
          {isVisible ? (
            <MdOutlineVisibilityOff size={18} aria-hidden />
          ) : (
            <MdOutlineVisibility size={18} aria-hidden />
          )}
        </button>
      </div>
    </div>
  );
}
