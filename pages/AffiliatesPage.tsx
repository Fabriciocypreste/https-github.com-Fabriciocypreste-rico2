import React, { useState } from 'react';
// FIX: Changed import to a relative path.
import { Page } from '../types';
import { studioTools } from '../constants';
import ToolCard from '../components/ToolCard';

// Card de Benefícios
const InfoCard: React.FC<{ icon: string; title: string; text: string; }> = ({ icon, title, text }) => (
    <div className="bg-white/5 dark:bg-slate-900/30 backdrop-blur-xl p-8 rounded-2xl border border-white/10 text-center flex flex-col items-center transition-transform hover:-translate-y-2 h-full shadow-2xl shadow-black/20">
        <div className="flex-shrink-0 bg-gradient-to-br from-purple-500 to-fuchsia-500 p-4 rounded-full mb-4 ring-2 ring-white/20">
            <i className={`fas ${icon} text-3xl text-white`}></i>
        </div>
        <h3 className="font-bold text-xl mb-2 text-white">{title}</h3>
        <p className="text-slate-300 flex-grow">{text}</p>
    </div>
);

// Card de Audiência
const AudienceCard: React.FC<{ icon: string; title: string; }> = ({ icon, title }) => (
     <div className="bg-white/5 dark:bg-slate-900/30 backdrop-blur-xl p-6 rounded-xl border border-white/10 text-center flex items-center space-x-4 transition-all hover:bg-white/10">
        <div className="flex-shrink-0 bg-gradient-to-br from-purple-500 to-fuchsia-500 p-3 rounded-full">
            <i className={`fas ${icon} text-xl text-white`}></i>
        </div>
        <h3 className="font-semibold text-md text-white">{title}</h3>
    </div>
);

// Card de Passos
const StepCard: React.FC<{ number: string; title: string; text: string; position: 'start' | 'center' | 'end' }> = ({ number, title, text, position }) => {
    const positionClasses = {
        start: 'md:items-start md:text-left',
        center: 'md:items-center md:text-center',
        end: 'md:items-end md:text-right',
    };
    const numberPositionClasses = {
        start: 'md:left-0 md:-translate-x-1/2',
        center: 'md:left-1/2 md:-translate-x-1/2',
        end: 'md:right-0 md:translate-x-1/2 md:left-auto',
    };

    return (
        <div className={`relative flex flex-col items-center text-center pt-16 md:pt-0 ${positionClasses[position]}`}>
            <div className={`absolute top-0 w-16 h-16 bg-fuchsia-500 text-white text-2xl font-bold rounded-full flex items-center justify-center border-4 border-slate-800 z-10 left-1/2 -translate-x-1/2 ${numberPositionClasses[position]}`}>
                {number}
            </div>
            <div className="md:pt-24">
                <h3 className="font-bold text-xl text-white">{title}</h3>
                <p className="text-slate-400 mt-2">{text}</p>
            </div>
        </div>
    );
};

interface AffiliatesPageProps {
    onNavigate: (page: string) => void;
}


const AffiliatesPage: React.FC<AffiliatesPageProps> = ({ onNavigate }) => {
    const [formData, setFormData] = useState({ name: '', email: '' });
    const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setFormStatus('submitting');
        // Simulate API call
        setTimeout(() => {
            setFormStatus('success');
            console.log('Form submitted:', formData);
        }, 1500);
    };

    return (
        <div className="space-y-24 md:space-y-32">
            {/* Hero Section */}
            <section className="relative text-center lg:text-left bg-gradient-to-br from-[#1C163A] via-[#0D0924] to-[#110D2D]">
                <div className="absolute -top-20 -left-20 w-96 h-96 bg-purple-500/20 rounded-full filter blur-3xl animate-blob"></div>
                <div className="absolute -bottom-20 -right-20 w-96 h-96 bg-fuchsia-500/20 rounded-full filter blur-3xl animate-blob animation-delay-2000"></div>
                
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center py-16 sm:py-20">
                    <div className="relative z-10">
                        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white leading-tight">
                           Monetize a Sua Influência, <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-fuchsia-400">Seja Parceiro do Futuro da IA</span>
                        </h1>
                        <p className="mt-6 text-lg text-slate-300">
                            Junte-se ao nosso programa de afiliados e transforme a sua rede em receita recorrente. Oferecemos um produto revolucionário, comissões atrativas e todo o suporte para você ter sucesso.
                        </p>
                        <a href="#affiliate-form" className="mt-8 inline-block btn-primary !text-lg !py-4 !px-10">
                            Quero ser Afiliado
                        </a>
                    </div>
                    <div className="relative z-10 mt-12 lg:mt-0">
                        <img src="https://sdmntpreastus2.oaiusercontent.com/files/00000000-34a0-61f6-b1f6-b026ceb998de/raw?se=2025-09-25T17%3A33%3A26Z&sp=r&sv=2024-08-04&sr=b&scid=d4499409-0ead-5707-97ad-0d720dac3a3d&skoid=24a7dec3-38fc-4904-b888-8abe0855c442&sktid=a48cca56-e6da-484e-a814-9c849652bcb3&skt=2025-09-24T21%3A36%3A00Z&ske=2025-09-25T21%3A36%3A00Z&sks=b&skv=2024-08-04&sig=wyQcujtueX3d7bmUR4xR0nv9XsBuhkmexVQ61u2tnTM%3D" alt="Programa de Afiliados Publixy" className="rounded-2xl shadow-2xl w-full max-w-lg mx-auto lg:max-w-none h-auto object-cover border-4 border-white/10" />
                        <div className="absolute -top-4 -left-4 sm:-left-8 bg-purple-500 text-white rounded-full p-4 flex flex-col items-center justify-center font-bold shadow-lg text-center leading-none">
                            <span className="text-3xl">15%</span>
                            <span className="text-xs uppercase tracking-wider">Recorrente</span>
                        </div>
                    </div>
                </div>
            </section>
            
            {/* Benefits Section */}
            <section className="bg-gradient-to-b from-[#1C163A] to-[#0D0924] py-20">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                     <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold text-white">Uma Parceria Vantajosa para Todos</h2>
                        <p className="mt-2 text-slate-400 max-w-2xl mx-auto">Oferecemos as melhores condições para que possa crescer connosco.</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        <InfoCard 
                            icon="fa-dollar-sign" 
                            title="Comissões Recorrentes" 
                            text="Receba 15% de comissão não apenas na primeira venda, mas em todas as renovações. Renda passiva de verdade."
                        />
                        <InfoCard 
                            icon="fa-rocket" 
                            title="Ferramentas que Convertem" 
                            text="Tenha acesso a um painel completo, links rastreáveis e materiais de marketing prontos para usar."
                        />
                        <InfoCard 
                            icon="fa-headset" 
                            title="Suporte e Insights" 
                            text="A nossa equipa dedicada está pronta para o ajudar a otimizar as suas campanhas e maximizar os seus ganhos."
                        />
                    </div>
                </div>
            </section>
            
            {/* Audience Section */}
            <section className="container mx-auto py-8 sm:py-12 px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-white">Para Quem é o Nosso Programa?</h2>
                     <p className="mt-2 text-slate-400 max-w-2xl mx-auto">
                        Se você tem uma audiência interessada em marketing, empreendedorismo e tecnologia, este programa é para si.
                    </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
                    <AudienceCard icon="fa-youtube" title="Criadores de Conteúdo" />
                    <AudienceCard icon="fa-newspaper" title="Bloggers e SEOs" />
                    <AudienceCard icon="fa-briefcase" title="Agências e Consultores" />
                    <AudienceCard icon="fa-users" title="Líderes de Comunidades" />
                </div>
            </section>

            {/* How it works Section */}
            <section className="container mx-auto py-8 sm:py-12 px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold text-white">Comece em 3 Passos Simples</h2>
                </div>
                <div className="relative">
                    <div className="hidden md:block absolute top-8 left-0 w-full h-0.5 bg-slate-700 -translate-y-1/2"></div>
                    <div className="hidden md:block absolute top-8 left-0 w-full h-0.5 bg-gradient-to-r from-purple-500 to-fuchsia-500 -translate-y-1/2"></div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-y-16 md:gap-x-8">
                        <StepCard position="start" number="1" title="Cadastre-se" text="Preencha o formulário e receba seu link de afiliado exclusivo em minutos."/>
                        <StepCard position="center" number="2" title="Partilhe" text="Use os nossos materiais para partilhar o seu link nas redes sociais, blog ou com a sua rede."/>
                        <StepCard position="end" number="3" title="Ganhe" text="Receba comissões por cada venda realizada através do seu link, de forma automática e segura."/>
                    </div>
                </div>
            </section>

             {/* Tools Section */}
            <section className="container mx-auto py-8 sm:py-12 px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-white">Um Produto que se Vende Sozinho</h2>
                    <p className="mt-2 text-slate-400 max-w-2xl mx-auto">
                        Promova um conjunto de ferramentas de IA de ponta que criadores e profissionais de marketing adoram usar todos os dias.
                    </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {studioTools.filter(t => [Page.MetaAdsGenerator, Page.VideoGenerator, Page.ImageGenerator, Page.LandingPage].includes(t.page as Page)).map(tool => (
                        <ToolCard
                            key={tool.page}
                            page={tool.page}
                            onNavigate={onNavigate}
                            icon={tool.icon}
                            title={tool.title}
                            description={tool.description}
                            className={tool.color}
                        />
                    ))}
                </div>
            </section>
            
            {/* Signup Form Section */}
            <section id="affiliate-form" className="container mx-auto py-8 sm:py-12 px-4 sm:px-6 lg:px-8">
                <div className="max-w-2xl mx-auto bg-gradient-to-br from-slate-900 to-indigo-950 p-8 rounded-2xl border border-white/10 shadow-2xl">
                    <h2 className="text-3xl font-bold text-white text-center mb-4">Pronto para Começar a Ganhar?</h2>
                    <p className="text-slate-400 text-center max-w-3xl mx-auto mb-8">
                       Preencha o formulário abaixo para se candidatar. A nossa equipa entrará em contacto em breve com os próximos passos.
                    </p>
                     {formStatus !== 'success' ? (
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div>
                                <label htmlFor="name" className="sr-only">Nome Completo</label>
                                <input type="text" name="name" id="name" value={formData.name} onChange={handleInputChange} className="w-full form-input p-3" required placeholder="Seu nome completo" />
                            </div>
                             <div>
                                <label htmlFor="email" className="sr-only">Seu Melhor E-mail</label>
                                <input type="email" name="email" id="email" value={formData.email} onChange={handleInputChange} className="w-full form-input p-3" required placeholder="seu@email.com" />
                            </div>
                            <button type="submit" className="w-full btn-primary !text-lg !py-3" disabled={formStatus === 'submitting'}>
                                {formStatus === 'submitting' ? <span className="loading-dots">A Enviar</span> : 'Quero ser Afiliado'}
                            </button>
                        </form>
                    ) : (
                        <div className="text-center py-10">
                            <i className="fas fa-check-circle text-6xl text-green-400 mb-4"></i>
                            <h3 className="text-3xl font-bold text-white">Cadastro Enviado!</h3>
                            <p className="text-slate-300 mt-4 text-lg">Obrigado! A nossa equipa entrará em contacto em breve com os próximos passos.</p>
                        </div>
                    )}
                </div>
            </section>
        </div>
    );
};

export default AffiliatesPage;