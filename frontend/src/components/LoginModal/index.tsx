import { useState, type FormEvent } from 'react';
import { MdOutlineShield } from 'react-icons/md';

import Modal from '../Modal';

import './LoginModal.css';

type Tab = 'login' | 'register';

interface LoginModalProps {
  onClose: () => void;
}

export default function LoginModal({ onClose }: LoginModalProps) {
  const [activeTab, setActiveTab] = useState<Tab>('login');
  const [notice, setNotice] = useState('');

  const changeTab = (tab: Tab) => {
    setActiveTab(tab);
    setNotice('');
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    setNotice('O acesso com conta ainda não está disponível.');
  };

  return (
    <Modal
      title='Safe Zone'
      icon={<MdOutlineShield size={18} aria-hidden />}
      onClose={onClose}
    >
      <div className='login-tabs'>
        <button
          type='button'
          className='login-tab label-lg'
          aria-pressed={activeTab === 'login'}
          onClick={() => changeTab('login')}
        >
          Entrar
        </button>
        <button
          type='button'
          className='login-tab label-lg'
          aria-pressed={activeTab === 'register'}
          onClick={() => changeTab('register')}
        >
          Cadastrar
        </button>
      </div>

      {activeTab === 'login' ? (
        <form key='login' className='form' onSubmit={handleSubmit}>
          <label className='field label-md'>
            Usuário ou E-mail
            <input
              type='email'
              name='email'
              autoComplete='email'
              placeholder='joao@safezone.org.br'
              required
            />
          </label>
          <label className='field label-md'>
            Senha
            <input
              type='password'
              name='password'
              autoComplete='current-password'
              placeholder='••••••••'
              required
            />
          </label>
          {notice && (
            <p className='form-notice' role='status'>
              {notice}
            </p>
          )}
          <div className='login-actions'>
            <button
              type='button'
              className='login-forgot label-md'
              onClick={() =>
                setNotice('A recuperação de senha ainda não está disponível.')
              }
            >
              Esqueci minha senha
            </button>
            <button type='submit' className='button button--secondary label-lg'>
              Entrar
            </button>
          </div>
        </form>
      ) : (
        <form key='register' className='form' onSubmit={handleSubmit}>
          <label className='field label-md'>
            Usuário ou E-mail
            <input
              type='email'
              name='email'
              autoComplete='email'
              placeholder='joao@safezone.org.br'
              required
            />
          </label>
          <label className='field label-md'>
            Nome completo
            <input
              type='text'
              name='name'
              autoComplete='name'
              placeholder='João Rodrigues Santana Fonseca'
              required
            />
          </label>
          <div className='login-passwords'>
            <label className='field label-md'>
              Senha
              <input
                type='password'
                name='password'
                autoComplete='new-password'
                placeholder='••••••••'
                required
              />
            </label>
            <label className='field label-md'>
              Confirmar Senha
              <input
                type='password'
                name='passwordConfirmation'
                autoComplete='new-password'
                placeholder='••••••••'
                required
              />
            </label>
          </div>
          {notice && (
            <p className='form-notice' role='status'>
              {notice}
            </p>
          )}
          <div className='login-actions login-actions--end'>
            <button type='submit' className='button button--secondary label-lg'>
              Cadastrar
            </button>
          </div>
        </form>
      )}
    </Modal>
  );
}
