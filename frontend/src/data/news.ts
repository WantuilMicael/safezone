export interface NewsItem {
  id: string;
  category: string;
  highlighted: boolean;
  date: string;
  title: string;
  summary: string;
  paragraphs: string[];
  image: string;
  imageAlt: string;
}

export const news: NewsItem[] = [
  {
    id: 'lei-contra-arrastoes',
    category: 'Legislação',
    highlighted: true,
    date: '26/04/2024',
    title: 'Aprovada lei 4.986 contra arrastões',
    summary:
      'A Câmara dos Deputados aprovou em sessão extraordinária a lei que versa sobre a tipificação de crime de arrastão no Rio de Janeiro.',
    paragraphs: [
      'A Câmara dos Deputados aprovou ontem a lei 4.986 em sessão extraordinária, que versa sobre a tipificação de crime de arrastão, ocorridos no Estado do Rio de Janeiro.',
      'A medida busca dar maior celeridade às denúncias registradas em vias expressas e subsidiar ações preventivas integradas entre forças policiais e monitoramento urbano.',
    ],
    image: '/images/news-law.webp',
    imageAlt: 'Sessão extraordinária na Câmara dos Deputados',
  },
  {
    id: 'recordes-lei-seca',
    category: 'Fiscalização',
    highlighted: false,
    date: '14/03/2024',
    title: 'A lei seca tem recordes de apreensões de veículos em 2023',
    summary:
      'Operações integradas em corredores viários ampliaram a retenção de veículos irregulares e reduziram sinistros graves.',
    paragraphs: [
      'As blitze realizadas em pontos estratégicos da Região Metropolitana e do Leste Fluminense registraram aumento expressivo nas abordagens preventivas ao longo de 2023.',
      'O cruzamento de dados de fiscalização viária com registros colaborativos contribuiu para a redução de acidentes graves e recuperação de automóveis com registro de roubo.',
    ],
    image: '/images/news-traffic-stop.webp',
    imageAlt: 'Operação Lei Seca em via urbana do Rio de Janeiro',
  },
  {
    id: 'consulta-veiculos',
    category: 'Utilidade Pública',
    highlighted: false,
    date: '02/02/2024',
    title: 'Consultar veículos apreendidos e recuperados',
    summary:
      'Acesse o guia oficial para localizar automóveis recuperados em ações policiais e agilizar a restituição.',
    paragraphs: [
      'Cidadãos que tiveram veículos furtados ou roubados podem consultar os pátios oficiais por meio da placa ou número de chassi para agilizar o processo de devolução.',
      'Manter o boletim de ocorrência atualizado e registrar o local exato no Safe Zone ajuda outras pessoas a evitarem trechos de risco recorrente.',
    ],
    image: '/images/news-impound-lot.webp',
    imageAlt: 'Pátio de veículos apreendidos e recuperados',
  },
];
