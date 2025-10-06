import { Profession } from '../types';

export const specialists = [
    { 
        name: 'Traffy',
        slug: 'traffy',
        title: 'Especialista em Tráfego Pago', 
        imageUrl: 'https://rmjconcept.com/equipe/media%20(4).mp4', 
        bannerUrl: 'https://rmjconcept.com/banneranimado/5.mp4',
        categories: ['Anúncios'],
        description: 'Responsável por criar, configurar e otimizar anúncios pagos no Google Ads e Meta Ads (Facebook/Instagram).',
        contributions: ['Campanhas de anúncios', 'Estratégia de mídia paga', 'Segmentação de público']
    },
    { 
        name: 'Soci',
        slug: 'soci',
        title: 'Social Media / Gerente de Redes Sociais', 
        imageUrl: 'https://rmjconcept.com/equipe/media%20(5).mp4', 
        bannerUrl: 'https://rmjconcept.com/banneranimado/7.mp4',
        categories: ['Redes Sociais'],
        description: 'Planeja, cria e gerencia conteúdo para redes sociais.',
        contributions: ['Agendamento de posts', 'Estratégias de engajamento', 'Interação com o público']
    },
    { 
        name: 'Copya',
        slug: 'copya',
        title: 'Copywriter', 
        imageUrl: 'https://rmjconcept.com/equipe/media%20(12).mp4', 
        bannerUrl: 'https://rmjconcept.com/banneranimado/3.mp4',
        categories: ['Conteúdo de Texto'],
        description: 'Especialista em escrita persuasiva, cria textos que convertem.',
        contributions: ['Textos de anúncios', 'Conteúdo para landing pages', 'Slogans, descrições e postagens']
    },
    { 
        name: 'Pixy',
        slug: 'pixy',
        title: 'Designer Gráfico', 
        imageUrl: 'https://rmjconcept.com/equipe/media%20(11).mp4', 
        bannerUrl: 'https://rmjconcept.com/banneranimado/8.mp4',
        categories: ['Conteúdo Visual'],
        description: 'Cria imagens, banners, estampas e materiais visuais para campanhas e identidade visual.',
        contributions: ['Posts visuais', 'Capas, cartões, etiquetas, etc.', 'Materiais impressos e digitais']
    },
    { 
        name: 'Vidy',
        slug: 'vidy',
        title: 'Editor de Vídeo / Criador de Conteúdo Audiovisual', 
        imageUrl: 'https://rmjconcept.com/equipe/media%20(10).mp4', 
        bannerUrl: 'https://rmjconcept.com/banneranimado/4.mp4',
        categories: ['Conteúdo Visual', 'Studio do Som'],
        description: 'Trabalha com edição de vídeos, música, GIFs e locuções.',
        contributions: ['Vídeos para redes sociais', 'Locuções com IA', 'Edição e remixagem de vídeo']
    },
    { 
        name: 'Beatty',
        slug: 'beatty',
        title: 'Especialista em Branding / Identidade Visual', 
        imageUrl: 'https://rmjconcept.com/equipe/media%20(9).mp4', 
        bannerUrl: 'https://rmjconcept.com/banneranimado/2.mp4',
        categories: ['Identidade Visual'],
        description: 'Cuida da marca como um todo, da logo ao tom de voz.',
        contributions: ['Logotipo', 'Mascotes e avatares', 'Assinaturas visuais consistentes']
    },
    { 
        name: 'Promy',
        slug: 'promy',
        title: 'Especialista Corporativo / Design para Impressos e PDV', 
        imageUrl: 'https://rmjconcept.com/equipe/media%20(8).mp4', 
        bannerUrl: 'https://rmjconcept.com/banneranimado/1.mp4',
        categories: ['Marketing e Eventos', 'Papelaria'],
        description: 'Foca em materiais institucionais e promocionais físicos.',
        contributions: ['Cartões, flyers, cardápios', 'Material para PDV (ponto de venda)', 'Papelaria corporativa']
    },
    { 
        name: 'Arqui',
        slug: 'arqui',
        title: 'Designer de Interiores / Experiências Visuais', 
        imageUrl: 'https://rmjconcept.com/equipe/media%20(7).mp4', 
        bannerUrl: 'https://rmjconcept.com/banneranimado/6.mp4',
        categories: ['Design de Ambientes', 'Design e Mockups'],
        description: 'Especialista em design de espaços, mockups, e aplicações visuais.',
        contributions: ['Design de interiores', 'Apresentações realistas (mockups)', 'Ambientes virtuais']
    },
    { 
        name: 'Kidy',
        slug: 'kidy',
        title: 'Criador de Conteúdo Infantil', 
        imageUrl: 'https://rmjconcept.com/equipe/media%20(6).mp4', 
        bannerUrl: 'https',
    }
];

// FIX: Added missing 'professions' export to resolve import errors.
export const professions: Profession[] = [
  {
    name: 'Advogado',
    slug: 'advogado',
    icon: 'fa-gavel',
    description: 'Ferramentas de IA para advogados e escritórios de advocacia que buscam otimizar seu marketing, criar conteúdo profissional e fortalecer sua presença online.',
    color: 'bg-gray-700',
    tools: [
      { name: 'Gerador de Site Completo', icon: 'fas fa-globe-americas', description: 'Crie um site profissional para o seu escritório em minutos.' },
      { name: 'Gerador de Contratos com IA', icon: 'fas fa-file-signature', description: 'Gere rascunhos de contratos de prestação de serviço.' },
      { name: 'Assistente de Pesquisa IA', icon: 'fas fa-search', description: 'Pesquise jurisprudência e artigos legais atualizados.' },
      { name: 'Gerador de Logomarca', icon: 'fas fa-gem', description: 'Desenvolva uma identidade visual forte para o seu escritório.' },
    ],
    useCases: [
      { title: 'Criação de Site Institucional', description: 'Gere um site completo para apresentar seu escritório, áreas de atuação e equipe.' },
      { title: 'Marketing de Conteúdo', description: 'Use o Editor Mágico para escrever artigos sobre temas jurídicos e posicionar-se como autoridade.' },
      { title: 'Identidade Visual', description: 'Crie um logotipo, papel timbrado e cartões de visita para uma imagem profissional consistente.' },
      { title: 'Gestão de Redes Sociais', description: 'Planeje e agende posts com o Calendário de Conteúdo para manter uma presença online ativa.' },
    ],
  },
  {
    name: 'Arquiteto',
    slug: 'arquiteto',
    icon: 'fa-drafting-compass',
    description: 'Ferramentas de IA para arquitetos e estúdios de design que desejam visualizar projetos, criar apresentações impactantes e gerir seu marketing.',
    color: 'bg-stone-600',
    tools: [
      { name: 'Designer de Interiores com IA', icon: 'fas fa-couch', description: 'Transforme esboços e fotos em visualizações realistas de ambientes.' },
      { name: 'Gerador de Slides de Apresentação', icon: 'fas fa-file-powerpoint', description: 'Crie apresentações de projetos visualmente impressionantes para clientes.' },
      { name: 'Gerador de Site Completo', icon: 'fas fa-globe-americas', description: 'Desenvolva um portfólio online para exibir seus melhores projetos.' },
      { name: 'Gerador de Mockups com IA', icon: 'fas fa-tshirt', description: 'Crie mockups para visualizar materiais de marca aplicados.' },
    ],
    useCases: [
      { title: 'Visualização de Projetos', description: 'Use o Designer de Interiores para gerar renders realistas de seus projetos a partir de fotos ou plantas baixas.' },
      { title: 'Apresentações para Clientes', description: 'Crie slides de alta qualidade para apresentar conceitos, plantas e renders de forma profissional.' },
      { title: 'Portfólio Online', description: 'Gere um site completo para exibir seus projetos concluídos e atrair novos clientes.' },
      { title: 'Marketing nas Redes Sociais', description: 'Crie e agende posts visuais dos seus projetos para o Instagram e Pinterest.' },
    ],
  },
  {
    name: 'Médico',
    slug: 'medico',
    icon: 'fa-user-md',
    description: 'Ferramentas de IA para médicos e clínicas que precisam fortalecer sua presença digital, comunicar-se com pacientes e criar materiais informativos.',
    color: 'bg-cyan-700',
    tools: [
      { name: 'Gerador de Site Completo', icon: 'fas fa-globe-americas', description: 'Crie um site para sua clínica com informações sobre serviços e agendamentos.' },
      { name: 'Editor de Texto Mágico', icon: 'fas fa-wand-magic-sparkles', description: 'Escreva artigos informativos e posts para redes sociais sobre saúde e bem-estar.' },
      { name: 'Gerador de Slides de Apresentação', icon: 'fas fa-file-powerpoint', description: 'Prepare apresentações para congressos ou aulas.' },
      { name: 'Gerador de Papel Timbrado', icon: 'fas fa-file-invoice', description: 'Crie receitas e documentos com uma identidade visual profissional.' },
    ],
    useCases: [
      { title: 'Presença Online Profissional', description: 'Gere um site para sua clínica, com informações sobre sua especialidade, equipe e agendamento de consultas.' },
      { title: 'Educação de Pacientes', description: 'Crie posts e artigos para redes sociais sobre dicas de saúde, prevenção de doenças e tratamentos.' },
      { title: 'Material Institucional', description: 'Desenvolva uma identidade visual com logotipo, papel timbrado e pastas para uma imagem de confiança.' },
      { title: 'Apresentações Acadêmicas', description: 'Utilize o gerador de slides para criar apresentações claras e profissionais para eventos médicos.' },
    ],
  },
  {
    name: 'Fotógrafo',
    slug: 'fotografo',
    icon: 'fa-camera-retro',
    description: 'Ferramentas de IA para fotógrafos que desejam editar imagens, criar um portfólio online e gerir seu marketing de forma eficiente.',
    color: 'bg-gray-500',
    tools: [
      { name: 'Estúdio Criativo', icon: 'fas fa-magic-wand-sparkles', description: 'Edite fotos, remova fundos e objetos, e melhore a qualidade das suas imagens.' },
      { name: 'Gerador de Site Completo', icon: 'fas fa-globe-americas', description: 'Crie um portfólio online deslumbrante para exibir seu trabalho.' },
      { name: 'Gerador de Contratos com IA', icon: 'fas fa-file-signature', description: 'Gere rascunhos de contratos para sessões de fotos e eventos.' },
      { name: 'Gerador de Artes para Redes Sociais', icon: 'fas fa-share-nodes', description: 'Crie posts para divulgar seu trabalho no Instagram, Pinterest e outras redes.' },
    ],
    useCases: [
      { title: 'Edição de Imagens', description: 'Use as ferramentas do Estúdio Criativo para retoques finos, remoção de objetos indesejados e melhoria de imagem.' },
      { title: 'Portfólio Online', description: 'Gere um site elegante para exibir suas melhores fotografias e atrair clientes.' },
      { title: 'Propostas e Contratos', description: 'Crie propostas visuais e rascunhos de contrato de forma rápida e profissional.' },
      { title: 'Divulgação do Trabalho', description: 'Agende posts com suas fotos nas redes sociais para manter seu público engajado.' },
    ],
  },
  {
    name: 'Chef de Cozinha',
    slug: 'chef-de-cozinha',
    icon: 'fa-utensils',
    description: 'Ferramentas de IA para chefs, restaurantes e negócios de alimentação que precisam de um marketing apetitoso e uma identidade visual forte.',
    color: 'bg-red-600',
    tools: [
      { name: 'Gerador de Cardápios', icon: 'fas fa-utensils', description: 'Crie cardápios visualmente atraentes para seu restaurante ou evento.' },
      { name: 'Gerador de Artes para Redes Sociais', icon: 'fas fa-share-nodes', description: 'Produza posts de dar água na boca para o Instagram e Facebook.' },
      { name: 'Gerador de Logomarca', icon: 'fas fa-gem', description: 'Desenvolva um logotipo e identidade visual para o seu negócio gastronômico.' },
      { name: 'Gerador de Site Completo', icon: 'fas fa-globe-americas', description: 'Crie um site para seu restaurante com cardápio, fotos e sistema de reservas.' },
    ],
    useCases: [
      { title: 'Criação de Cardápios', description: 'Gere designs de cardápio profissionais e temáticos para seu estabelecimento.' },
      { title: 'Marketing no Instagram', description: 'Crie e agende posts com fotos e descrições dos seus pratos para atrair clientes.' },
      { title: 'Identidade do Restaurante', description: 'Desenvolva um logotipo, paleta de cores e estilo visual que representem sua cozinha.' },
      { title: 'Site e Reservas', description: 'Gere um site completo com galeria de fotos, cardápio online e informações de contato.' },
    ],
  },
  {
    name: 'Corretor de Imóveis',
    slug: 'corretor-de-imoveis',
    icon: 'fa-home',
    description: 'Ferramentas de IA para corretores e imobiliárias que buscam criar anúncios atrativos, gerir redes sociais e se destacar no mercado.',
    color: 'bg-teal-700',
    tools: [
      { name: 'Gerador de Anúncios para Meta', icon: 'fab fa-meta', description: 'Crie anúncios de imóveis para Facebook e Instagram que geram leads.' },
      { name: 'Gerador de Site Completo', icon: 'fas fa-globe-americas', description: 'Crie um site para sua imobiliária ou para um imóvel específico.' },
      { name: 'Editor de Texto Mágico', icon: 'fas fa-wand-magic-sparkles', description: 'Escreva descrições de imóveis persuasivas e atraentes.' },
      { name: 'Designer de Interiores com IA', icon: 'fas fa-couch', description: 'Gere visualizações de como um imóvel pode ser decorado (home staging virtual).' },
    ],
    useCases: [
      { title: 'Anúncios de Imóveis', description: 'Crie campanhas de anúncios segmentadas para captar compradores e vendedores.' },
      { title: 'Descrições Atraentes', description: 'Use a IA para gerar textos que destacam os melhores atributos de um imóvel.' },
      { title: 'Home Staging Virtual', description: 'Transforme fotos de imóveis vazios em ambientes decorados para encantar potenciais compradores.' },
      { title: 'Landing Page do Imóvel', description: 'Crie uma página exclusiva para um lançamento ou imóvel de destaque, com fotos, informações e formulário de contato.' },
    ],
  },
];
