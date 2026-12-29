import { MdArrowBack } from 'react-icons/md';
import { Link } from 'react-router-dom';

import { news } from '../../data/news';

import './News.css';

export default function News() {
  return (
    <>
      <div className='news-header'>
        <div>
          <h1 className='headline-lg'>Notícias</h1>
          <p className='news-subtitle body-lg text-muted'>
            Publicações, legislação e balanços de segurança pública no Estado do
            Rio de Janeiro.
          </p>
        </div>
        <Link to='/' className='news-back button button--outline label-lg'>
          <MdArrowBack size={16} aria-hidden />
          Voltar ao mapa
        </Link>
      </div>

      <div className='news-list'>
        {news.map((item) => (
          <article key={item.id} className='news-article card'>
            <div className='news-article-content'>
              <div className='news-article-meta'>
                <span
                  className={`badge label-sm ${item.highlighted ? 'badge--secondary' : ''}`}
                >
                  {item.category}
                </span>
                <span className='mono-sm text-muted'>{item.date}</span>
              </div>
              <h2 className='news-article-title headline-md'>{item.title}</h2>
              {item.paragraphs.map((paragraph) => (
                <p key={paragraph} className='news-article-text text-muted'>
                  {paragraph}
                </p>
              ))}
              <Link
                to='/'
                className='news-article-button button button--secondary label-md'
              >
                Ver ocorrências relacionadas
              </Link>
            </div>
            <img
              src={item.image}
              alt={item.imageAlt}
              className='news-article-image'
              width={800}
              height={447}
            />
          </article>
        ))}
      </div>
    </>
  );
}
