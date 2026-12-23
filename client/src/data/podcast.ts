// Usado pela página /podcast e pelo HTML estático gerado no build (vite.config.ts).
export const podcastMeta = {
  title: 'Estúdio de Podcast em Catanduva | Mercavejo',
  description: 'Locação de estúdio de podcast profissional em Catanduva (R$ 500/hora) e produção completa com captação 4K, técnico de áudio e cortes para redes sociais.',
  canonicalPath: '/podcast',
};

export const podcastHeroImage = '/images/web/estudio-capa.webp';

export const faqItems = [
  { question: 'Quanto custa a locação do estúdio?', answer: 'A locação do estúdio custa R$ 500 por hora e inclui cenário, iluminação profissional, até quatro microfones, acompanhamento técnico de áudio, gravação em 4K e entrega dos arquivos brutos.' },
  { question: 'Quantas pessoas podem participar da gravação?', answer: 'O estúdio comporta até quatro participantes com microfones individuais, mantendo uma estrutura confortável para conversas, entrevistas e mesas de podcast.' },
  { question: 'Vocês fazem a edição e os cortes?', answer: 'Sim. Na Produção Completa, cuidamos da edição do episódio, tratamento de áudio e cor, criação de capas e cortes para redes sociais.' },
  { question: 'Quem escolhe os melhores momentos para os cortes?', answer: 'A seleção dos momentos é feita por você. Depois, nossa equipe transforma os trechos escolhidos em cortes verticais prontos para publicar.' },
  { question: 'Como faço para agendar?', answer: 'Clique em Solicitar Orçamento, informe o formato desejado e nossa equipe retorna pelo WhatsApp para confirmar disponibilidade e próximos passos.' },
];

export const podcastFaqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqItems.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: { '@type': 'Answer', text: item.answer },
  })),
};
