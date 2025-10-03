import React from 'react';

// Card para a seção de estatísticas
const StatCard: React.FC<{ value: string; label: string; icon: string }> = ({ value, label, icon }) => (
    <div className="content-card p-8 flex flex-col items-center text-center h-full group">
        <div className="flex-shrink-0 bg-gradient-to-br from-purple-500 to-fuchsia-500 p-4 rounded-full mb-4 ring-2 ring-white/20">
            <i className={`fas ${icon} text-3xl text-white icon-interactive`}></i>
        </div>
        <p className="text-5xl font-bold text-white">{value}</p>
        <p className="text-sm text-slate-300 mt-1">{label}</p>
    </div>
);

// Novo Card para a seção de valores
const ValueCard: React.FC<{ title: string; text: string; icon: string }> = ({ title, text, icon }) => (
    <div className="flex items-start space-x-4 group">
        <div className="flex-shrink-0 bg-purple-100 dark:bg-purple-900/50 p-4 rounded-full">
            <i className={`fas ${icon} text-xl text-purple-600 dark:text-purple-400 icon-interactive`}></i>
        </div>
        <div>
            <h3 className="text-lg font-semibold text-white">{title}</h3>
            <p className="text-slate-400">{text}</p>
        </div>
    </div>
);


const AboutUsPage: React.FC = () => {
    return (
        <div className="space-y-24 md:space-y-32">
             <section className="w-screen relative left-1/2 -translate-x-1/2 mt-[92px]">
                <div className="relative w-full h-[470px] overflow-hidden">
                    <img
                        src="https://rmjconcept.com/ban2.png"
                        alt="Banner da equipe Publixy"
                        className="absolute inset-0 w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/30"></div>
                </div>
            </section>

            {/* Hero Section */}
            <section className="text-center max-w-4xl mx-auto flex flex-col items-center">
                 <img src="https://rmjconcept.com/logotipo.png" alt="Publixy Logo" className="w-48 h-auto mb-6" />
                <h1 className="text-4xl sm:text-6xl font-extrabold text-white">
                    Nossa Missão é <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-fuchsia-400">Democratizar o Marketing</span> com Inteligência Artificial
                </h1>
                <p className="mt-6 text-lg sm:text-xl text-slate-300 leading-relaxed">
                   A Publixy nasceu de uma necessidade clara: tornar o marketing de alta performance acessível a todos, eliminando a complexidade e os custos proibitivos de uma agência tradicional.
                </p>
            </section>

            {/* Mission Section */}
            <section className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div className="space-y-6">
                    <h2 className="text-3xl font-bold text-white">Uma agência inteira na sua mão.</h2>
                    <p className="text-slate-300 text-lg">
                        Somos um estúdio digital completo que reúne tudo o que precisa para criar, gerir e escalar o seu marketing: anúncios, vídeos, landing pages, artes sociais, logos e muito mais.
                    </p>
                    <p className="text-slate-400">
                        O que antes demorava dias ou custava milhares, agora faz em poucos cliques, focando no que realmente importa — crescer o seu negócio e encantar o seu público.
                    </p>
                </div>
                 <div className="relative flex justify-center items-center">
                     <img src="https://azim.commonsupport.com/Appway/images/resource/illustration-20.png" alt="Ilustração de pessoas colaborando em uma ideia" className="relative w-full max-w-lg h-auto animate-float" />
                </div>
            </section>
            
            {/* Values Section */}
            <section className="container mx-auto">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-white">Os Nossos Valores</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                    <ValueCard icon="fa-rocket" title="Inovação Contínua" text="Estamos na vanguarda da tecnologia de IA para oferecer sempre as melhores e mais eficientes ferramentas." />
                    <ValueCard icon="fa-users" title="Foco no Cliente" text="O seu sucesso é o nosso sucesso. Criamos soluções que resolvem problemas reais para empreendedores e empresas." />
                    <ValueCard icon="fa-handshake" title="Acessibilidade" text="Acreditamos que todos merecem ter acesso a marketing de qualidade, independentemente do tamanho do seu orçamento." />
                </div>
            </section>
            
            {/* Stats Section */}
            <section className="container mx-auto">
                 <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-white">O impacto que geramos</h2>
                     <p className="mt-2 text-slate-400 max-w-2xl mx-auto">
                        Somos uma parceira estratégica que faz a diferença real nos negócios dos nossos clientes.
                    </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
                    <StatCard value="180+" label="Clientes Satisfeitos" icon="fa-users" />
                    <StatCard value="500k+" label="Conteúdos Gerados" icon="fa-magic-wand-sparkles" />
                    <StatCard value="95%" label="Redução de Custos" icon="fa-hand-holding-usd" />
                </div>
            </section>
            
            {/* Closing CTA Section */}
            <section className="container mx-auto text-center bg-gradient-to-br from-slate-900 to-indigo-950 p-10 rounded-2xl border border-white/10 shadow-2xl">
                <h3 className="text-3xl font-bold text-white">
                    Pronto para transformar o seu marketing?
                </h3>
                <p className="mt-4 text-slate-300 max-w-2xl mx-auto">
                    Junte-se a milhares de criadores que já estão a economizar tempo e a gerar mais resultados.
                </p>
                <a 
                    href="#tools" 
                    className="mt-8 inline-block btn-primary text-lg font-bold py-4 px-10"
                >
                    Comece a Criar Gratuitamente
                </a>
            </section>
        </div>
    );
};

export default AboutUsPage;