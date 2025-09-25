import React from 'react';

interface ProfessionalsPageProps {
    type: 'Youtubers' | 'Influencers' | 'Agencies' | 'Freelancers';
}

const contentMap = {
    Youtubers: {
        headline: "Transforme seu Canal no YouTube com Publixy",
        subheadline: "Chega de perder tempo criando roteiros, thumbnails ou editando vídeos! Com Publixy você tem uma equipe inteira em um só serviço: roteirista, designer, editor de vídeo e gestor de tráfego.",
        benefits: [
            { icon: 'fas fa-check-circle', title: 'Qualidade na Hora', text: 'Conteúdo de alta qualidade entregue instantaneamente.' },
            { icon: 'fas fa-clock', title: 'Agendamento Inteligente', text: 'Vídeos automáticos nos melhores horários.' },
            { icon: 'fas fa-chart-line', title: 'Mais Engajamento', text: 'Aumente seus inscritos e seu impacto.' },
            { icon: 'fas fa-file-signature', title: 'Sem Burocracia', text: 'Sem vínculo empregatício e sem dor de cabeça.' },
        ],
        ctaText: "Quero Transformar Meu Canal",
        focusText: "criar e se conectar com seu público!"
    },
    Influencers: {
        headline: "Transforme suas Redes Sociais com Publixy",
        subheadline: "Chega de perder tempo criando posts, vídeos ou textos! Com Publixy você tem uma equipe inteira em um só serviço: designer, animador gráfico, copywriter e gestor de tráfego.",
        benefits: [
            { icon: 'fas fa-check-circle', title: 'Qualidade na Hora', text: 'Conteúdo de alta qualidade entregue instantaneamente.' },
            { icon: 'fas fa-clock', title: 'Agendamento Inteligente', text: 'Posts automáticos nos melhores horários.' },
            { icon: 'fas fa-chart-line', title: 'Mais Engajamento', text: 'Aumente seus seguidores e seu impacto.' },
            { icon: 'fas fa-file-signature', title: 'Sem Burocracia', text: 'Sem vínculo empregatício e sem dor de cabeça.' },
        ],
        ctaText: "Quero Transformar Minhas Redes",
        focusText: "criar e se conectar com seu público!"
    },
    Agencies: {
        headline: "Transforme sua Agência com Publixy",
        subheadline: "Pare de contratar múltiplos profissionais e perder tempo com processos demorados! Com Publixy você tem uma equipe completa em um só serviço: designer, animador gráfico, copywriter e gestor de tráfego.",
        benefits: [
            { icon: 'fas fa-check-circle', title: 'Qualidade na Hora', text: 'Conteúdo de alta qualidade entregue instantaneamente.' },
            { icon: 'fas fa-cogs', title: 'Gestão Completa', text: 'Agendamento automático e gestão de redes sociais.' },
            { icon: 'fas fa-users', title: 'Substitui 4 Profissionais', text: 'Um único serviço eficiente para a sua equipe.' },
            { icon: 'fas fa-file-signature', title: 'Sem Burocracia', text: 'Sem vínculo empregatício e sem dor de cabeça.' },
        ],
        ctaText: "Quero Transformar Minha Agência",
        focusText: "resultados superiores para seus clientes!"
    },
    Freelancers: {
        headline: "Potencialize seu Trabalho com Publixy",
        subheadline: "Pare de perder horas criando conteúdo, posts, vídeos e textos! Com Publixy você tem uma equipe inteira em um só serviço: designer, animador gráfico, copywriter e gestor de tráfego.",
        benefits: [
            { icon: 'fas fa-check-circle', title: 'Qualidade na Hora', text: 'Conteúdo de alta qualidade entregue instantaneamente.' },
            { icon: 'fas fa-cogs', title: 'Gestão Completa', text: 'Agendamento automático e gestão de redes sociais.' },
            { icon: 'fas fa-chart-line', title: 'Mais Produtividade', text: 'Atenda mais clientes e obtenha mais resultados.' },
            { icon: 'fas fa-file-signature', title: 'Sem Burocracia', text: 'Sem vínculo empregatício e sem dores de cabeça.' },
        ],
        ctaText: "Quero Transformar Meu Trabalho",
        focusText: "entregar resultados para seus clientes!"
    }
};

const ProfessionalsPage: React.FC<ProfessionalsPageProps> = ({ type }) => {
    const content = contentMap[type];

    return (
        <section className="p-4 sm:p-6 md:p-8">
            <div className="text-center mb-12">
                <h2 className="text-4xl font-bold text-gray-900">🚀 {content.headline}</h2>
                <p className="mt-4 text-gray-600 max-w-3xl mx-auto">{content.subheadline}</p>
            </div>

            <div className="my-16">
                <h3 className="text-3xl font-bold text-center text-gray-900 mb-8">O que você ganha:</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
                    {content.benefits.map(benefit => (
                         <div key={benefit.title} className="bg-white p-6 rounded-lg border border-gray-200 shadow-md">
                             <i className={`${benefit.icon} text-3xl text-green-500 mb-4`}></i>
                             <h4 className="font-bold text-xl mb-2 text-gray-800">{benefit.title}</h4>
                             <p className="text-gray-600">{benefit.text}</p>
                         </div>
                    ))}
                </div>
            </div>
            <div className="bg-purple-50 p-8 rounded-lg text-center border border-purple-200">
                <p className="text-xl italic text-gray-700">💡 Substitua 4 profissionais por um único serviço eficiente e foque no que importa: <strong className="text-purple-700">{content.focusText}</strong></p>
                <a href="#" className="btn-primary inline-block text-white font-bold py-4 px-8 rounded-md text-lg mt-8">🔥 {content.ctaText}</a>
            </div>
        </section>
    );
};

export default ProfessionalsPage;