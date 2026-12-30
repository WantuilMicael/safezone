import { Link } from 'react-router-dom';

import './Footer.css';

export default function Footer() {
  return (
    <footer className='footer'>
      <div className='footer-content'>
        <div>
          <span className='headline-md'>Safe Zone</span>
          <nav aria-label='Links institucionais' className='footer-links'>
            <Link to='/quemsomos'>Quem Somos</Link>
            <Link to='/noticias'>Publicações</Link>
            <Link to='/faleconosco'>Fale Conosco</Link>
            <Link to='/quemsomos'>Apoio</Link>
          </nav>
        </div>
        <div className='footer-about'>
          <p>
            Esta é uma iniciativa de promoção do desenvolvimento da sociedade no
            combate ao crime, dando visibilidade a estes eventos sociais não
            observados pelas autoridades de forma mais célere e abrangente.
            Buscamos sempre subsidiar as políticas públicas, garantindo o
            anonimato dos contribuintes e compartilhando as informações depois
            de analisadas.
          </p>
          <p className='label-sm'>
            © 2024 Safe Zone — Mapeamento Colaborativo de Segurança Pública
          </p>
        </div>
      </div>
    </footer>
  );
}
