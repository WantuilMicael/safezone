import { useAuth } from '../../contexts/auth-context';
import ModerationPanel from './ModerationPanel';

import './Moderation.css';

export default function Moderation() {
  const { user, isLoading } = useAuth();

  // The API also checks the permission: this only chooses what to show
  const message = user
    ? 'Esta página é restrita a moderadores.'
    : 'Entre com uma conta de moderador para acessar esta página.';

  return (
    <>
      <div className='moderation-header'>
        <h1 className='headline-lg'>Moderação de Ocorrências</h1>
        <p className='body-lg text-muted'>
          As ocorrências só aparecem no mapa e nos indicadores depois de
          aprovadas.
        </p>
      </div>

      {user?.isModerator && <ModerationPanel />}
      {!user?.isModerator && !isLoading && (
        <p className='form-notice' role='status'>
          {message}
        </p>
      )}
    </>
  );
}
