import type { IconType } from 'react-icons';

import './StatCard.css';

interface StatCardProps {
  title: string;
  value: string;
  description: string;
  icon: IconType;
  color: 'primary' | 'secondary';
}

export default function StatCard({
  title,
  value,
  description,
  icon: Icon,
  color,
}: StatCardProps) {
  return (
    <article className='stat-card card'>
      <header className='stat-card-header'>
        <h3 className='stat-card-title label-md text-muted'>{title}</h3>
        <Icon size={18} className={`text-${color}`} aria-hidden />
      </header>
      <div>
        <p className={`mono-lg text-${color}`}>{value}</p>
        <p className='stat-card-description text-muted'>{description}</p>
      </div>
    </article>
  );
}
