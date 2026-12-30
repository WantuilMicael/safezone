import { MdArrowBack } from 'react-icons/md';
import { Link } from 'react-router-dom';

import { useNews } from '../../hooks/useNews';
import { formatDate } from '../../utils/format';

import './News.css';

export default function News() {
  const { news, message } = useNews();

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

      {message && (
        <p className='text-muted' role='status'>
          {message}
        </p>
      )}

      <div className='news-list'>
        {news.map((item, index) => (
          <article key={item.slug} className='news-article card'>
            <div className='news-article-content'>
              <div className='news-article-meta'>
                <span
                  className={`badge label-sm ${index === 0 ? 'badge--secondary' : ''}`}
                >
                  {item.category}
                </span>
                <span className='mono-sm text-muted'>
                  {formatDate(item.publishedAt)}
                </span>
              </div>
              <h2 className='news-article-title headline-md'>{item.title}</h2>
              {item.content.split(/\n{2,}/).map((paragraph) => (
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
              src={item.imageUrl}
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
