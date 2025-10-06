import { BriefingData } from './types';

export const productTypes = [
    { id: 'website', name: 'Site Completo', icon: 'fa-globe-americas' },
    { id: 'landing_page', name: 'Landing Page', icon: 'fa-file-alt' },
    { id: 'logo', name: 'Logotipo', icon: 'fa-gem' },
    { id: 'mascot', name: 'Mascote', icon: 'fa-dragon' },
    { id: 'mockup', name: 'Mockup de Produto', icon: 'fa-tshirt' },
    { id: 'video', name: 'Vídeo', icon: 'fa-video' },
    { id: 'music', name: 'Música', icon: 'fa-music' },
    { id: 'post', name: 'Post para Rede Social', icon: 'fa-share-square' },
    { id: 'ad', name: 'Anúncio (Ads)', icon: 'fa-bullhorn' },
    { id: 'email', name: 'E-mail Marketing', icon: 'fa-envelope-open-text' },
    { id: 'report', name: 'Relatório', icon: 'fa-chart-bar' },
    { id: 'content_calendar', name: 'Calendário de Conteúdo', icon: 'fa-calendar-alt' },
];

export const initialBriefingData: BriefingData = {
    project_info: {
        profession: "Advogado",
        project_name: "Site Machado & Associados",
        brand_name: "Machado & Associados Advocacia",
        slogan: "Advocacia Empresarial de Excelência",
        description: "Fundado em 2010, o Machado & Associados tem a missão de oferecer assessoria jurídica de excelência, com foco em soluções inovadoras e personalizadas para empresas.",
        story: "Nossos valores são ética, comprometimento e resultados.",
        audience: "Pequenas e médias empresas, startups e empreendedores que necessitam de assessoria jurídica.",
        tone_of_voice: "Profissional, Confiável, Sóbrio",
    },
    visual_identity: {
        logo_url: "https://exemplo.com/logo-machado.png",
        logo_description: "Símbolo de uma balança estilizada com as iniciais M&A. Tipografia serifada clássica. Cores: azul marinho e dourado.",
        office_description: "Nosso escritório possui um design contemporâneo, com acabamentos em madeira e vidro, transmitindo seriedade e modernidade.",
        favicon_url: "",
        brand_images: ["https://exemplo.com/escritorio-machado.jpg"],
        color_palette: ["#0A2240", "#D4AF37", "#FFFFFF", "#F5F5F5", "#808080"],
        typography: "Merriweather",
        style: "Minimalista e Corporativo",
        reference_sites: [],
        illustration_style: "Fotos profissionais de alta qualidade do escritório e da equipe.",
        referenceImage: null
    },
    site_objectives: {
        main_goal: "Gerar leads qualificados e estabelecer autoridade em direito empresarial.",
        primary_actions: ["Fale com um Especialista", "Agendar Reunião", "Conheça Nossos Serviços"],
        integrations: ["Formulário de contato", "WhatsApp flutuante", "Mapa de localização"]
    },
    site_structure: {
        sections: [
            "Hero Section (com título forte e CTA)",
            "Áreas de Atuação (Direito Empresarial, Contratos, etc.)",
            "Sobre o Escritório (Nossa história e valores)",
            "Nossa Equipe (Apresentação dos advogados)",
            "Artigos e Publicações (Blog para autoridade)",
            "Depoimentos de Clientes",
            "Contato (Formulário, mapa e informações)"
        ]
    },
    content_and_copy: {
        generate_texts_with_ai: true,
        seo_keywords: ["advocacia empresarial", "direito para startups", "consultoria jurídica", "advogado em são paulo"],
        primary_language: "pt-BR",
        cta_examples: ["Fale com um Especialista", "Agende sua Consulta", "Saiba Mais"]
    },
    functionalities: {
        forms: true,
        blog: true,
        chatbot: false,
        responsive: true,
        seo_optimized: true,
        user_login: false,
        custom_features: []
    },
    contact_and_socials: {
        phone: "+55 (11) 3333-4444",
        email: "contato@machadoadv.com.br",
        address: "Av. Paulista, 1234, 15º Andar, São Paulo - SP",
        whatsapp: "551133334444",
        instagram: "",
        facebook: "",
        linkedin: "https://linkedin.com/company/machado-associados",
        twitter: "",
        tiktok: ""
    },
    notes: {
        dont_include: "Evitar imagens genéricas de banco de imagem. Não usar linguagem excessivamente informal.",
        extra_instructions: "O site deve transmitir seriedade, confiança e modernidade. Usar a paleta de cores (azul marinho e dourado) de forma elegante."
    },
    seo: {
        meta_title: "Machado & Associados | Advocacia Empresarial de Excelência",
        meta_description: "Escritório de advocacia em São Paulo especializado em direito empresarial, contratos e consultoria para startups. Fale com nossos especialistas."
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