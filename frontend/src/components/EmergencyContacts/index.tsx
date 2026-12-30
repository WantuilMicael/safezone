import { MdOpenInNew, MdPhone } from 'react-icons/md';

import { EMERGENCY_CONTACTS } from '../../data/emergency-contacts';

import './EmergencyContacts.css';

export default function EmergencyContacts() {
  return (
    <ul className='emergency-contacts'>
      {EMERGENCY_CONTACTS.map(({ name, description, phone, dial, link }) => (
        <li key={name} className='emergency-contact card'>
          <h3 className='title-md'>{name}</h3>
          <a
            href={`tel:${dial}`}
            className='emergency-contact-phone mono-lg text-secondary'
            aria-label={`Ligar para ${name}: ${phone}`}
          >
            <MdPhone size={20} aria-hidden />
            {phone}
          </a>
          <p className='emergency-contact-description text-muted'>
            {description}
          </p>
          <a
            href={link.url}
            target='_blank'
            rel='noreferrer'
            className='emergency-contact-link label-lg'
          >
            {link.label}
            <MdOpenInNew size={14} aria-label='(abre em nova aba)' />
          </a>
        </li>
      ))}
    </ul>
  );
}
