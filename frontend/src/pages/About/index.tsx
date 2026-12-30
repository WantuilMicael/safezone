import {
  MdOutlinePolicy,
  MdOutlineVisibilityOff,
  MdSchedule,
} from 'react-icons/md';

import './About.css';

const PILLARS = [
  {
    icon: MdOutlineVisibilityOff,
    color: 'text-primary',
    title: 'Anonimato Garantido',
    text: 'Nenhum dado pessoal do cidadão é exposto nos marcadores públicos do mapa.',
  },
  {
    icon: MdSchedule,
    color: 'text-secondary',
    title: 'Visibilidade em Tempo Real',
    text: 'Ocorrências contextualizadas no instante em que acontecem para orientar trajetos.',
  },
  {
    icon: MdOutlinePolicy,
    color: 'text-primary',
    title: 'Subsídio a Políticas Públicas',
    text: 'Dados estruturados para apoiar decisões de policiamento preventivo e prevenção urbana.',
  },
];

export default function About() {
  return (
    <>
      <section className='about card'>
        <div className='about-text'>
          <h1 className='headline-lg'>Quem Somos</h1>
          <p className='body-lg text-muted'>
            Somos pessoas preocupadas com o crescimento e desenvolvimento da
            sociedade. Queremos entender este fenômeno social e como nossa
            interação digital possa ajudar neste processo. Pensamos em dar voz
            às vozes caladas pela opressão de grupos que trazem um novo conceito
            de poder (à margem da lei), e do próprio Estado que comete abusos,
            mas que também encontra meios de não ter ampla divulgação.
          </p>
          <p className='body-lg text-muted'>
            Este espaço é democrático e se vale da presunção de que a liberdade
            de expressão é um instrumento de construção e não um projeto de
            interesse particular ou de único grupo.
          </p>
        </div>
        <img
          src='/images/about-rio.webp'
          alt='Vista panorâmica do litoral do Rio de Janeiro'
          className='about-image'
          width={1376}
          height={768}
        />
      </section>

      <section className='card-grid' aria-label='Pilares da plataforma'>
        {PILLARS.map(({ icon: Icon, color, title, text }) => (
          <article key={title} className='about-pillar card'>
            <Icon size={22} className={color} aria-hidden />
            <h2 className='title-lg'>{title}</h2>
            <p className='text-muted'>{text}</p>
          </article>
        ))}
      </section>
    </>
  );
}
