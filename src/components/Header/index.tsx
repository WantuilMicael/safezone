import { useState } from 'react';
import { FaRegUser } from 'react-icons/fa';
import { Link } from 'react-router-dom';

import LoginModal from '../LoginModal';

import './Header.css';

export default function Header() {
  const [isLoginOpen, setIsLoginOpen] = useState(false);

  return (
    <nav className='navbar'>
      <div className='navbar-left'>
        <img src='/logo.png' alt='Logo' className='navbar-logo' />
        <ul className='nav-links'>
          <li>
            <Link to='/'>Início</Link>
          </li>
          <li>
            <Link to='/noticias'>Notícias</Link>
          </li>
          <li>
            <Link to='/quemsomos'>Quem Somos</Link>
          </li>
          <li>
            <Link to='/faleconosco'>Fale Conosco</Link>
          </li>
        </ul>
      </div>
      <button className='login-button' onClick={() => setIsLoginOpen(true)}>
        <FaRegUser className='user-icon' /> Entrar
      </button>

      {isLoginOpen && <LoginModal onClose={() => setIsLoginOpen(false)} />}
    </nav>
  );
}
