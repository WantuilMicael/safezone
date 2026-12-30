import { useState, type FormEvent } from 'react';
import { MdOutlineShield } from 'react-icons/md';

import { useAuth } from '../../contexts/auth-context';
import { ApiError } from '../../services/api';
import Modal from '../Modal';

import './LoginModal.css';

type Tab = 'login' | 'register';

interface Notice {
  text: string;
  isError: boolean;
}

const MIN_PASSWORD_LENGTH = 8;

interface LoginModalProps {
  onClose: () => void;
}

export default function LoginModal({ onClose }: LoginModalProps) {
  const [activeTab, setActiveTab] = useState<Tab>('login');
  const [notice, setNotice] = useState<Notice | null>(null);
  const [isSending, setIsSending] = useState(false);
  const { login, register } = useAuth();

  const changeTab = (tab: Tab) => {
    setActiveTab(tab);
    setNotice(null);
  };

  const showError = (text: string) => setNotice({ text, isError: true });

  const send = async (action: () => Promise<void>) => {
    setIsSending(true);
    setNotice(null);

    try {
      await action();
      onClose();
    } catch (error) {
      showError(
        error instanceof ApiError
          ? error.message
          : 'Ocorreu um erro inesperado. Tente novamente.'
      );
      setIsSending(false);
    }
  };

  const handleLogin = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);

    send(() =>
      login({
        email: String(data.get('email')),
        password: String(data.get('password')),
      })
    );
  };

  const handleRegister = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const password = String(data.get('password'));

    if (password !== data.get('passwordConfirmation')) {
      showError('As senhas não são iguais.');
      return;
    }

    send(() =>
      register({
        name: String(data.get('name')),
        email: String(data.get('email')),
        password,
      })
    );
  };

  const noticeMessage = notice && (
    <p
      className={`form-notice ${notice.isError ? 'form-notice--error' : ''}`}
      role={notice.isError ? 'alert' : 'status'}
    >
      {notice.text}
    </p>
  );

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
        <form key='login' className='form' onSubmit={handleLogin}>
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
          {noticeMessage}
          <div className='login-actions'>
            <button
              type='button'
              className='login-forgot label-md'
              onClick={() =>
                setNotice({
                  text: 'A recuperação de senha ainda não está disponível.',
                  isError: false,
                })
              }
            >
              Esqueci minha senha
            </button>
            <button
              type='submit'
              className='button button--secondary label-lg'
              disabled={isSending}
            >
              Entrar
            </button>
          </div>
        </form>
      ) : (
        <form key='register' className='form' onSubmit={handleRegister}>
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
              maxLength={120}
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
                minLength={MIN_PASSWORD_LENGTH}
                maxLength={128}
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
                minLength={MIN_PASSWORD_LENGTH}
                maxLength={128}
                placeholder='••••••••'
                required
              />
            </label>
          </div>
          <p className='login-hint text-muted'>
            A senha deve ter pelo menos {MIN_PASSWORD_LENGTH} caracteres.
          </p>
          {noticeMessage}
          <div className='login-actions login-actions--end'>
            <button
              type='submit'
              className='button button--secondary label-lg'
              disabled={isSending}
            >
              Cadastrar
            </button>
          </div>
        </form>
      )}
    </Modal>
  );
}
