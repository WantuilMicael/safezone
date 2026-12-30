import { MdArrowForward } from 'react-icons/md';
import { Link } from 'react-router-dom';

import type { NewsItem } from '../../services/news';

import './NewsCard.css';

interface NewsCardProps {
  item: NewsItem;
  highlighted: boolean;
}

export default function NewsCard({ item, highlighted }: NewsCardProps) {
  return (
    <article className='news-card card'>
      <img
        src={item.imageUrl}
        alt={item.imageAlt}
        className='news-card-image'
        width={800}
        height={447}
        loading='lazy'
      />
      <div className='news-card-content'>
        <header>
          <span
            className={`badge label-sm ${highlighted ? 'badge--secondary' : ''}`}
          >
            {item.category}
          </span>
          <h3 className='news-card-title title-lg'>{item.title}</h3>
        </header>
        <p className='news-card-summary text-muted'>{item.summary}</p>
        <Link
          to='/noticias'
          className='arrow-link label-lg'
          aria-label={`Ler matéria completa: ${item.title}`}
        >
          Ler matéria completa
          <MdArrowForward size={16} aria-hidden />
        </Link>
      </div>
    </article>
  );
}
