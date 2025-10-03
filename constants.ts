import { Testimonial, PricingPlan, Banner, StudioTool, Page, FaqItem, BriefingData } from './types';

export const testimonials: Testimonial[] = [
    {
        quote: "Economizamos 80% do tempo criando conteúdo. Agora focamos na estratégia, não na execução.",
        author: "Ana Costa",
        title: "Freelancer de Marketing",
        avatar: "https://i.pravatar.cc/60?img=1",
    },
    {
        quote: "A geração de vídeos é incrível. Criamos anúncios em vídeo para as nossas campanhas em minutos, algo que antes demorava dias.",
        author: "João Martins",
        title: "Gestor de E-commerce",
        avatar: "https://i.pravatar.cc/60?img=2",
    },
    {
        quote: "Como agência, a Publixy tornou-se a nossa arma secreta. Entregamos mais valor aos nossos clientes em menos tempo.",
        author: "Sofia Bernardes",
        title: "CEO, Agência Criativa",
        avatar: "https://i.pravatar.cc/60?img=3",
    },
];

export const pricingPlans: PricingPlan[] = [
    {
        name: "Iniciante",
        description: "Perfeito para começar e para pequenos negócios",
        price: "99",
        period: "/mês",
        features: [
            "Criações Ilimitadas de Imagens",
            "10 Vídeos por Mês",
            "1 Landing Page",
            "Suporte por E-mail",
        ],
        isPopular: false,
        ctaLink: "#",
        availability: "Vagas limitadas",
        ctaText: "Comprar Agora"
    },
    {
        name: "Profissional",
        description: "Ideal para profissionais e empresas em crescimento",
        price: "199",
        period: "/mês",
        features: [
            "Tudo do plano Iniciante",
            "Vídeos Ilimitados",
            "Landing Pages Ilimitadas",
            "Agendamento de Posts",
            "Suporte Prioritário",
        ],
        isPopular: true,
        ctaLink: "#",
        availability: "Mais popular",
        ctaText: "Comprar Agora"
    },
    {
        name: "Agência",
        description: "A solução completa para agências e grandes equipas",
        price: "399",
        period: "/mês",
        features: [
            "Tudo do plano Profissional",
            "Gestão de Múltiplos Clientes",
            "Relatórios Personalizados",
            "Suporte Prioritário 24/7",
        ],
        isPopular: false,
        ctaLink: "#",
        availability: "Restam poucas vagas",
        ctaText: "Comprar Agora"
    }
];

export const BANNERS: Banner[] = [
    { 
        id: 'banner-ai-ads', 
        type: 'image', 
        src: 'https://images.unsplash.com/photo-1557804506-669a6rysipixy.png', 
        title: "Criativos de Anúncios em Segundos", 
        text: "Deixe a nossa IA desenhar anúncios de alta conversão para Meta. Poupe tempo, maximize o ROI." 
    },
    { 
        id: 'banner-video', 
        type: 'image', 
        src: 'https://images.unsplash.com/photo-1574717521952-9242a7d45ebd?q=80&w=1974&auto=format&fit=crop', 
        title: "Vídeos que Cativam, Sem Esforço", 
        text: "Transforme texto em vídeos dinâmicos para redes sociais. A nossa IA faz o trabalho pesado por si." 
    },
];

export const FAQ_DATA: FaqItem[] = [
    {
        question: "O que é a Publixy?",
        answer: "A Publixy é um estúdio digital completo que cria anúncios, vídeos, logos, artes sociais, landing pages e muito mais em poucos cliques, economizando tempo e dinheiro."
    },
    {
        question: "Preciso ser designer ou ter experiência em marketing para usar?",
        answer: "Não! A Publixy foi feita para qualquer pessoa. Basta escolher o que deseja criar e deixar que a plataforma faça o trabalho pesado."
    },
    {
        question: "A Publixy substitui uma agência?",
        answer: "Sim. O que uma agência inteira levaria dias ou semanas para entregar, a Publixy entrega em minutos, por um custo muito menor."
    },
    {
        question: "Funciona em celular ou só no computador?",
        answer: "Funciona em ambos. Você pode criar diretamente do seu celular, tablet ou computador."
    },
    {
        question: "Posso usar para minha empresa, mesmo sendo pequena?",
        answer: "Claro! A Publixy é ideal tanto para autônomos, pequenos negócios quanto para grandes empresas e agências."
    },
    {
        question: "Posso cancelar meu plano quando quiser?",
        answer: "Sim. Você pode cancelar a qualquer momento, sem burocracia."
    },
    {
        question: "Os conteúdos criados são meus?",
        answer: "Sim. Todo material gerado pela Publixy é de uso livre do cliente, sem limitações."
    },
    {
        question: "E se eu precisar de suporte?",
        answer: "Temos suporte especializado pronto para ajudar, além de tutoriais e guias práticos dentro da plataforma."
    },
    {
        question: "Qual plano devo escolher?",
        answer: "Start: para quem está começando e precisa de poucas criações por mês.\n\nPro: para profissionais e empresas que querem liberdade ilimitada.\n\nAgência: para quem gerencia clientes, equipes e precisa de relatórios."
    },
    {
        question: "Existe programa de afiliados?",
        answer: "Sim! Você pode ganhar comissões indicando a Publixy para outras pessoas."
    }
];

export const studioTools: StudioTool[] = [
    // Anúncios
    {
        page: Page.MetaAdsGenerator,
        icon: 'fab fa-meta',
        title: 'Gerador de Anúncios Meta',
        shortTitle: 'Anúncios Meta',
        description: 'Crie anúncios de alta conversão para Facebook e Instagram.',
        category: 'Anúncios',
        imageUrl: 'https://picsum.photos/seed/meta-ads/400/300',
        color: 'bg-gradient-to-br from-blue-600 to-indigo-600'
    },
    {
        page: Page.GoogleAdsGenerator,
        icon: 'fab fa-google',
        title: 'Gerador de Anúncios Google',
        shortTitle: 'Anúncios Google',
        description: 'Desenvolva campanhas de pesquisa eficazes e otimizadas.',
        category: 'Anúncios',
        imageUrl: 'https://picsum.photos/seed/google-ads/400/300',
        color: 'bg-gradient-to-br from-red-500 to-orange-500'
    },
    // Redes Sociais
    {
        page: Page.SocialPostGenerator,
        icon: 'fas fa-share-square',
        title: 'Gerador de Posts para Redes Sociais',
        shortTitle: 'Artes Sociais',
        description: 'Crie artes prontas para postar com a sua marca e conteúdo.',
        category: 'Redes Sociais',
        imageUrl: 'https://picsum.photos/seed/social-arts/400/300',
        color: 'bg-gradient-to-br from-pink-500 to-rose-500'
    },
    {
        page: Page.PostSuggestionGenerator,
        icon: 'fas fa-lightbulb',
        title: 'Sugestões de Posts',
        shortTitle: 'Ideias de Posts',
        description: 'Receba ideias de posts, com título, conteúdo e hashtags.',
        category: 'Redes Sociais',
        imageUrl: 'https://picsum.photos/seed/post-ideas/400/300',
        color: 'bg-gradient-to-br from-amber-400 to-orange-500'
    },
    {
        page: Page.SocialMediaScheduling,
        icon: 'fas fa-calendar-alt',
        title: 'Agendamento de Posts',
        shortTitle: 'Agendamento',
        description: 'Planeie e agende as suas publicações para todas as redes.',
        category: 'Redes Sociais',
        imageUrl: 'https://picsum.photos/seed/scheduling/400/300',
        color: 'bg-gradient-to-br from-indigo-500 to-purple-500'
    },
    {
        page: Page.CoverPhotoGenerator,
        icon: 'fas fa-image',
        title: 'Gerador de Capas',
        shortTitle: 'Capas Sociais',
        description: 'Desenvolva capas para Facebook, YouTube e outras redes.',
        category: 'Redes Sociais',
        imageUrl: 'https://picsum.photos/seed/cover-photo/400/300',
        color: 'bg-gradient-to-br from-sky-500 to-indigo-500'
    },
    {
        page: Page.AvatarGenerator,
        icon: 'fas fa-user-circle',
        title: 'Gerador de Avatar',
        shortTitle: 'Avatares',
        description: 'Crie um avatar personalizado para os seus perfis online.',
        category: 'Redes Sociais',
        imageUrl: 'https://picsum.photos/seed/avatar/400/300',
        color: 'bg-gradient-to-br from-lime-500 to-emerald-500'
    },
     // Conteúdo de Texto
    {
        page: Page.MagicTextEditor,
        icon: 'fas fa-wand-magic',
        title: 'Editor de Texto Mágico',
        shortTitle: 'Texto Mágico',
        description: 'Gere rascunhos, ideias, legendas e muito mais a partir de um simples prompt.',
        category: 'Conteúdo de Texto',
        imageUrl: 'https://picsum.photos/seed/magic-text/400/300',
        color: 'bg-gradient-to-br from-purple-500 to-indigo-600'
    },
    {
        page: Page.GoogleSearchAssistant,
        icon: 'fab fa-google',
        title: 'Assistente de Pesquisa IA',
        shortTitle: 'Pesquisa IA',
        description: 'Obtenha respostas e insights baseados em informações da Pesquisa Google em tempo real.',
        category: 'Conteúdo de Texto',
        imageUrl: 'https://picsum.photos/seed/ai-search/400/300',
        color: 'bg-gradient-to-br from-blue-500 to-green-500'
    },
    // Publicações
    {
        page: Page.EbookGenerator,
        icon: 'fas fa-book-open',
        title: 'Gerador de E-book',
        shortTitle: 'E-books',
        description: 'Transforme uma ideia num e-book completo com capa e ilustrações.',
        category: 'Publicações',
        imageUrl: 'https://picsum.photos/seed/ebook-gen/400/300',
        color: 'bg-gradient-to-br from-blue-500 to-sky-500'
    },
    {
        page: Page.BookCoverGenerator,
        icon: 'fas fa-file-alt',
        title: 'Capas de Livros',
        shortTitle: 'Capas Livros',
        description: 'Crie capas de livros e e-books profissionais com IA.',
        category: 'Publicações',
        imageUrl: 'https://picsum.photos/seed/book-cover/400/300',
        color: 'bg-gradient-to-br from-indigo-400 to-purple-500'
    },
    // Conteúdo Visual
    {
        page: Page.ImageGenerator,
        icon: 'fas fa-magic-wand-sparkles',
        title: 'Gerador de Imagens',
        shortTitle: 'Imagens',
        description: 'Crie imagens únicas e de alta qualidade a partir de texto.',
        category: 'Conteúdo Visual',
        imageUrl: 'https://picsum.photos/seed/image-gen/400/300',
        color: 'bg-gradient-to-br from-fuchsia-500 to-purple-600'
    },
    {
        page: Page.VideoGenerator,
        icon: 'fas fa-video',
        title: 'Gerador de Vídeo',
        shortTitle: 'Vídeos',
        description: 'Transforme texto em vídeos dinâmicos para redes sociais.',
        category: 'Conteúdo Visual',
        imageUrl: 'https://picsum.photos/seed/video-gen/400/300',
        color: 'bg-gradient-to-br from-violet-500 to-fuchsia-500'
    },
    {
        page: Page.AnimatedGifGenerator,
        icon: 'fas fa-play-circle',
        title: 'Criador de GIFs Animados',
        shortTitle: 'GIFs Animados',
        description: 'Transforme texto em animações curtas e divertidas (GIFs).',
        category: 'Conteúdo Visual',
        imageUrl: 'https://picsum.photos/seed/gif-gen/400/300',
        color: 'bg-gradient-to-br from-teal-500 to-cyan-600'
    },
    {
        page: Page.VideoToVideoGenerator,
        icon: 'fas fa-film',
        title: 'Gerador de Vídeo para Vídeo',
        shortTitle: 'Vídeo para Vídeo',
        description: 'Transforme um vídeo existente noutro com um novo estilo ou tema.',
        category: 'Conteúdo Visual',
        imageUrl: 'https://picsum.photos/seed/video-to-video/400/300',
        color: 'bg-gradient-to-br from-cyan-400 to-sky-500'
    },
    {
        page: Page.AIImageEditor,
        icon: 'fas fa-edit',
        title: 'Editor de Imagem IA',
        shortTitle: 'Editor IA',
        description: 'Edite imagens através de comandos de texto simples.',
        category: 'Conteúdo Visual',
        imageUrl: 'https://picsum.photos/seed/image-edit/400/300',
        color: 'bg-gradient-to-br from-teal-400 to-cyan-500'
    },
    {
        page: Page.GenerativeFill,
        icon: 'fas fa-fill-drip',
        title: 'Preenchimento Generativo',
        shortTitle: 'Preenchimento IA',
        description: 'Adicione, remova ou modifique partes de uma imagem com IA.',
        category: 'Conteúdo Visual',
        imageUrl: 'https://picsum.photos/seed/gen-fill/400/300',
        color: 'bg-gradient-to-br from-cyan-500 to-blue-600'
    },
    {
        page: Page.BackgroundRemover,
        icon: 'fas fa-eraser',
        title: 'Removedor de Fundo',
        shortTitle: 'Remover Fundo',
        description: 'Isole objetos e pessoas com um clique, fundo transparente.',
        category: 'Conteúdo Visual',
        imageUrl: 'https://picsum.photos/seed/bg-remover/400/300',
        color: 'bg-gradient-to-br from-rose-400 to-pink-500'
    },
    {
        page: Page.PhotoEnhancer,
        icon: 'fas fa-rocket',
        title: 'Melhorador de Fotos',
        shortTitle: 'Melhorar Foto',
        description: 'Corrija cores, melhore a nitidez e a resolução de imagens.',
        category: 'Conteúdo Visual',
        imageUrl: 'https://picsum.photos/seed/enhancer/400/300',
        color: 'bg-gradient-to-br from-blue-400 to-sky-500'
    },
    {
        page: Page.ObjectRemover,
        icon: 'fas fa-eye-slash',
        title: 'Removedor de Objetos',
        shortTitle: 'Remover Objeto',
        description: 'Limpe imperfeições ou objetos indesejados das suas fotos.',
        category: 'Conteúdo Visual',
        imageUrl: 'https://picsum.photos/seed/object-remover/400/300',
        color: 'bg-gradient-to-br from-red-400 to-rose-500'
    },
    {
        page: Page.ImageTranslator,
        icon: 'fas fa-language',
        title: 'Tradutor de Imagens',
        shortTitle: 'Traduzir Imagem',
        description: 'Traduza textos presentes em imagens para qualquer idioma.',
        category: 'Conteúdo Visual',
        imageUrl: 'https://picsum.photos/seed/image-translator/400/300',
        color: 'bg-gradient-to-br from-yellow-500 to-amber-600'
    },
    // Studio do Som
    {
        page: Page.SoundStudio,
        icon: 'fas fa-microphone-alt',
        title: 'Gerador de Locução IA',
        shortTitle: 'Locução IA',
        description: 'Crie narrações com som natural para os seus vídeos e conteúdos.',
        category: 'Studio do Som',
        imageUrl: 'https://picsum.photos/seed/voiceover/400/300',
        color: 'bg-gradient-to-br from-blue-500 to-indigo-500'
    },
    {
        page: Page.SoundStudio,
        icon: 'fas fa-music',
        title: 'Gerador de Música IA',
        shortTitle: 'Música IA',
        description: 'Crie trilhas sonoras originais e livres de royalties para os seus projetos.',
        category: 'Studio do Som',
        imageUrl: 'https://picsum.photos/seed/music-gen/400/300',
        color: 'bg-gradient-to-br from-pink-500 to-purple-500'
    },
    {
        page: Page.SoundStudio,
        icon: 'fas fa-guitar',
        title: 'Assistente para Músicos',
        shortTitle: 'Músicos',
        description: 'Crie harmonias, melodias e ritmos para inspirar suas composições e práticas.',
        category: 'Studio do Som',
        imageUrl: 'https://picsum.photos/seed/musician-tool/400/300',
        color: 'bg-gradient-to-br from-purple-600 to-indigo-700'
    },
    {
        page: Page.SoundStudio,
        icon: 'fas fa-file-audio',
        title: 'Ferramenta para Compositores',
        shortTitle: 'Compositores',
        description: 'Desenvolva arranjos complexos, sugira progressões de acordes e orquestrações.',
        category: 'Studio do Som',
        imageUrl: 'https://picsum.photos/seed/composer-tool/400/300',
        color: 'bg-gradient-to-br from-indigo-500 to-blue-600'
    },
    {
        page: Page.SoundStudio,
        icon: 'fas fa-sliders-h',
        title: 'Kit do Produtor Musical',
        shortTitle: 'Produtores',
        description: 'Gere samples, beats e linhas de base únicas para suas produções musicais.',
        category: 'Studio do Som',
        imageUrl: 'https://picsum.photos/seed/producer-tool/400/300',
        color: 'bg-gradient-to-br from-blue-500 to-sky-600'
    },
    {
        page: Page.SoundStudio,
        icon: 'fas fa-cogs',
        title: 'Assistente de Engenharia de Áudio',
        shortTitle: 'Eng. de Áudio',
        description: 'Analise áudio, masterize faixas e otimize a qualidade sonora com IA.',
        category: 'Studio do Som',
        imageUrl: 'https://picsum.photos/seed/audio-engineer-tool/400/300',
        color: 'bg-gradient-to-br from-sky-500 to-cyan-500'
    },
    {
        page: Page.SoundStudio,
        icon: 'fas fa-headphones',
        title: 'Laboratório para DJs',
        shortTitle: 'DJs',
        description: 'Crie mashups, transições e remixes exclusivos para os seus sets.',
        category: 'Studio do Som',
        imageUrl: 'https://picsum.photos/seed/dj-tool/400/300',
        color: 'bg-gradient-to-br from-cyan-400 to-teal-500'
    },
    {
        page: Page.SoundStudio,
        icon: 'fas fa-pen-fancy',
        title: 'Ferramenta para Maestros',
        shortTitle: 'Maestros',
        description: 'Gere partituras, analise harmonias e adapte arranjos para sua orquestra.',
        category: 'Studio do Som',
        imageUrl: 'https://picsum.photos/seed/conductor-tool/400/300',
        color: 'bg-gradient-to-br from-teal-400 to-emerald-500'
    },
    {
        page: Page.SoundStudio,
        icon: 'fas fa-volume-up',
        title: 'Criador de Efeitos Sonoros',
        shortTitle: 'Sonoplastas',
        description: 'Gere efeitos sonoros (SFX) únicos para filmes, jogos e vídeos a partir de texto.',
        category: 'Studio do Som',
        imageUrl: 'https://picsum.photos/seed/sound-designer-tool/400/300',
        color: 'bg-gradient-to-br from-emerald-500 to-lime-600'
    },
    // Identidade Visual
    {
        page: Page.LogoGenerator,
        icon: 'fas fa-gem',
        title: 'Gerador de Logomarca',
        shortTitle: 'Logomarcas',
        description: 'Crie a identidade visual da sua empresa em segundos.',
        category: 'Identidade Visual',
        imageUrl: 'https://picsum.photos/seed/logo/400/300',
        color: 'bg-gradient-to-br from-blue-500 to-cyan-500'
    },
    {
        page: Page.MascotGenerator,
        icon: 'fas fa-dragon',
        title: 'Gerador de Mascote',
        shortTitle: 'Mascotes',
        description: 'Crie um mascote único para a sua marca ou projeto.',
        category: 'Identidade Visual',
        imageUrl: 'https://picsum.photos/seed/mascot/400/300',
        color: 'bg-gradient-to-br from-orange-500 to-amber-500'
    },
    {
        page: Page.BusinessCardGenerator,
        icon: 'fas fa-id-card',
        title: 'Cartão de Visita',
        shortTitle: 'Cartões Visita',
        description: 'Crie um cartão de visita profissional em segundos.',
        category: 'Identidade Visual',
        imageUrl: 'https://picsum.photos/seed/biz-card/400/300',
        color: 'bg-gradient-to-br from-gray-500 to-slate-500'
    },
    {
        page: Page.DigitalCardGenerator,
        icon: 'fas fa-mobile-alt',
        title: 'Cartão Digital',
        shortTitle: 'Cartão Digital',
        description: 'Crie cartões de visita digitais e interativos.',
        category: 'Identidade Visual',
        imageUrl: 'https://picsum.photos/seed/digital-card/400/300',
        color: 'bg-gradient-to-br from-teal-500 to-emerald-500'
    },
    {
        page: Page.EmailSignatureGenerator,
        icon: 'fas fa-envelope-open-text',
        title: 'Assinatura de E-mail',
        shortTitle: 'Assinatura',
        description: 'Crie assinaturas de e-mail em HTML profissionais.',
        category: 'Identidade Visual',
        imageUrl: 'https://picsum.photos/seed/signature/400/300',
        color: 'bg-gradient-to-br from-gray-400 to-gray-500'
    },
    // Web
    {
        page: Page.LandingPage,
        icon: 'fas fa-file-alt',
        title: 'Gerador de Landing Page',
        shortTitle: 'Landing Pages',
        description: 'Crie páginas de aterragem otimizadas para conversão.',
        category: 'Web',
        imageUrl: 'https://picsum.photos/seed/landing-page/400/300',
        color: 'bg-gradient-to-br from-green-400 to-teal-500'
    },
    {
        page: Page.WebsiteBannerGenerator,
        icon: 'fas fa-desktop',
        title: 'Banners para Sites',
        shortTitle: 'Banners Web',
        description: 'Crie banners impactantes para o seu site, blog ou e-commerce.',
        category: 'Web',
        imageUrl: 'https://picsum.photos/seed/web-banner/400/300',
        color: 'bg-gradient-to-br from-cyan-500 to-blue-500'
    },
    // Marketing e Eventos
    {
        page: Page.InvitationGenerator,
        icon: 'fas fa-envelope',
        title: 'Gerador de Convites',
        shortTitle: 'Convites',
        description: 'Crie convites personalizados para qualquer evento.',
        category: 'Marketing e Eventos',
        imageUrl: 'https://picsum.photos/seed/invitation/400/300',
        color: 'bg-gradient-to-br from-rose-400 to-red-500'
    },
    {
        page: Page.PartyFlyerGenerator,
        icon: 'fas fa-glass-cheers',
        title: 'Flyer para Festas',
        shortTitle: 'Flyers',
        description: 'Crie flyers chamativos para os seus eventos em segundos.',
        category: 'Marketing e Eventos',
        imageUrl: 'https://picsum.photos/seed/flyer/400/300',
        color: 'bg-gradient-to-br from-pink-500 to-purple-500'
    },
    {
        page: Page.MenuGenerator,
        icon: 'fas fa-utensils',
        title: 'Gerador de Cardápios',
        shortTitle: 'Cardápios',
        description: 'Crie um cardápio profissional para o seu negócio.',
        category: 'Marketing e Eventos',
        imageUrl: 'https://picsum.photos/seed/menu/400/300',
        color: 'bg-gradient-to-br from-stone-500 to-neutral-500'
    },
    {
        page: Page.PromotionalBannerGenerator,
        icon: 'fas fa-ad',
        title: 'Faixas Promocionais',
        shortTitle: 'Faixas',
        description: 'Crie faixas e banners de grande formato para campanhas.',
        category: 'Marketing e Eventos',
        imageUrl: 'https://picsum.photos/seed/promo-banner/400/300',
        color: 'bg-gradient-to-br from-yellow-400 to-amber-500'
    },
    {
        page: Page.BackdropGenerator,
        icon: 'fas fa-person-booth',
        title: 'Backdrops e Totens',
        shortTitle: 'Backdrops',
        description: 'Crie designs de grande impacto para eventos e espaços.',
        category: 'Marketing e Eventos',
        imageUrl: 'https://picsum.photos/seed/backdrop/400/300',
        color: 'bg-gradient-to-br from-indigo-500 to-blue-500'
    },
    {
        page: Page.POSDisplayGenerator,
        icon: 'fas fa-store-alt',
        title: 'Display de PDV',
        shortTitle: 'Display PDV',
        description: 'Crie materiais para ponto de venda que captam a atenção.',
        category: 'Marketing e Eventos',
        imageUrl: 'https://picsum.photos/seed/pos/400/300',
        color: 'bg-gradient-to-br from-green-500 to-teal-500'
    },
    {
        page: Page.SignageGenerator,
        icon: 'fas fa-map-signs',
        title: 'Placas e Letreiros',
        shortTitle: 'Sinalização',
        description: 'Crie sinalização interna e externa para o seu negócio.',
        category: 'Marketing e Eventos',
        imageUrl: 'https://picsum.photos/seed/signage/400/300',
        color: 'bg-gradient-to-br from-orange-500 to-red-500'
    },
    {
        page: Page.SouvenirGenerator,
        icon: 'fas fa-gift',
        title: 'Gerador de Lembranças',
        shortTitle: 'Lembranças',
        description: 'Crie mockups de lembranças como canecas e imãs.',
        category: 'Marketing e Eventos',
        imageUrl: 'https://picsum.photos/seed/souvenir/400/300',
        color: 'bg-gradient-to-br from-pink-400 to-rose-400'
    },
    // Design e Mockups
    {
        page: Page.MockupGenerator,
        icon: 'fas fa-tshirt',
        title: 'Gerador de Mockups',
        shortTitle: 'Mockups',
        description: 'Crie mockups realistas para seus produtos em segundos.',
        category: 'Design e Mockups',
        imageUrl: 'https://picsum.photos/seed/mockup/400/300',
        color: 'bg-gradient-to-br from-amber-500 to-yellow-500'
    },
    {
        page: Page.VirtualTryOn,
        icon: 'fas fa-tshirt',
        title: 'Provador Virtual',
        shortTitle: 'Provador Virtual',
        description: 'Envie uma foto sua e uma da roupa para ver como fica em si.',
        category: 'Design e Mockups',
        imageUrl: 'https://picsum.photos/seed/try-on/400/300',
        color: 'bg-gradient-to-br from-pink-400 to-rose-400'
    },
    {
        page: Page.TShirtDesignGenerator,
        icon: 'fas fa-palette',
        title: 'Estampas para Camisetas',
        shortTitle: 'Estampas',
        description: 'Crie designs e estampas exclusivas para vestuário.',
        category: 'Design e Mockups',
        imageUrl: 'https://picsum.photos/seed/tshirt/400/300',
        color: 'bg-gradient-to-br from-lime-500 to-green-500'
    },
    {
        page: Page.PresentationSlideGenerator,
        icon: 'fas fa-file-powerpoint',
        title: 'Slides de Apresentação',
        shortTitle: 'Slides',
        description: 'Crie slides visualmente impactantes para apresentações.',
        category: 'Design e Mockups',
        imageUrl: 'https://picsum.photos/seed/slides/400/300',
        color: 'bg-gradient-to-br from-rose-500 to-red-500'
    },
    // Papelaria
    {
        page: Page.LetterheadGenerator,
        icon: 'fas fa-file-alt',
        title: 'Papel Timbrado',
        shortTitle: 'Papel Timbrado',
        description: 'Crie papéis timbrados profissionais com o seu logótipo.',
        category: 'Papelaria',
        imageUrl: 'https://picsum.photos/seed/letterhead/400/300',
        color: 'bg-gradient-to-br from-cyan-500 to-blue-500'
    },
    {
        page: Page.CorporateFolderGenerator,
        icon: 'fas fa-folder',
        title: 'Pastas Corporativas',
        shortTitle: 'Pastas',
        description: 'Desenvolva o design da capa de pastas para propostas.',
        category: 'Papelaria',
        imageUrl: 'https://picsum.photos/seed/folder/400/300',
        color: 'bg-gradient-to-br from-indigo-600 to-blue-700'
    },
    {
        page: Page.StickerLabelGenerator,
        icon: 'fas fa-tags',
        title: 'Etiquetas Adesivas',
        shortTitle: 'Etiquetas',
        description: 'Crie etiquetas e rótulos para produtos e embalagens.',
        category: 'Papelaria',
        imageUrl: 'https://picsum.photos/seed/sticker/400/300',
        color: 'bg-gradient-to-br from-green-500 to-lime-500'
    },
    {
        page: Page.PlannerGenerator,
        icon: 'fas fa-calendar-day',
        title: 'Agendas e Calendários',
        shortTitle: 'Agendas',
        description: 'Crie capas personalizadas para agendas e calendários.',
        category: 'Papelaria',
        imageUrl: 'https://picsum.photos/seed/planner/400/300',
        color: 'bg-gradient-to-br from-sky-500 to-cyan-500'
    },
    {
        page: Page.NotepadAndEnvelopeGenerator,
        icon: 'fas fa-sticky-note',
        title: 'Blocos de Notas e Envelopes',
        shortTitle: 'Blocos/Envelopes',
        description: 'Crie designs de papelaria corporativa personalizados.',
        category: 'Papelaria',
        imageUrl: 'https://picsum.photos/seed/notepad/400/300',
        color: 'bg-gradient-to-br from-stone-500 to-amber-600'
    },
    {
        page: Page.BadgeAndUniformGenerator,
        icon: 'fas fa-id-badge',
        title: 'Crachás e Uniformes',
        shortTitle: 'Crachás',
        description: 'Visualize seu logótipo em crachás e uniformes realistas.',
        category: 'Papelaria',
        imageUrl: 'https://picsum.photos/seed/badge/400/300',
        color: 'bg-gradient-to-br from-slate-500 to-neutral-500'
    },
    {
        page: Page.PersonalizedPenGenerator,
        icon: 'fas fa-pen-alt',
        title: 'Canetas Personalizadas',
        shortTitle: 'Canetas',
        description: 'Crie mockups de canetas personalizadas com o seu logótipo.',
        category: 'Papelaria',
        imageUrl: 'https://picsum.photos/seed/pen/400/300',
        color: 'bg-gradient-to-br from-red-500 to-rose-500'
    },
    // Design de Ambientes
    {
        page: Page.InteriorDesigner,
        icon: 'fas fa-couch',
        title: 'Designer de Interiores com IA',
        shortTitle: 'Designer de Interiores',
        description: 'Reinvente seus espaços. Envie uma foto e escolha um novo estilo.',
        category: 'Design de Ambientes',
        imageUrl: 'https://picsum.photos/seed/interior-design/400/300',
        color: 'bg-gradient-to-br from-orange-400 to-rose-400'
    },
    // Kids & Família
    {
        page: Page.StorybookGenerator,
        icon: 'fas fa-book-open',
        title: 'Gerador de Storybook',
        shortTitle: 'Histórias',
        description: 'Crie histórias infantis ilustradas em minutos.',
        category: 'Kids & Família',
        imageUrl: 'https://picsum.photos/seed/storybook/400/300',
        color: 'bg-gradient-to-br from-emerald-500 to-green-500'
    },
    {
        page: Page.ColoringBookGenerator,
        icon: 'fas fa-pencil-ruler',
        title: 'Gerador de Desenhos para Colorir',
        shortTitle: 'Colorir',
        description: 'Crie páginas de colorir personalizadas para crianças.',
        category: 'Kids & Família',
        imageUrl: 'https://picsum.photos/seed/coloring-book/400/300',
        color: 'bg-gradient-to-br from-yellow-400 to-orange-400'
    },
    {
        page: Page.GameGenerator,
        icon: 'fas fa-gamepad',
        title: 'Gerador de Jogos Infantis',
        shortTitle: 'Jogos',
        description: 'Crie conceitos e regras para jogos de tabuleiro ou brincadeiras.',
        category: 'Kids & Família',
        imageUrl: 'https://picsum.photos/seed/game-gen/400/300',
        color: 'bg-gradient-to-br from-red-500 to-yellow-500'
    },
    // Documentos
    {
        page: Page.ContractGenerator,
        icon: 'fas fa-file-signature',
        title: 'Gerador de Contrato',
        shortTitle: 'Contratos',
        description: 'Crie contratos de prestação de serviços com la ajuda da IA.',
        category: 'Documentos',
        imageUrl: 'https://picsum.photos/seed/contract/400/300',
        color: 'bg-gradient-to-br from-gray-600 to-slate-500'
    },
];

export const professionals = [
    { 
        name: 'Traffy',
        slug: 'traffy',
        title: 'Especialista em Tráfego Pago', 
        imageUrl: 'https://rmjconcept.com/mascotes/1.png', 
        bannerUrl: 'https://rmjconcept.com/mascotebanner/5.png',
        categories: ['Anúncios'],
        description: 'Responsável por criar, configurar e otimizar anúncios pagos no Google Ads e Meta Ads (Facebook/Instagram).',
        contributions: ['Campanhas de anúncios', 'Estratégia de mídia paga', 'Segmentação de público']
    },
    { 
        name: 'Soci',
        slug: 'soci',
        title: 'Social Media / Gerente de Redes Sociais', 
        imageUrl: 'https://rmjconcept.com/mascotes/2.png', 
        bannerUrl: 'https://rmjconcept.com/mascotebanner/6.png',
        categories: ['Redes Sociais'],
        description: 'Planeja, cria e gerencia conteúdo para redes sociais.',
        contributions: ['Agendamento de posts', 'Estratégias de engajamento', 'Interação com o público']
    },
    { 
        name: 'Copya',
        slug: 'copya',
        title: 'Copywriter', 
        imageUrl: 'https://rmjconcept.com/mascotes/3.png', 
        bannerUrl: 'https://rmjconcept.com/mascotebanner/2.png',
        categories: ['Conteúdo de Texto'],
        description: 'Especialista em escrita persuasiva, cria textos que convertem.',
        contributions: ['Textos de anúncios', 'Conteúdo para landing pages', 'Slogans, descrições e postagens']
    },
    { 
        name: 'Pixy',
        slug: 'pixy',
        title: 'Designer Gráfico', 
        imageUrl: 'https://rmjconcept.com/mascotes/4.png', 
        bannerUrl: 'https://rmjconcept.com/mascotebanner/9.png',
        categories: ['Conteúdo Visual'],
        description: 'Cria imagens, banners, estampas e materiais visuais para campanhas e identidade visual.',
        contributions: ['Posts visuais', 'Capas, cartões, etiquetas, etc.', 'Materiais impressos e digitais']
    },
    { 
        name: 'Vidy',
        slug: 'vidy',
        title: 'Editor de Vídeo / Criador de Conteúdo Audiovisual', 
        imageUrl: 'https://rmjconcept.com/mascotes/5.png', 
        bannerUrl: 'https://rmjconcept.com/mascotebanner/1.png',
        categories: ['Conteúdo Visual', 'Studio do Som'],
        description: 'Trabalha com edição de vídeos, música, GIFs e locuções.',
        contributions: ['Vídeos para redes sociais', 'Locuções com IA', 'Edição e remixagem de vídeo']
    },
    { 
        name: 'Beatty',
        slug: 'beatty',
        title: 'Especialista em Branding / Identidade Visual', 
        imageUrl: 'https://rmjconcept.com/mascotes/6.png', 
        bannerUrl: 'https://rmjconcept.com/mascotebanner/3.png',
        categories: ['Identidade Visual'],
        description: 'Cuida da marca como um todo, da logo ao tom de voz.',
        contributions: ['Logotipo', 'Mascotes e avatares', 'Assinaturas visuais consistentes']
    },
    { 
        name: 'Promy',
        slug: 'promy',
        title: 'Especialista Corporativo / Design para Impressos e PDV', 
        imageUrl: 'https://rmjconcept.com/mascotes/7.png', 
        bannerUrl: 'https://rmjconcept.com/mascotebanner/4.png',
        categories: ['Marketing e Eventos', 'Papelaria'],
        description: 'Foca em materiais institucionais e promocionais físicos.',
        contributions: ['Cartões, flyers, cardápios', 'Material para PDV (ponto de venda)', 'Papelaria corporativa']
    },
    { 
        name: 'Arqui',
        slug: 'arqui',
        title: 'Designer de Interiores / Experiências Visuais', 
        imageUrl: 'https://rmjconcept.com/mascotes/8.png', 
        bannerUrl: 'https://rmjconcept.com/mascotebanner/7.png',
        categories: ['Design de Ambientes', 'Design e Mockups'],
        description: 'Especialista em design de espaços, mockups, e aplicações visuais.',
        contributions: ['Design de interiores', 'Apresentações realistas (mockups)', 'Ambientes virtuais']
    },
    { 
        name: 'Kidy',
        slug: 'kidy',
        title: 'Criador de Conteúdo Infantil', 
        imageUrl: 'https://rmjconcept.com/mascotes/9.png', 
        bannerUrl: 'https://rmjconcept.com/mascotebanner/8.png',
        categories: ['Kids & Família'],
        description: 'Cria conteúdo educativo, lúdico e personalizado para crianças.',
        contributions: ['Livros infantis ilustrados', 'Desenhos para colorir', 'Jogos e brincadeiras']
    }
];

export const initialBriefingData: BriefingData = {
    project_info: {
        profession: "",
        project_name: "Tech Solutions",
        brand_name: "Tech Solutions",
        slogan: "Inovação e Resultados em Tecnologia.",
        description: "Uma consultoria de tecnologia fundada em 2010, focada em soluções personalizadas de Cloud Computing, Desenvolvimento, Segurança Cibernética e Análise de Dados para empresas de todos os portes.",
        story: "Fundada em 2010, a Tech Solutions começou como uma pequena startup focada em otimização de infraestrutura. Hoje, somos líderes de mercado, ajudando empresas a digitalizar e expandir seus negócios com segurança e eficiência.",
        audience: "Empresas de todos os portes que buscam digitalizar e expandir seus negócios com segurança e eficiência.",
        tone_of_voice: "Corporativo, moderno, clean, com ênfase na usabilidade e legibilidade."
    },
    visual_identity: {
        logo_url: "",
        favicon_url: "",
        brand_images: [],
        color_palette: ["#0d6efd", "#6c757d", "#198754", "#dc3545", "#f8f9fa", "#212529"],
        typography: "Inter",
        style: "Design clean, corporativo, moderno, com ênfase na usabilidade e legibilidade, utilizando as classes e componentes padrão do Bootstrap 5 (implementado com Tailwind CSS).",
        reference_sites: [],
        illustration_style: "Ícones corporativos, imagens de escritório e tecnologia.",
        referenceImage: null
    },
    site_objectives: {
        main_goal: "Geração de Leads e Contato com Especialistas",
        primary_actions: ["Fale com um Especialista", "Agende uma Consultoria Gratuita", "Solicite um Orçamento"],
        integrations: ["WhatsApp flutuante para o número 5511998765432", "Links para redes sociais (Instagram, Facebook) no rodapé"]
    },
    site_structure: {
        sections: [
            "Seção Hero com slogan 'Inovação e Resultados em Tecnologia', um CTA 'Fale com um Especialista Agora!' e uma imagem de destaque (600x400).",
            "Seção de Diferenciais com 3 cards: 'Suporte 24/7 Dedicado', 'Soluções Personalizadas', 'Melhor Custo-Benefício do Mercado'.",
            "Seção 'Sobre Nós' contendo a história da empresa, missão ('Oferecer soluções tecnológicas de ponta que impulsionem o crescimento e a inovação de nossos clientes.') e visão ('Ser reconhecida como a principal consultoria de tecnologia da América Latina até 2025.'). Incluir uma imagem da equipe ou escritório (800x600).",
            "Seção de Métricas de Sucesso com 3 barras de progresso: Satisfação do Cliente (98%), Projetos Entregues no Prazo (95%), Crescimento Anual (15%). Incluir um CTA 'Agende uma Consultoria Gratuita'.",
            "Seção de Serviços com 4 cards, cada um com uma imagem: Cloud Computing, Desenvolvimento de Aplicativos, Segurança Cibernética e Análise de Dados. Incluir um CTA 'Solicite um Orçamento'.",
            "Seção de Depoimentos com 3 testemunhos: 'A Tech Solutions transformou nossa infraestrutura. Suporte rápido e eficaz!', 'Soluções realmente personalizadas. Recomendo a todos os meus colegas.', 'Conseguimos um custo-benefício que não encontramos em lugar nenhum.'",
            "Seção de Contato com informações (Endereço: Rua Digital, 404, Centro, São Paulo - SP; Telefone: (11) 5555-4444; Email: contato@techsolutions.com.br) e um formulário de contato completo com os campos: Nome, Email, Telefone, Assunto (dropdown com Suporte/Vendas/Geral) e Mensagem. Incluir ícones nos campos.",
            "Rodapé com um formulário simples de inscrição para Newsletter (apenas campo de email) e links para redes sociais: Instagram (https://instagram.com/techsolutions) e Facebook (https://facebook.com/techsolutions)."
        ]
    },
    content_and_copy: {
        generate_texts_with_ai: true,
        seo_keywords: ["consultoria de tecnologia", "cloud computing", "segurança cibernética", "análise de dados", "tech solutions"],
        primary_language: "pt-BR",
        cta_examples: ["Fale com um Especialista", "Agende uma Consultoria", "Solicite um Orçamento"]
    },
    functionalities: {
        forms: true,
        blog: false,
        chatbot: true,
        responsive: true,
        seo_optimized: true,
        user_login: false,
        custom_features: []
    },
    contact_and_socials: {
        phone: "(11) 5555-4444",
        email: "contato@techsolutions.com.br",
        address: "Rua Digital, 404, Centro, São Paulo - SP",
        whatsapp: "5511998765432",
        instagram: "https://instagram.com/techsolutions",
        facebook: "https://facebook.com/techsolutions",
        linkedin: "",
        twitter: "",
        tiktok: ""
    },
    notes: {
        dont_include: "Evitar um tom muito informal ou jargões excessivamente técnicos.",
        extra_instructions: "O design deve ser limpo e profissional, inspirando confiança. Usar a cor primária (#0d6efd) para CTAs e elementos de destaque."
    }
};

export const predefinedColorPalettes = [
  {
    name: 'Luxo Clássico (Preto e Dourado)',
    colors: ['#000000', '#D4AF37', '#2C2C2C', '#F8F8F8', '#F7E7CE'],
  },
  {
    name: 'Natural Sofisticado (Verde e Dourado)',
    colors: ['#2E8B57', '#C9B037', '#556B2F', '#FAF3E0', '#F5F5F5'],
  },
  {
    name: 'Elegância Noturna (Azul Marinho e Dourado)',
    colors: ['#0B1D51', '#FFD700', '#4A5568', '#EDE6DA', '#FFFFFF'],
  },
  {
    name: 'Romântico Chic (Rosa Chá e Dourado)',
    colors: ['#F8D7DA', '#E6BE8A', '#FFD1DC', '#FFF5E1', '#D4AF37'],
  },
  {
    name: 'Clássico Intenso (Vinho e Dourado)',
    colors: ['#581845', '#B6862C', '#964F4C', '#FDF0E0', '#D9D9D9'],
  },
  {
    name: 'Moderno Sofisticado (Tons de Azul e Dourado)',
    colors: ['#004E64', '#5D737E', '#C0D6DF', '#C28840', '#F9F9F9'],
  }
];

export const googleFonts = [
    { name: 'Roboto', family: 'Roboto, sans-serif' },
    { name: 'Open Sans', family: '"Open Sans", sans-serif' },
    { name: 'Lato', family: 'Lato, sans-serif' },
    { name: 'Montserrat', family: 'Montserrat, sans-serif' },
    { name: 'Poppins', family: 'Poppins, sans-serif' },
    { name: 'Source Sans Pro', family: '"Source Sans Pro", sans-serif' },
    { name: 'Nunito', family: 'Nunito, sans-serif' },
    { name: 'Raleway', family: 'Raleway, sans-serif' },
    { name: 'Merriweather', family: 'Merriweather, serif' },
    { name: 'Playfair Display', family: '"Playfair Display", serif' },
    { name: 'Oswald', family: 'Oswald, sans-serif' },
    { name: 'Roboto Condensed', family: '"Roboto Condensed", sans-serif' },
    { name: 'Roboto Slab', family: '"Roboto Slab", serif' },
    { name: 'Ubuntu', family: 'Ubuntu, sans-serif' },
    { name: 'Lobster', family: 'Lobster, cursive' },
    { name: 'Pacifico', family: 'Pacifico, cursive' },
    { name: 'Caveat', family: 'Caveat, cursive' },
    { name: 'Zilla Slab', family: '"Zilla Slab", serif' },
    { name: 'Bebas Neue', family: '"Bebas Neue", cursive' },
    { name: 'Inter', family: 'Inter, sans-serif' },
];