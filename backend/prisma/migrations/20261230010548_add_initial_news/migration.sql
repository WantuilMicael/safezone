-- News shown by the site before the API existed
INSERT INTO "news" ("id", "slug", "category", "title", "summary", "content", "image_url", "image_alt", "published_at", "updated_at") VALUES
  (
    gen_random_uuid(),
    'lei-contra-arrastoes',
    'Legislação',
    'Aprovada lei 4.986 contra arrastões',
    'A Câmara dos Deputados aprovou em sessão extraordinária a lei que versa sobre a tipificação de crime de arrastão no Rio de Janeiro.',
    'A Câmara dos Deputados aprovou ontem a lei 4.986 em sessão extraordinária, que versa sobre a tipificação de crime de arrastão, ocorridos no Estado do Rio de Janeiro.' || E'\n\n' ||
    'A medida busca dar maior celeridade às denúncias registradas em vias expressas e subsidiar ações preventivas integradas entre forças policiais e monitoramento urbano.',
    '/images/news-law.webp',
    'Sessão extraordinária na Câmara dos Deputados',
    '2024-04-26',
    CURRENT_TIMESTAMP
  ),
  (
    gen_random_uuid(),
    'recordes-lei-seca',
    'Fiscalização',
    'A lei seca tem recordes de apreensões de veículos em 2023',
    'Operações integradas em corredores viários ampliaram a retenção de veículos irregulares e reduziram sinistros graves.',
    'As blitze realizadas em pontos estratégicos da Região Metropolitana e do Leste Fluminense registraram aumento expressivo nas abordagens preventivas ao longo de 2023.' || E'\n\n' ||
    'O cruzamento de dados de fiscalização viária com registros colaborativos contribuiu para a redução de acidentes graves e recuperação de automóveis com registro de roubo.',
    '/images/news-traffic-stop.webp',
    'Operação Lei Seca em via urbana do Rio de Janeiro',
    '2024-03-14',
    CURRENT_TIMESTAMP
  ),
  (
    gen_random_uuid(),
    'consulta-veiculos',
    'Utilidade Pública',
    'Consultar veículos apreendidos e recuperados',
    'Acesse o guia oficial para localizar automóveis recuperados em ações policiais e agilizar a restituição.',
    'Cidadãos que tiveram veículos furtados ou roubados podem consultar os pátios oficiais por meio da placa ou número de chassi para agilizar o processo de devolução.' || E'\n\n' ||
    'Manter o boletim de ocorrência atualizado e registrar o local exato no Safe Zone ajuda outras pessoas a evitarem trechos de risco recorrente.',
    '/images/news-impound-lot.webp',
    'Pátio de veículos apreendidos e recuperados',
    '2024-02-02',
    CURRENT_TIMESTAMP
  )
ON CONFLICT ("slug") DO NOTHING;
