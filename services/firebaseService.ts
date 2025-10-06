import { Banner, StudioTool, Testimonial, PricingPlan, FaqItem } from '../types';

// --- MOCK DATABASE ---
// Em um ambiente de produção, estes dados viriam do Firestore.
// Para este exemplo, estamos a usar dados estáticos para simular o backend.

let mockBanners: Banner[] = [
    { id: "1", type: 'video', src: 'https://rmjconcept.com/videosite/2.mp4', title: 'Banner Principal', text: 'Descrição do banner de vídeo' },
    { id: "2", type: 'image', src: 'https://rmjconcept.com/ban2.png', title: 'Banner Estúdio Criativo', text: 'Descrição do banner de imagem' },
];

let mockTools: StudioTool[] = [
  { id: '1', page: 'meta-ads-generator', icon: 'fab fa-meta', title: 'Gerador de Anúncios para Meta', shortTitle: 'Anúncios Meta', description: 'Crie criativos completos para Facebook e Instagram em segundos.', category: 'Anúncios', imageUrl: '', color: 'bg-blue-600' },
  { id: '2', page: 'google-ads-generator', icon: 'fab fa-google', title: 'Gerador de Anúncios para Google', shortTitle: 'Anúncios Google', description: 'Gere títulos e descrições otimizados para campanhas de pesquisa.', category: 'Anúncios', imageUrl: '', color: 'bg-red-500' },
  { id: '3', page: 'social-post-generator', icon: 'fas fa-share-nodes', title: 'Gerador de Artes para Redes Sociais', shortTitle: 'Artes Sociais', description: 'Crie posts visuais com a sua marca, conteúdo e o poder da IA.', category: 'Redes Sociais', imageUrl: '', color: 'bg-pink-500' },
  { id: '4', page: 'post-suggestion-generator', icon: 'fas fa-lightbulb', title: 'Gerador de Sugestões de Posts', shortTitle: 'Sugestões de Posts', description: 'Receba ideias de posts, com título, conteúdo e hashtags.', category: 'Redes Sociais', imageUrl: '', color: 'bg-amber-500' },
  { id: '5', page: 'social-media-scheduling', icon: 'fas fa-calendar-alt', title: 'Calendário de Conteúdo', shortTitle: 'Calendário', description: 'Planeie, agende e visualize todas as suas publicações num só lugar.', category: 'Redes Sociais', imageUrl: '', color: 'bg-teal-500' },
  { id: '6', page: 'cover-photo-generator', icon: 'fas fa-image', title: 'Gerador de Capas (Facebook/YouTube)', shortTitle: 'Gerador de Capas', description: 'Desenvolva capas profissionais para as suas redes sociais.', category: 'Conteúdo Visual', imageUrl: '', color: 'bg-indigo-500' },
  { id: '7', page: 'avatar-generator', icon: 'fas fa-user-circle', title: 'Gerador de Avatar para Redes Sociais', shortTitle: 'Gerador de Avatar', description: 'Crie um avatar personalizado para os seus perfis online.', category: 'Identidade Visual', imageUrl: '', color: 'bg-lime-500' },
  { id: '8', page: 'magic-text-editor', icon: 'fas fa-wand-magic-sparkles', title: 'Editor de Texto Mágico', shortTitle: 'Editor Mágico', description: 'Gere rascunhos, ideias, legendas e muito mais a partir de um simples prompt.', category: 'Conteúdo de Texto', imageUrl: '', color: 'bg-purple-500' },
  { id: '9', page: 'google-search-assistant', icon: 'fas fa-search', title: 'Assistente de Pesquisa IA', shortTitle: 'Pesquisa IA', description: 'Respostas atualizadas e com fontes, com o poder da Pesquisa Google.', category: 'Conteúdo de Texto', imageUrl: '', color: 'bg-blue-500' },
  { id: '10', page: 'image-generator', icon: 'fas fa-magic-wand-sparkles', title: 'Gerador de Imagens IA', shortTitle: 'Gerador de Imagens', description: 'Crie imagens únicas e de alta qualidade a partir de texto.', category: 'Conteúdo Visual', imageUrl: '', color: 'bg-fuchsia-600' },
  { id: '11', page: 'video-generator', icon: 'fas fa-film', title: 'Gerador de Vídeo com IA', shortTitle: 'Gerador de Vídeos', description: 'Crie uma cena de vídeo a partir da sua imaginação.', category: 'Conteúdo Visual', imageUrl: '', color: 'bg-violet-500' },
  { id: '12', page: 'animated-gif-generator', icon: 'fas fa-play-circle', title: 'Criador de GIFs Animados', shortTitle: 'Criador de GIFs', description: 'Transforme texto em animações curtas e divertidas (em MP4).', category: 'Conteúdo Visual', imageUrl: '', color: 'bg-teal-500' },
  { id: '13', page: 'video-to-video-generator', icon: 'fas fa-retweet', title: 'Gerador de Vídeo para Vídeo', shortTitle: 'Vídeo para Vídeo', description: 'Envie um vídeo, descreva a alteração e crie uma nova cena.', category: 'Conteúdo Visual', imageUrl: '', color: 'bg-cyan-500' },
  { id: '14', page: 'sound-studio', icon: 'fas fa-waveform', title: 'Estúdio do Som com IA', shortTitle: 'Estúdio do Som', description: 'Crie narrações, trilhas sonoras e efeitos para seus projetos.', category: 'Studio do Som', imageUrl: '', color: 'bg-rose-500' },
  { id: '15', page: 'logo-generator', icon: 'fas fa-gem', title: 'Gerador de Logomarca', shortTitle: 'Gerador de Logos', description: 'Crie uma identidade visual única para a sua empresa com IA.', category: 'Identidade Visual', imageUrl: '', color: 'bg-blue-500' },
  { id: '16', page: 'mascot-generator', icon: 'fas fa-dragon', title: 'Gerador de Mascote com IA', shortTitle: 'Gerador de Mascotes', description: 'Crie um mascote único para a sua marca ou projeto.', category: 'Identidade Visual', imageUrl: '', color: 'bg-orange-500' },
  { id: '17', page: 'business-card-generator', icon: 'fas fa-id-card', title: 'Gerador de Cartão de Visita', shortTitle: 'Cartão de Visita', description: 'Crie um cartão de visita profissional em segundos.', category: 'Papelaria', imageUrl: '', color: 'bg-gray-500' },
  { id: '18', page: 'digital-card-generator', icon: 'fas fa-mobile-alt', title: 'Gerador de Cartão Digital', shortTitle: 'Cartão Digital', description: 'Crie cartões de visita digitais e interativos com IA.', category: 'Papelaria', imageUrl: '', color: 'bg-teal-500' },
  { id: '19', page: 'email-signature-generator', icon: 'fas fa-at', title: 'Gerador de Assinatura de E-mail', shortTitle: 'Assinatura de E-mail', description: 'Crie assinaturas de e-mail em HTML profissionais e compatíveis.', category: 'Papelaria', imageUrl: '', color: 'bg-gray-500' },
  { id: '20', page: 'landing-page-generator', icon: 'fas fa-file-alt', title: 'Gerador de Landing Page', shortTitle: 'Landing Pages', description: 'Transforme sua ideia em uma página de alta conversão em minutos.', category: 'Web', imageUrl: '', color: 'bg-indigo-500' },
  { id: '21', page: 'website-banner-generator', icon: 'fas fa-desktop', title: 'Gerador de Banners para Sites', shortTitle: 'Banners para Sites', description: 'Crie banners impactantes para o seu site, blog ou e-commerce.', category: 'Web', imageUrl: '', color: 'bg-cyan-500' },
  { id: '22', page: 'invitation-generator', icon: 'fas fa-envelope-open-text', title: 'Gerador de Convites com IA', shortTitle: 'Gerador de Convites', description: 'Crie convites personalizados para qualquer evento em segundos.', category: 'Marketing e Eventos', imageUrl: '', color: 'bg-rose-400' },
  { id: '23', page: 'party-flyer-generator', icon: 'fas fa-glass-cheers', title: 'Gerador de Flyer para Festas', shortTitle: 'Flyers para Festas', description: 'Crie flyers chamativos para os seus eventos em segundos.', category: 'Marketing e Eventos', imageUrl: '', color: 'bg-pink-500' },
  { id: '24', page: 'menu-generator', icon: 'fas fa-utensils', title: 'Gerador de Cardápios', shortTitle: 'Gerador de Cardápios', description: 'Crie um cardápio profissional para o seu negócio.', category: 'Marketing e Eventos', imageUrl: '', color: 'bg-stone-500' },
  { id: '25', page: 'promotional-banner-generator', icon: 'fas fa-ad', title: 'Gerador de Faixas Promocionais', shortTitle: 'Faixas Promocionais', description: 'Crie faixas e banners de grande formato para as suas campanhas.', category: 'Marketing e Eventos', imageUrl: '', color: 'bg-yellow-500' },
  { id: '26', page: 'backdrop-generator', icon: 'fas fa-person-booth', title: 'Gerador de Backdrops e Totens', shortTitle: 'Backdrops e Totens', description: 'Crie designs de grande impacto para seus eventos e espaços.', category: 'Marketing e Eventos', imageUrl: '', color: 'bg-indigo-500' },
  { id: '27', page: 'pos-display-generator', icon: 'fas fa-store-alt', title: 'Gerador de Display de PDV', shortTitle: 'Display de PDV', description: 'Crie materiais para ponto de venda que captam a atenção e vendem.', category: 'Marketing e Eventos', imageUrl: '', color: 'bg-green-500' },
  { id: '28', page: 'signage-generator', icon: 'fas fa-map-signs', title: 'Gerador de Placas e Letreiros', shortTitle: 'Placas e Letreiros', description: 'Crie sinalização interna e externa para o seu negócio.', category: 'Marketing e Eventos', imageUrl: '', color: 'bg-orange-500' },
  { id: '29', page: 'souvenir-generator', icon: 'fas fa-gift', title: 'Gerador de Lembranças com IA', shortTitle: 'Gerador de Lembranças', description: 'Crie mockups de lembranças como canecas e imãs.', category: 'Design e Mockups', imageUrl: '', color: 'bg-pink-500' },
  { id: '30', page: 'mockup-generator', icon: 'fas fa-tshirt', title: 'Gerador de Mockups com IA', shortTitle: 'Gerador de Mockups', description: 'Crie mockups realistas para seus produtos em segundos.', category: 'Design e Mockups', imageUrl: '', color: 'bg-amber-500' },
  { id: '31', page: 't-shirt-design-generator', icon: 'fas fa-tshirt', title: 'Gerador de Estampas para Camisetas', shortTitle: 'Estampas de Camisetas', description: 'Crie designs e estampas exclusivas para vestuário com IA.', category: 'Design e Mockups', imageUrl: '', color: 'bg-lime-500' },
  { id: '32', page: 'book-cover-generator', icon: 'fas fa-book', title: 'Gerador de Capas de Livros', shortTitle: 'Capas de Livros', description: 'Crie capas de livros e e-books profissionais com IA.', category: 'Publicações', imageUrl: '', color: 'bg-amber-700' },
  { id: '33', page: 'presentation-slide-generator', icon: 'fas fa-file-powerpoint', title: 'Gerador de Slides de Apresentação', shortTitle: 'Slides de Apresentação', description: 'Crie slides visualmente impactantes para as suas apresentações.', category: 'Publicações', imageUrl: '', color: 'bg-rose-500' },
  { id: '34', page: 'interior-designer', icon: 'fas fa-couch', title: 'Designer de Interiores com IA', shortTitle: 'Designer de Interiores', description: 'Reinvente qualquer espaço. Envie uma foto e escolha um novo estilo.', category: 'Design de Ambientes', imageUrl: '', color: 'bg-orange-500' },
  { id: '35', page: 'letterhead-generator', icon: 'fas fa-file-invoice', title: 'Gerador de Papel Timbrado', shortTitle: 'Papel Timbrado', description: 'Crie papéis timbrados profissionais com seu logo e informações.', category: 'Papelaria', imageUrl: '', color: 'bg-slate-500' },
  { id: '36', page: 'corporate-folder-generator', icon: 'fas fa-folder', title: 'Gerador de Pastas Corporativas', shortTitle: 'Pastas Corporativas', description: 'Desenvolva o design da capa de pastas para propostas e documentos.', category: 'Papelaria', imageUrl: '', color: 'bg-gray-700' },
  { id: '37', page: 'sticker-label-generator', icon: 'fas fa-tags', title: 'Gerador de Etiquetas Adesivas', shortTitle: 'Etiquetas Adesivas', description: 'Crie etiquetas e rótulos para seus produtos e embalagens.', category: 'Papelaria', imageUrl: '', color: 'bg-green-500' },
  { id: '38', page: 'planner-generator', icon: 'fas fa-calendar-day', title: 'Gerador de Agendas e Calendários', shortTitle: 'Agendas e Calendários', description: 'Crie capas personalizadas para agendas e calendários.', category: 'Papelaria', imageUrl: '', color: 'bg-sky-500' },
  { id: '39', page: 'notepad-and-envelope-generator', icon: 'fas fa-sticky-note', title: 'Gerador de Blocos e Envelopes', shortTitle: 'Blocos e Envelopes', description: 'Crie designs de papelaria corporativa personalizados.', category: 'Papelaria', imageUrl: '', color: 'bg-stone-500' },
  { id: '40', page: 'badge-and-uniform-generator', icon: 'fas fa-id-badge', title: 'Gerador de Crachás e Uniformes', shortTitle: 'Crachás e Uniformes', description: 'Visualize seu logo em crachás e uniformes realistas.', category: 'Design e Mockups', imageUrl: '', color: 'bg-slate-500' },
  { id: '41', page: 'personalized-pen-generator', icon: 'fas fa-pen-alt', title: 'Gerador de Canetas Personalizadas', shortTitle: 'Canetas Personalizadas', description: 'Crie mockups de canetas personalizadas com o seu logo.', category: 'Design e Mockups', imageUrl: '', color: 'bg-red-500' },
  { id: '42', page: 'storybook-generator', icon: 'fas fa-book-open', title: 'Gerador de Storybook com IA', shortTitle: 'Storybook Infantil', description: 'Crie histórias infantis ilustradas em minutos.', category: 'Kids & Família', imageUrl: '', color: 'bg-emerald-500' },
  { id: '43', page: 'coloring-book-generator', icon: 'fas fa-pencil-ruler', title: 'Gerador de Desenhos para Colorir', shortTitle: 'Desenhos para Colorir', description: 'Crie páginas de colorir personalizadas para crianças.', category: 'Kids & Família', imageUrl: '', color: 'bg-yellow-400' },
  { id: '44', page: 'game-generator', icon: 'fas fa-gamepad', title: 'Gerador de Jogos Infantis', shortTitle: 'Jogos Infantis', description: 'Crie conceitos de jogos de tabuleiro e brincadeiras para crianças.', category: 'Kids & Família', imageUrl: '', color: 'bg-red-500' },
  { id: '45', page: 'contract-generator', icon: 'fas fa-file-signature', title: 'Gerador de Contratos com IA', shortTitle: 'Gerador de Contratos', description: 'Crie rascunhos de contratos de prestação de serviços.', category: 'Documentos', imageUrl: '', color: 'bg-gray-600' },
  { id: '46', page: 'ebook-generator', icon: 'fas fa-book-reader', title: 'Gerador de E-books com IA', shortTitle: 'Gerador de E-books', description: 'Transforme uma ideia num e-book completo, com capa e conteúdo.', category: 'Publicações', imageUrl: '', color: 'bg-indigo-600' },
  { id: '47', page: 'master-prompt-generator', icon: 'fas fa-scroll', title: 'Gerador de Prompt Mestre', shortTitle: 'Prompt Mestre', description: 'Crie prompts detalhados para obter os melhores resultados da IA.', category: 'Conteúdo de Texto', imageUrl: '', color: 'bg-cyan-500' },
  { id: '48', page: 'site-generator', icon: 'fas fa-globe-americas', title: 'Gerador de Site Completo', shortTitle: 'Site Completo', description: 'Gere um site HTML completo a partir de um arquivo JSON de configuração.', category: 'Web', imageUrl: '', color: 'bg-green-600' },
];

let mockTestimonials: Testimonial[] = [
    { id: '1', quote: 'A Publixy transformou a forma como criamos conteúdo. O que antes levava dias, agora fazemos em minutos. É revolucionário!', author: 'Ana Silva', title: 'CEO da InovaTech', avatar: 'https://i.pravatar.cc/150?img=1' },
    { id: '2', quote: 'Como freelancer, esta ferramenta é indispensável. Consigo atender mais clientes com uma qualidade incrível. Recomendo!', author: 'Carlos Pereira', title: 'Consultor de Marketing', avatar: 'https://i.pravatar.cc/150?img=2' },
    { id: '3', quote: 'A geração de criativos para anúncios é simplesmente fantástica. Aumentamos nossa taxa de conversão em 30% desde que começámos a usar.', author: 'Beatriz Costa', title: 'Gerente de E-commerce', avatar: 'https://i.pravatar.cc/150?img=3' },
];

let mockPricingPlans: PricingPlan[] = [
    { id: '1', name: 'Essencial', description: '', price: '49,90', period: '/mês', features: ['50 créditos de IA/mês', 'Acesso a todas as ferramentas', 'Suporte por e-mail'], isPopular: false, ctaLink: '#', availability: 'Para iniciantes', ctaText: 'Começar Agora' },
    { id: '2', name: 'Profissional', description: '', price: '99,90', period: '/mês', features: ['200 créditos de IA/mês', 'Acesso a todas as ferramentas', 'Kit de Marca', 'Suporte prioritário'], isPopular: true, ctaLink: '#', availability: 'Mais popular', ctaText: 'Assinar Agora' },
    { id: '3', name: 'Agência', description: '', price: '249,90', period: '/mês', features: ['1000 créditos de IA/mês', 'Múltiplos utilizadores', 'Kit de Marca', 'API de acesso', 'Suporte dedicado'], isPopular: false, ctaLink: '#', availability: 'Para equipas', ctaText: 'Contactar Vendas' },
];

let mockFaqs: FaqItem[] = [
    { id: '1', question: 'O que são créditos de IA?', answer: 'Créditos de IA são a moeda que você usa para gerar conteúdo. Cada tipo de geração (imagem, texto, etc.) consome uma quantidade diferente de créditos.' },
    { id: '2', question: 'Posso cancelar a minha assinatura a qualquer momento?', answer: 'Sim, você pode cancelar sua assinatura a qualquer momento através do painel da sua conta. O seu acesso permanecerá ativo até o final do período de faturação.' },
    { id: '3', question: 'As imagens geradas são livres de direitos autorais?', answer: 'Sim, todas as imagens que você gera com a sua assinatura são suas para usar como quiser, inclusive para fins comerciais, sem a necessidade de atribuição.' },
    { id: '4', question: 'Como funciona o suporte?', answer: 'Oferecemos suporte por e-mail para todos os planos. Os planos Profissional e Agência têm acesso a suporte prioritário para respostas mais rápidas.' },
];

// --- SERVICE FUNCTIONS ---

// Generic error handler
const handleMockError = (context: string) => {
    console.error(`Mock Firebase error in ${context}`);
    throw new Error(`Failed to ${context}. See console for details.`);
};

const simulateDelay = () => new Promise(resolve => setTimeout(resolve, 200));

// Banners
export const getBanners = async (): Promise<Banner[]> => {
    await simulateDelay();
    return [...mockBanners];
};
export const addBanner = async (banner: Omit<Banner, 'id'>) => {
    await simulateDelay();
    const newBanner = { ...banner, id: Date.now().toString() };
    mockBanners.push(newBanner);
};
export const updateBanner = async (id: string, updates: Partial<Banner>) => {
    await simulateDelay();
    mockBanners = mockBanners.map(b => b.id === id ? { ...b, ...updates } : b);
};
export const deleteBanner = async (id: string) => {
    await simulateDelay();
    mockBanners = mockBanners.filter(b => b.id !== id);
};

// Studio Tools
export const getTools = async (): Promise<StudioTool[]> => {
    await simulateDelay();
    return [...mockTools];
};
export const addTool = async (tool: Omit<StudioTool, 'id'>) => {
    await simulateDelay();
    const newTool = { ...tool, id: Date.now().toString() };
    mockTools.push(newTool);
};
export const updateTool = async (id: string, updates: Partial<StudioTool>) => {
    await simulateDelay();
    mockTools = mockTools.map(t => t.id === id ? { ...t, ...updates } : t);
};
export const deleteTool = async (id: string) => {
    await simulateDelay();
    mockTools = mockTools.filter(t => t.id !== id);
};

// Testimonials
export const getTestimonials = async (): Promise<Testimonial[]> => {
    await simulateDelay();
    return [...mockTestimonials];
};
export const addTestimonial = async (testimonial: Omit<Testimonial, 'id'>) => {
    await simulateDelay();
    const newTestimonial = { ...testimonial, id: Date.now().toString() };
    mockTestimonials.push(newTestimonial);
};
export const updateTestimonial = async (id: string, updates: Partial<Testimonial>) => {
    await simulateDelay();
    mockTestimonials = mockTestimonials.map(t => t.id?.toString() === id ? { ...t, ...updates } : t);
};
export const deleteTestimonial = async (id: string) => {
    await simulateDelay();
    mockTestimonials = mockTestimonials.filter(t => t.id?.toString() !== id);
};

// Pricing Plans
export const getPricingPlans = async (): Promise<PricingPlan[]> => {
    await simulateDelay();
    return [...mockPricingPlans];
};
export const addPricingPlan = async (plan: Omit<PricingPlan, 'id'>) => {
    await simulateDelay();
    const newPlan = { ...plan, id: Date.now().toString() };
    mockPricingPlans.push(newPlan);
};
export const updatePricingPlan = async (id: string, updates: Partial<PricingPlan>) => {
    await simulateDelay();
    mockPricingPlans = mockPricingPlans.map(p => p.id === id ? { ...p, ...updates } : p);
};
export const deletePricingPlan = async (id: string) => {
    await simulateDelay();
    mockPricingPlans = mockPricingPlans.filter(p => p.id !== id);
};

// FAQs
export const getFaqs = async (): Promise<FaqItem[]> => {
    await simulateDelay();
    return [...mockFaqs];
};
export const addFaq = async (faq: Omit<FaqItem, 'id'>) => {
    await simulateDelay();
    const newFaq = { ...faq, id: Date.now().toString() };
    mockFaqs.push(newFaq);
};
export const updateFaq = async (id: string, updates: Partial<FaqItem>) => {
    await simulateDelay();
    mockFaqs = mockFaqs.map(f => f.id?.toString() === id ? { ...f, ...updates } : f);
};
export const deleteFaq = async (id: string) => {
    await simulateDelay();
    mockFaqs = mockFaqs.filter(f => f.id?.toString() !== id);
};