import { useState, type FormEvent } from 'react';
import { MdOutlineLock, MdOutlineSend } from 'react-icons/md';

import './Contact.css';

export default function Contact() {
  const [notice, setNotice] = useState('');

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    setNotice('O envio de mensagens ainda não está disponível.');
  };

  return (
    <div className='contact card'>
      <div className='contact-main'>
        <div>
          <h1 className='headline-lg'>Fale Conosco</h1>
          <p className='contact-subtitle text-muted'>
            Envie sugestões, parcerias institucionais ou dúvidas sobre o
            mapeamento de segurança pública.
          </p>
        </div>

        <form className='form' onSubmit={handleSubmit}>
          <label className='field label-md'>
            Nome
            <input
              type='text'
              name='name'
              autoComplete='name'
              placeholder='Seu nome completo'
              required
            />
          </label>
          <label className='field label-md'>
            E-mail
            <input
              type='email'
              name='email'
              autoComplete='email'
              placeholder='contato@exemplo.com.br'
              required
            />
          </label>
          <div className='form-row'>
            <label className='field label-md'>
              Celular
              <input
                type='tel'
                name='phone'
                className='mono-sm'
                autoComplete='tel-national'
                placeholder='(21) 99999-9999'
              />
            </label>
            <label className='field label-md'>
              CEP
              <input
                type='text'
                name='zipCode'
                className='mono-sm'
                inputMode='numeric'
                autoComplete='postal-code'
                placeholder='24445-670'
              />
            </label>
          </div>
          <label className='field label-md'>
            Mensagem
            <textarea
              name='message'
              rows={4}
              placeholder='Escreva sua mensagem...'
              required
            />
          </label>
          {notice && (
            <p className='form-notice' role='status'>
              {notice}
            </p>
          )}
          <button type='submit' className='contact-submit button label-lg'>
            <MdOutlineSend size={16} aria-hidden />
            Enviar Mensagem
          </button>
        </form>
      </div>

      <div className='contact-aside'>
        <img
          src='/images/contact.webp'
          alt=''
          className='contact-image'
          width={768}
          height={768}
        />
        <p className='contact-privacy text-muted'>
          <MdOutlineLock size={18} className='text-primary' aria-hidden />
          Comunicação protegida e tratada com sigilo institucional.
        </p>
      </div>
    </div>
  );
}
