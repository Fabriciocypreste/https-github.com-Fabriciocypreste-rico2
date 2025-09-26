// FIX: Changed import to a relative path.
import { Testimonial, PricingPlan, Banner, StudioTool, Page, FaqItem } from './types';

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
        title: 'Artes para Redes Sociais',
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
    // Áudio
    {
        page: Page.AIVoiceoverGenerator,
        icon: 'fas fa-microphone-alt',
        title: 'Gerador de Locução IA',
        shortTitle: 'Locução IA',
        description: 'Crie narrações com som natural para os seus vídeos e conteúdos.',
        category: 'Áudio',
        imageUrl: 'https://picsum.photos/seed/voiceover/400/300',
        color: 'bg-gradient-to-br from-blue-500 to-indigo-500'
    },
    {
        page: Page.AIMusicGenerator,
        icon: 'fas fa-music',
        title: 'Gerador de Música IA',
        shortTitle: 'Música IA',
        description: 'Crie trilhas sonoras originais e livres de royalties para os seus projetos.',
        category: 'Áudio',
        imageUrl: 'https://picsum.photos/seed/music-gen/400/300',
        color: 'bg-gradient-to-br from-pink-500 to-purple-500'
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
        page: Page.BookCoverGenerator,
        icon: 'fas fa-file-alt',
        title: 'Capas de Livros',
        shortTitle: 'Capas Livros',
        description: 'Crie capas de livros e e-books profissionais com IA.',
        category: 'Design e Mockups',
        imageUrl: 'https://picsum.photos/seed/book-cover/400/300',
        color: 'bg-gradient-to-br from-blue-500 to-sky-500'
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
        description: 'Crie contratos de prestação de serviços com a ajuda da IA.',
        category: 'Documentos',
        imageUrl: 'https://picsum.photos/seed/contract/400/300',
        color: 'bg-gradient-to-br from-gray-600 to-slate-500'
    },
];