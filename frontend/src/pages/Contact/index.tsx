import { useState, type FormEvent } from 'react';
import { MdOutlineLock, MdOutlineSend } from 'react-icons/md';

import { getErrorMessage } from '../../services/api';
import { sendContactMessage } from '../../services/contact';

import './Contact.css';

interface Notice {
  text: string;
  isError: boolean;
}

export default function Contact() {
  const [notice, setNotice] = useState<Notice | null>(null);
  const [isSending, setIsSending] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const read = (name: string) => String(data.get(name)).trim();

    setIsSending(true);
    setNotice(null);

    try {
      await sendContactMessage({
        name: read('name'),
        email: read('email'),
        phone: read('phone') || undefined,
        city: read('city') || undefined,
        state: read('state') || undefined,
        message: read('message'),
      });
      form.reset();
      setNotice({
        text: 'Mensagem enviada. Obrigado pelo contato!',
        isError: false,
      });
    } catch (error) {
      setNotice({ text: getErrorMessage(error), isError: true });
    } finally {
      setIsSending(false);
    }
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
              maxLength={120}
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
              maxLength={254}
              required
            />
          </label>
          <label className='field label-md'>
            Celular
            <input
              type='tel'
              name='phone'
              className='mono-sm'
              autoComplete='tel-national'
              placeholder='(21) 99999-9999'
              pattern='\(?[0-9]{2}\)? ?[0-9]{4,5}-?[0-9]{4}'
              title='Informe o DDD e o número'
            />
          </label>
          <div className='form-row'>
            <label className='field label-md'>
              Cidade
              <input
                type='text'
                name='city'
                autoComplete='address-level2'
                placeholder='São Gonçalo'
                maxLength={120}
              />
            </label>
            <label className='field label-md'>
              Estado
              <input
                type='text'
                name='state'
                autoComplete='address-level1'
                placeholder='Rio de Janeiro'
                maxLength={60}
              />
            </label>
          </div>
          <label className='field label-md'>
            Mensagem
            <textarea
              name='message'
              rows={4}
              placeholder='Escreva sua mensagem...'
              maxLength={5000}
              required
            />
          </label>
          <p className='label-sm text-muted'>
            Seus dados serão usados somente para responder à sua mensagem.
          </p>
          {notice && (
            <p
              className={`form-notice ${notice.isError ? 'form-notice--error' : ''}`}
              role={notice.isError ? 'alert' : 'status'}
            >
              {notice.text}
            </p>
          )}
          <button
            type='submit'
            className='contact-submit button label-lg'
            disabled={isSending}
          >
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
