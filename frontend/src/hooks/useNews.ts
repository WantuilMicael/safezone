import { useEffect, useState } from 'react';

import { getErrorMessage } from '../services/api';
import { getNews, type NewsItem } from '../services/news';

interface NewsState {
  news: NewsItem[];
  /** Text to show in place of the news, or null when there are news. */
  message: string | null;
}

export function useNews(limit?: number): NewsState {
  const [state, setState] = useState<NewsState>({
    news: [],
    message: 'Carregando notícias...',
  });

  useEffect(() => {
    let isActive = true;

    getNews(limit)
      .then((news) => ({
        news,
        message: news.length > 0 ? null : 'Nenhuma notícia publicada.',
      }))
      .catch((error) => ({ news: [], message: getErrorMessage(error) }))
      .then((newState) => {
        if (isActive) {
          setState(newState);
        }
      });

    return () => {
      isActive = false;
    };
  }, [limit]);

  return state;
}
