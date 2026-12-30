import { useState } from 'react';
import { MdClose, MdMenu, MdPersonOutline } from 'react-icons/md';
import { Link, NavLink } from 'react-router-dom';

import { useAuth } from '../../contexts/auth-context';
import { useOccurrences } from '../../contexts/occurrences-context';
import { formatNumber } from '../../utils/format';
import LoginModal from '../LoginModal';
import UserMenu from '../UserMenu';

import './Header.css';

const NAV_LINKS = [
  { to: '/', label: 'Início' },
  { to: '/noticias', label: 'Notícias' },
  { to: '/quemsomos', label: 'Quem Somos' },
  { to: '/faleconosco', label: 'Fale Conosco' },
];
const MODERATOR_LINKS = [
  ...NAV_LINKS,
  { to: '/moderacao', label: 'Moderação' },
];

export default function Header() {
  const { user, isLoading } = useAuth();
  const { statistics } = useOccurrences();
  const isModerator = user?.isModerator ?? false;
  const links = isModerator ? MODERATOR_LINKS : NAV_LINKS;
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className={isModerator ? 'header header--moderator' : 'header'}>
      <div className='header-content'>
        <Link to='/' className='header-brand'>
          <img src='/logo.png' alt='' width={44} height={44} />
          <span>
            <span className='header-name'>Safe Zone</span>
            <span className='header-tagline label-sm'>Segurança Urbana</span>
          </span>
        </Link>

        <nav
          id='main-navigation'
          aria-label='Navegação principal'
          className={isMenuOpen ? 'header-nav header-nav--open' : 'header-nav'}
        >
          {links.map(({ to, label }) => (
            <NavLink key={to} to={to} className='header-link label-lg'>
              {label}
            </NavLink>
          ))}
        </nav>

        <div className='header-actions'>
          {statistics && (
            <div className='header-counter'>
              <span className='label-md'>Registros em {statistics.year}</span>
              <span className='header-counter-value mono-sm'>
                {formatNumber(statistics.totalOccurrences)}
              </span>
            </div>
          )}
          {user && <UserMenu user={user} />}
          {!user && !isLoading && (
            <button
              type='button'
              className='button label-lg'
              onClick={() => setIsLoginOpen(true)}
            >
              <MdPersonOutline size={16} aria-hidden />
              Entrar
            </button>
          )}
          <button
            type='button'
            className='header-menu-button'
            aria-label={isMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={isMenuOpen}
            aria-controls='main-navigation'
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <MdClose size={24} /> : <MdMenu size={24} />}
          </button>
        </div>
      </div>

      {isLoginOpen && <LoginModal onClose={() => setIsLoginOpen(false)} />}
    </header>
  );
}
