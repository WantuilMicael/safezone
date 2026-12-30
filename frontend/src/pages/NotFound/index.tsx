import { Link } from 'react-router-dom';

import './NotFound.css';

export default function NotFound() {
  return (
    <section className='not-found card'>
      <h1 className='headline-lg'>Página não encontrada</h1>
      <p className='body-lg text-muted'>
        O endereço pode ter mudado ou estar incorreto.
      </p>
      <Link to='/' className='button label-lg'>
        Voltar ao início
      </Link>
    </section>
  );
}
