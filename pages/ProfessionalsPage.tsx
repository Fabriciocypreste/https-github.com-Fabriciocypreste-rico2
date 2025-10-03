import React from 'react';

interface ProfessionalsPageProps {
    type: 'Youtubers' | 'Influencers' | 'Agencies' | 'Freelancers';
}

const contentMap = {
    Agencies: {
        headline: "Transforme sua Agência com a Publixy",
        highlight: "Agência",
        subheadline: "Cansado de gerir múltiplos freelancers, ferramentas caras e prazos apertados? Sabemos que escalar uma agência mantendo a qualidade e a lucratividade é um desafio constante.",
        solutionTitle: "Sua Equipe Criativa e de Performance, Escalável e Sob Demanda",
        solutionText: "A Publixy funciona como uma extensão da sua agência. Substitua os custos de múltiplos profissionais por uma única assinatura inteligente. Entregue campanhas completas — do criativo à gestão de tráfego — em tempo recorde, aumentando sua margem de lucro e a satisfação dos seus clientes.",
        benefits: [
            { icon: 'fas fa-dollar-sign', title: 'Reduza Custos Fixos', text: 'Substitua até 4 profissionais (designer, copy, social media, gestor de tráfego) por um único custo variável.' },
            { icon: 'fas fa-rocket', title: 'Acelere as Entregas', text: 'Crie e aprove campanhas em minutos, não em dias. Impressione seus clientes com uma agilidade sem precedentes.' },
            { icon: 'fas fa-chart-pie', title: 'Aumente a Lucratividade', text: 'Atenda mais clientes com a mesma equipe, otimizando seus recursos e maximizando sua margem de lucro.' },
            { icon: 'fas fa-award', title: 'Qualidade Consistente', text: 'Garanta um padrão de alta qualidade em todos os criativos e textos, fortalecendo a marca dos seus clientes.' },
        ],
        howWeHelp: {
            title: "Como a Publixy Potencializa sua Agência:",
            items: [
                "Criação de criativos de alta conversão para Meta Ads e Google Ads.",
                "Geração de copy persuasiva para anúncios, posts e landing pages.",
                "Desenvolvimento de calendários de conteúdo completos para redes sociais.",
                "Criação de vídeos e GIFs para campanhas dinâmicas.",
                "Agendamento e gestão de múltiplas contas de clientes em um só lugar.",
            ]
        },
        ctaText: "Quero Escalar Minha Agência",
        focusText: "entregar resultados superiores para seus clientes!"
    },
    Youtubers: {
        headline: "Eleve o Nível do seu Canal no YouTube com a Publixy",
        highlight: "Canal no YouTube",
        subheadline: "Você ama criar vídeos, mas odeia o trabalho demorado de roteirizar, criar thumbnails, e promover nas redes sociais? A gente entende. A rotina de um Youtuber de sucesso vai muito além de ligar a câmera.",
        solutionTitle: "Sua Equipe de Produção em um Clique",
        solutionText: "A Publixy é a sua equipe de produção virtual. Deixe a nossa IA cuidar das tarefas que consomem seu tempo para que você possa focar no que faz de melhor: criar conteúdo incrível e se conectar com sua audiência.",
        benefits: [
            { icon: 'fas fa-lightbulb', title: 'Ideias Infinitas', text: 'Nunca mais sofra com bloqueio criativo. Gere roteiros e ideias de vídeo em segundos.' },
            { icon: 'fas fa-image', title: 'Thumbnails Irresistíveis', text: 'Crie capas que se destacam e aumentam sua taxa de cliques (CTR) sem precisar ser um designer.' },
            { icon: 'fas fa-share-square', title: 'Divulgação Automática', text: 'Gere e agende posts para Instagram, TikTok e outras redes para promover seus vídeos novos.' },
            { icon: 'fas fa-chart-line', title: 'Crescimento Acelerado', text: 'Com conteúdo de alta qualidade e divulgação consistente, seu canal vai decolar.' },
        ],
        howWeHelp: {
            title: "Como a Publixy Acelera o seu Canal:",
            items: [
                "Geração de roteiros e estruturas de vídeo.",
                "Criação de thumbnails personalizadas e de alta conversão.",
                "Ideias de títulos e descrições otimizadas para SEO.",
                "Criação de shorts e reels a partir dos seus vídeos longos.",
                "Agendamento de posts para divulgar seu conteúdo em todas as redes.",
            ]
        },
        ctaText: "Quero Profissionalizar Meu Canal",
        focusText: "criar o conteúdo que você ama!"
    },
    Freelancers: {
        headline: "Potencialize seu Trabalho de Freelancer com a Publixy",
        highlight: "Freelancer",
        subheadline: "Ser freelancer significa ser designer, copywriter, estrategista e vendedor ao mesmo tempo. Equilibrar a entrega de qualidade com a prospecção de novos clientes é um desafio diário que limita seu crescimento.",
        solutionTitle: "Sua Agência Pessoal de Bolso",
        solutionText: "Com a Publixy, você ganha superpoderes. Entregue o trabalho de uma equipe inteira com a agilidade de um único profissional. Ofereça mais serviços, atenda mais clientes e aumente seu faturamento sem precisar trabalhar mais horas.",
        benefits: [
            { icon: 'fas fa-bolt', title: 'Entregue 10x Mais Rápido', text: 'Crie campanhas e calendários de conteúdo em minutos, liberando seu tempo para novos projetos.' },
            { icon: 'fas fa-money-bill-wave', title: 'Aumente seu Faturamento', text: 'Ofereça pacotes de serviços mais completos (design + copy + gestão) e aumente o valor do seu ticket médio.' },
            { icon: 'fas fa-user-shield', title: 'Concorra com Agências', text: 'Entregue resultados de alta qualidade de forma consistente e posicione-se como um profissional de elite.' },
            { icon: 'fas fa-briefcase', title: 'Mais Serviços, Zero Esforço', text: 'Adicione criação de vídeos, landing pages e muito mais ao seu portfólio sem precisar aprender novas habilidades.' },
        ],
        howWeHelp: {
            title: "Como a Publixy Transforma seu Trabalho:",
            items: [
                "Criação de artes e textos para redes sociais de múltiplos clientes.",
                "Geração de anúncios de alta performance para Meta e Google.",
                "Desenvolvimento de landing pages para capturar leads.",
                "Criação de identidade visual (logos, cartões de visita) para seus clientes.",
                "Agendamento de posts para garantir a consistência das publicações.",
            ]
        },
        ctaText: "Quero Potencializar Meu Trabalho",
        focusText: "entregar resultados incríveis para seus clientes!"
    },
    Influencers: {
        headline: "Transforme sua Influência em um Império de Conteúdo",
        highlight: "Influência",
        subheadline: "A pressão por criar conteúdo novo e engajante todos os dias é enorme. Entre ideias, gravações, fotos e legendas, o risco de burnout é real e a falta de tempo impede você de fechar mais parcerias.",
        solutionTitle: "Sua Equipe de Conteúdo Pessoal",
        solutionText: "Imagine ter um social media, um designer e um copywriter trabalhando para você 24/7. A Publixy é exatamente isso. Nossa IA gera ideias, cria posts, escreve legendas e agenda tudo para você, garantindo que suas redes estejam sempre ativas e com um visual profissional.",
        benefits: [
            { icon: 'fas fa-brain', title: 'Fim do Bloqueio Criativo', text: 'Receba sugestões diárias de posts, stories e reels alinhadas ao seu nicho e à sua audiência.' },
            { icon: 'fas fa-paint-brush', title: 'Visual Profissional', text: 'Crie uma estética consistente e de alta qualidade para o seu feed sem precisar de habilidades de design.' },
            { icon: 'fas fa-clock', title: 'Economize Horas por Dia', text: 'Automatize a criação e o agendamento de conteúdo, liberando seu tempo para interagir com seguidores e fechar parcerias.' },
            { icon: 'fas fa-calendar-alt', title: 'Consistência Garantida', text: 'Planeje e agende o conteúdo de semanas ou meses em poucos minutos, mantendo sua audiência sempre engajada.' },
        ],
        howWeHelp: {
            title: "Como a Publixy Impulsiona sua Influência:",
            items: [
                "Geração de ideias de posts e roteiros para vídeos curtos.",
                "Criação de artes para o feed, stories e capas de reels.",
                "Redação de legendas autênticas e com chamadas para ação eficazes.",
                "Agendamento de todo o seu conteúdo em um calendário visual.",
                "Criação de Mídia Kits e landing pages para apresentar a parceiros.",
            ]
        },
        ctaText: "Quero Transformar Minhas Redes",
        focusText: "criar e se conectar com seu público!"
    }
};

const ProfessionalsPage: React.FC<ProfessionalsPageProps> = ({ type }) => {
    const content = contentMap[type];
    const headlineParts = content.headline.split(content.highlight);

    return (
        <div className="space-y-24 md:space-y-32">
            {/* Banner Section */}
            <section className="w-screen relative left-1/2 -translate-x-1/2 mt-[92px]">
                <div className="relative w-full h-[50vh] overflow-hidden">
                    <img
                        src="https://rmjconcept.com/ban2.png"
                        alt={`Banner para ${type}`}
                        className="absolute inset-0 w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/30"></div>
                </div>
            </section>
            
            {/* Hero Section */}
            <section className="text-center max-w-4xl mx-auto">
                <h1 className="text-4xl sm:text-6xl font-extrabold text-white">
                    {headlineParts[0]}
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-fuchsia-400">{content.highlight}</span>
                    {headlineParts[1]}
                </h1>
                <p className="mt-6 text-lg sm:text-xl text-slate-300 leading-relaxed">
                   {content.subheadline}
                </p>
            </section>
            
            {/* Solution Section */}
            <section className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                 <div className="relative flex justify-center items-center">
                     <img src="https://azim.commonsupport.com/Appway/images/resource/illustration-20.png" alt="Ilustração de pessoas colaborando" className="relative w-full max-w-lg h-auto animate-float" />
                </div>
                <div className="space-y-4">
                    <h2 className="text-3xl font-bold text-white">{content.solutionTitle}</h2>
                    <p className="text-slate-300 text-lg">
                        {content.solutionText}
                    </p>
                </div>
            </section>

            {/* How We Help Section */}
            <section className="container mx-auto">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-white">{content.howWeHelp.title}</h2>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 max-w-6xl mx-auto">
                    {content.howWeHelp.items.map((item, index) => (
                         <div key={index} className="bg-white/5 dark:bg-slate-900/30 backdrop-blur-xl p-6 rounded-xl border border-white/10 text-center flex flex-col items-center justify-center transition-all hover:bg-white/10 h-full">
                             <i className="fas fa-check-circle text-2xl text-teal-400 mb-3"></i>
                             <p className="text-sm font-medium text-slate-300">{item}</p>
                         </div>
                    ))}
                </div>
            </section>
            
            {/* Benefits Section */}
            <section className="container mx-auto">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-white">O que você ganha:</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {content.benefits.map(benefit => (
                         <div key={benefit.title} className="bg-white/5 dark:bg-slate-900/30 backdrop-blur-xl p-8 rounded-2xl border border-white/10 text-center flex flex-col items-center transition-transform hover:-translate-y-2 h-full shadow-2xl shadow-black/20">
                             <div className="flex-shrink-0 bg-gradient-to-br from-purple-500 to-fuchsia-500 p-4 rounded-full mb-4 ring-2 ring-white/20">
                                 <i className={`${benefit.icon} text-3xl text-white icon-interactive`}></i>
                             </div>
                             <h4 className="font-bold text-xl mb-2 text-white">{benefit.title}</h4>
                             <p className="text-slate-400 flex-grow">{benefit.text}</p>
                         </div>
                    ))}
                </div>
            </section>

            {/* Closing CTA Section */}
            <section className="container mx-auto text-center bg-gradient-to-br from-slate-900 to-indigo-950 p-10 rounded-2xl border border-white/10 shadow-2xl">
                <h3 className="text-xl italic text-slate-300 max-w-3xl mx-auto">
                    💡 Pare de perder tempo com tarefas repetitivas e foque no que realmente importa: <strong className="text-purple-300">{content.focusText}</strong>
                </h3>
                <a href="#pricing" className="mt-8 inline-block btn-primary text-lg font-bold py-4 px-10">🔥 {content.ctaText}</a>
            </section>
        </div>
    );
};

export default ProfessionalsPage;