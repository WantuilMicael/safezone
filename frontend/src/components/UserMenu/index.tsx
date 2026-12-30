import { useState } from 'react';
import { MdLogout, MdOutlineAccountCircle } from 'react-icons/md';

import { useAuth } from '../../contexts/auth-context';
import type { User } from '../../services/auth';

import './UserMenu.css';

interface UserMenuProps {
  user: User;
}

export default function UserMenu({ user }: UserMenuProps) {
  const { logout } = useAuth();
  const [isLeaving, setIsLeaving] = useState(false);
  const [hasError, setHasError] = useState(false);
  const firstName = user.name.split(/\s+/)[0];

  const handleLogout = async () => {
    setIsLeaving(true);
    setHasError(false);

    try {
      await logout();
    } catch {
      setHasError(true);
      setIsLeaving(false);
    }
  };

  return (
    <div className='user-menu'>
      <span className='user-menu-name label-lg' title={user.name}>
        <MdOutlineAccountCircle size={16} aria-hidden />
        <span>{firstName}</span>
      </span>
      <button
        type='button'
        className='user-menu-logout'
        aria-label='Sair da conta'
        title='Sair da conta'
        disabled={isLeaving}
        onClick={handleLogout}
      >
        <MdLogout size={16} />
      </button>
      {hasError && (
        <p className='user-menu-error label-md' role='alert'>
          Não foi possível sair. Tente novamente.
        </p>
      )}
    </div>
  );
}
