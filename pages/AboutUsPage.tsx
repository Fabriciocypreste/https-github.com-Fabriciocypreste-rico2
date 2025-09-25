import React from 'react';

const StatCard: React.FC<{ value: string; label: string; icon: string }> = ({ value, label, icon }) => (
    <div className="bg-white/5 dark:bg-slate-900/30 backdrop-blur-xl p-8 rounded-2xl border border-white/10 text-center flex flex-col items-center transition-transform hover:-translate-y-2 h-full shadow-2xl shadow-black/20">
        <div className="flex-shrink-0 bg-gradient-to-br from-purple-500 to-fuchsia-500 p-4 rounded-full mb-4 ring-2 ring-white/20">
            <i className={`fas ${icon} text-3xl text-white`}></i>
        </div>
        <p className="text-5xl font-bold text-white">{value}</p>
        <p className="text-sm text-slate-300 mt-1">{label}</p>
    </div>
);

const AboutUsPage: React.FC = () => {
    return (
        <div className="space-y-24 md:space-y-32 py-8 sm:py-12">
            {/* Hero Section */}
            <section className="text-center max-w-4xl mx-auto">
                <h1 className="text-4xl sm:text-6xl font-extrabold text-white">
                    Nossa Missão é <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-fuchsia-400">Simplificar o Marketing</span> com Inteligência Artificial
                </h1>
                <p className="mt-6 text-lg sm:text-xl text-slate-300 leading-relaxed">
                   A Publixy nasceu de uma necessidade: tornar o marketing de alta qualidade acessível a todos, eliminando a complexidade e os custos elevados de uma agência tradicional.
                </p>
            </section>

            {/* Mission Section */}
            <section className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div className="space-y-4">
                    <h2 className="text-3xl font-bold text-white">Uma agência inteira na sua mão.</h2>
                    <p className="text-slate-300">
                        Somos um estúdio digital completo que reúne tudo o que precisa para criar, gerir e escalar o seu marketing: anúncios, vídeos, landing pages, artes sociais, logos e muito mais.
                    </p>
                    <p className="text-slate-400">
                        O que antes demorava dias ou custava milhares, agora faz em poucos cliques, focando no que realmente importa — crescer o seu negócio e encantar o seu público.
                    </p>
                </div>
                 <div className="relative flex justify-center items-center">
                     <img src="https://thetork.com/demos/html/torkgo/assets/images/banner/banner-thumb/01.png" alt="Foguete representando a missão da Publixy" className="relative w-full max-w-sm h-auto animate-float" />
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
            
            {/* Closing Section */}
            <section className="text-center max-w-4xl mx-auto">
                <h3 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-fuchsia-400">
                    Junte-se a nós e transforme seu tempo em resultados.
                </h3>
            </section>
        </div>
    );
};

export default AboutUsPage;