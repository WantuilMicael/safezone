import { useState } from 'react';
import {
  MdArrowForward,
  MdOutlineAddLocationAlt,
  MdOutlineAnalytics,
  MdOutlineGroups,
  MdOutlineLocalPolice,
  MdPercent,
} from 'react-icons/md';
import { Link } from 'react-router-dom';

import { useOccurrences } from '../../contexts/occurrences-context';
import EmergencyContacts from '../../components/EmergencyContacts';
import NewsCard from '../../components/NewsCard';
import OccurrenceMap from '../../components/OccurrenceMap';
import OccurrenceModal from '../../components/OccurrenceModal';
import StatCard from '../../components/StatCard';
import { STATE_POPULATION } from '../../data/statistics';
import { useNews } from '../../hooks/useNews';
import { formatNumber, formatPercent } from '../../utils/format';

import './Home.css';

const NO_VALUE = '—';
const NEWS_LIMIT = 3;

export default function Home() {
  const { statistics } = useOccurrences();
  const { news, message: newsMessage } = useNews(NEWS_LIMIT);
  const [isOccurrenceOpen, setIsOccurrenceOpen] = useState(false);

  return (
    <>
      <section className='motivation card' aria-labelledby='motivation-heading'>
        <div className='motivation-content'>
          <span className='motivation-icon'>
            <MdOutlineLocalPolice size={22} aria-hidden />
          </span>
          <div>
            <h1 id='motivation-heading' className='headline-md'>
              Motivação
            </h1>
            <p className='motivation-text text-muted'>
              O policiamento urbano é um instrumento fundamental para
              desenvolvimento de políticas públicas na área de Segurança
              Pública. O mapeamento da Mancha Criminal, em tempo real, imprime o
              instante da ocorrência, contextualizando-a e dando visão do
              comportamento deste evento social para possibilitar sua prevenção.
            </p>
          </div>
        </div>
        <button
          type='button'
          className='motivation-button button button--secondary label-lg'
          onClick={() => setIsOccurrenceOpen(true)}
        >
          <MdOutlineAddLocationAlt size={18} aria-hidden />
          Registrar Ocorrência
        </button>
      </section>

      <section className='home-section' aria-labelledby='map-heading'>
        <OccurrenceMap />
        <div className='card-grid'>
          <StatCard
            title='Total de registros'
            value={
              statistics ? formatNumber(statistics.totalOccurrences) : NO_VALUE
            }
            description={
              statistics
                ? `Ocorrências publicadas em ${statistics.year}`
                : 'Ocorrências publicadas no ano'
            }
            icon={MdOutlineAnalytics}
            color='secondary'
          />
          <StatCard
            title='População do estado do RJ'
            value={formatNumber(STATE_POPULATION)}
            description='Base demográfica estadual de referência'
            icon={MdOutlineGroups}
            color='primary'
          />
          <StatCard
            title='Eventos por habitantes (%)'
            value={
              statistics
                ? formatPercent(statistics.totalOccurrences / STATE_POPULATION)
                : NO_VALUE
            }
            description='Índice proporcional de incidência'
            icon={MdPercent}
            color='secondary'
          />
        </div>
      </section>

      <section className='home-section' aria-labelledby='emergency-heading'>
        <div>
          <h2 id='emergency-heading' className='headline-md'>
            Contatos de Emergência
          </h2>
          <p className='text-muted'>
            Em perigo, ligue 190. O registro no Safe Zone não aciona a polícia
            nem substitui o boletim de ocorrência.
          </p>
        </div>
        <EmergencyContacts />
      </section>

      <section className='home-section' aria-labelledby='news-heading'>
        <div className='home-section-header'>
          <div>
            <h2 id='news-heading' className='headline-md'>
              Notícias
            </h2>
            <p className='text-muted'>
              Acompanhe atualizações legislativas e operações de segurança
              pública no estado.
            </p>
          </div>
          <Link to='/noticias' className='arrow-link label-lg'>
            Ver todas
            <MdArrowForward size={16} aria-hidden />
          </Link>
        </div>
        {newsMessage && (
          <p className='text-muted' role='status'>
            {newsMessage}
          </p>
        )}
        <div className='card-grid'>
          {news.map((item, index) => (
            <NewsCard key={item.slug} item={item} highlighted={index === 0} />
          ))}
        </div>
      </section>

      {isOccurrenceOpen && (
        <OccurrenceModal onClose={() => setIsOccurrenceOpen(false)} />
      )}
    </>
  );
}
