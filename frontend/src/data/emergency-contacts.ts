export interface EmergencyContact {
  name: string;
  description: string;
  /** Number as shown to the visitor. */
  phone: string;
  /** Number as dialed by the phone, without spaces. */
  dial: string;
  link: { label: string; url: string };
}

/**
 * Checked on December 30, 2026 on the pages of each institution. Before
 * changing a number, confirm it with an official source.
 */
export const EMERGENCY_CONTACTS: EmergencyContact[] = [
  {
    name: 'Polícia Militar',
    description: 'Emergência: crime em andamento ou risco imediato.',
    phone: '190',
    dial: '190',
    link: { label: 'Site da Polícia Militar', url: 'https://sepm.rj.gov.br/' },
  },
  {
    name: 'Polícia Civil',
    description: 'Informações e denúncias. Alguns registros são feitos online.',
    phone: '197',
    dial: '197',
    link: {
      label: 'Delegacia Online',
      url: 'https://delegaciaonline.pcivil.rj.gov.br/',
    },
  },
  {
    name: 'Polícia Rodoviária Federal',
    description: 'Emergências e denúncias em rodovias federais.',
    phone: '191',
    dial: '191',
    link: {
      label: 'Site da PRF',
      url: 'https://www.gov.br/prf/pt-br',
    },
  },
  {
    name: 'Polícia Federal',
    description: 'Superintendência no Rio. Não é número de emergência.',
    phone: '(21) 2203-4000',
    dial: '+552122034000',
    link: {
      label: 'Comunicar crime federal',
      url: 'https://www.gov.br/pf/pt-br/canais_atendimento/comunicacao-de-crimes',
    },
  },
  {
    name: 'Disque Denúncia',
    description:
      'Denúncia anônima. Fora da Região Metropolitana: 0300 253 1177.',
    phone: '(21) 2253-1177',
    dial: '+552122531177',
    link: {
      label: 'Site do Disque Denúncia',
      url: 'https://disquedenuncia.org.br/',
    },
  },
];
