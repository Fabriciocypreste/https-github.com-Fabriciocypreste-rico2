import React from 'react';

const BenefitCard: React.FC<{ icon: string; title: string; text: string; delay?: number }> = ({ icon, title, text, delay = 0 }) => (
    <div className="bg-white p-6 rounded-lg border border-gray-200 text-center shadow-md" style={{ transitionDelay: `${delay}ms` }}>
        <i className={`${icon} text-3xl text-purple-600 p-4 rounded-full mb-4`}></i>
        <h3 className="font-bold text-xl mb-2 text-gray-900">{title}</h3>
        <p className="text-gray-600">{text}</p>
    </div>
);

const StepCard: React.FC<{ number: number; title: string; text: string; }> = ({ number, title, text }) => (
     <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group mt-8 first:mt-0">
        <div className="flex items-center justify-center w-10 h-10 rounded-full bg-purple-600 text-white text-lg font-bold md:absolute md:left-1/2 md:-translate-x-1/2" aria-hidden="true">{number}</div>
        <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white border border-gray-200 p-6 rounded-lg shadow-md">
            <h3 className="font-bold text-xl mb-2 text-gray-900">{title}</h3>
            <p className="text-gray-600">{text}</p>
        </div>
    </div>
);

const PaidTrafficServicePage: React.FC = () => {
    return (
        <section id="paid-traffic-service-page" className="bg-gray-50 p-8 rounded-lg">
            {/* Hero Section */}
            <div className="text-center py-16">
                <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 leading-tight">Criamos Campanhas de Anúncios de <span className="text-purple-600">Alta Performance</span> para Si</h1>
                <p className="mt-6 text-lg text-gray-600 max-w-2xl mx-auto">Somos especialistas em tráfego pago, criativos de anúncios, copywriting e otimização de campanhas no Facebook e Instagram.</p>
                <a href="#traffic-form" className="btn-primary inline-block text-white font-bold py-4 px-10 rounded-md text-lg mt-8 transition-transform hover:scale-105">Comece a Sua Campanha Agora</a>
            </div>
            {/* Benefits Section */}
            <div className="py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    <BenefitCard icon="fas fa-palette" title="Criativos Profissionais" text="Designs e vídeos à medida do seu negócio para captar a atenção do seu público." />
                    <BenefitCard icon="fas fa-pen-nib" title="Copy de Alta Conversão" text="Textos persuasivos que geram cliques e transformam interesse em ação." delay={100} />
                    <BenefitCard icon="fas fa-cogs" title="Otimização Completa" text="Configuramos, gerimos e otimizamos a sua campanha para o máximo ROI." delay={200} />
                    <BenefitCard icon="fab fa-meta" title="Integração com API Meta" text="Lançamos as suas campanhas de forma automatizada e eficiente." delay={300} />
                </div>
            </div>
            {/* Step-by-Step Section */}
            <div className="py-16">
                <h2 className="text-4xl font-bold text-gray-900 text-center mb-12">Como Funciona</h2>
                <div className="relative max-w-3xl mx-auto">
                    <div className="absolute left-1/2 top-0 h-full w-0.5 bg-gray-200 hidden md:block" aria-hidden="true"></div>
                    <StepCard number={1} title="Preencha o Formulário" text="Forneça os detalhes do seu negócio e os seus objetivos de campanha no nosso formulário detalhado." />
                    <StepCard number={2} title="Geração com IA" text="O nosso sistema gera criativos e textos de anúncio personalizados e de alta qualidade." />
                    <StepCard number={3} title="Lançamento Automático" text="A sua campanha é criada e lançada no Facebook & Instagram através da API da Meta." />
                </div>
            </div>
            {/* Form Section */}
            <div id="traffic-form" className="py-16">
                <h2 className="text-4xl font-bold text-gray-900 text-center mb-12">Configure a Sua Campanha</h2>
                <form className="max-w-3xl mx-auto bg-white p-8 rounded-lg space-y-6 border border-gray-200 shadow-xl" onSubmit={(e) => e.preventDefault()}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div><label className="block text-sm font-medium mb-1 text-gray-700">Nicho de Negócio</label><input type="text" className="w-full light-input p-2 rounded-md" placeholder="Ex: E-commerce de Moda" /></div>
                        <div><label className="block text-sm font-medium mb-1 text-gray-700">Objetivos</label><input type="text" className="w-full light-input p-2 rounded-md" placeholder="Ex: Aumentar Vendas" /></div>
                    </div>
                    <div><label className="block text-sm font-medium mb-1 text-gray-700">Público-Alvo</label><textarea rows={3} className="w-full light-textarea p-2 rounded-md" placeholder="Localização, demografia, interesses..."></textarea></div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div><label className="block text-sm font-medium mb-1 text-gray-700">Orçamento (por dia)</label><input type="text" className="w-full light-input p-2 rounded-md" placeholder="Ex: R$ 100" /></div>
                        <div><label className="block text-sm font-medium mb-1 text-gray-700">Duração da Campanha</label><input type="text" className="w-full light-input p-2 rounded-md" placeholder="Ex: 14 dias" /></div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div><label className="block text-sm font-medium mb-1 text-gray-700">Estilo de Criativo</label><select className="w-full light-select p-2 rounded-md"><option>Imagens</option><option>Vídeos</option><option>Carrossel</option></select></div>
                        <div><label className="block text-sm font-medium mb-1 text-gray-700">Call to Action</label><select className="w-full light-select p-2 rounded-md"><option>Saber Mais</option><option>Comprar Agora</option><option>Registar</option></select></div>
                    </div>
                    <div className="pt-4"><button type="submit" className="w-full btn-primary text-white font-bold py-4 px-10 rounded-md text-lg transition-transform hover:scale-105">Lançar a Minha Campanha</button></div>
                </form>
            </div>
        </section>
    );
};

export default PaidTrafficServicePage;