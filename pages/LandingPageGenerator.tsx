import React, { useState } from 'react';
import Generator from './Generator';
import EditorPage from './EditorPage';
import { BriefingData } from '../types';
import { saveLandingPage } from '../services/geminiService';

const FeatureCard: React.FC<{ icon: string; title: string; text: string; }> = ({ icon, title, text }) => (
    <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700 text-center">
        <div className="inline-block bg-gradient-to-br from-indigo-500 to-pink-500 p-4 rounded-full mb-4">
            <i className={`fas ${icon} text-2xl text-white`}></i>
        </div>
        <h3 className="font-bold text-xl mb-2 text-white">{title}</h3>
        <p className="text-slate-400">{text}</p>
    </div>
);


const LandingPageGenerator: React.FC = () => {
    const [view, setView] = useState<'generator' | 'editor'>('generator');
    const [generatedHtml, setGeneratedHtml] = useState<string>('');
    const [briefingData, setBriefingData] = useState<BriefingData | null>(null);

    const handlePageGenerated = (html: string, data: BriefingData) => {
        setGeneratedHtml(html);
        setBriefingData(data);
        setView('editor');
    };

    const handleBackToGenerator = () => {
        setView('generator');
        // Clear the HTML so the editor doesn't hold old data
        setGeneratedHtml('');
        setBriefingData(null);
    };

    if (view === 'editor' && generatedHtml && briefingData) {
        const handleSave = async (html: string, name: string) => {
            // The editor might change the name, so we need to update our briefing data
            const updatedBriefing = { 
                ...briefingData, 
                project_info: { 
                    ...briefingData.project_info, 
                    project_name: name 
                } 
            };
            await saveLandingPage(name, html, updatedBriefing);
            setBriefingData(updatedBriefing); // Persist name change if user stays in editor
        };

        return (
            <div className="w-full h-full -mt-[92px]">
                <EditorPage
                    initialHtmlContent={generatedHtml}
                    onBack={handleBackToGenerator}
                    onSave={handleSave}
                    projectName={briefingData.project_info.project_name}
                />
            </div>
        );
    }
    
    return (
        <div className="space-y-12">
             <section className="w-screen relative left-1/2 -translate-x-1/2 mt-[92px]">
                <div className="relative w-full h-[470px] overflow-hidden">
                    <img
                        src="https://rmjconcept.com/landp12.jpg"
                        alt="Banner do Gerador de Landing Page"
                        className="absolute inset-0 w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/50 backdrop-blur-sm"></div>
                    <div className="relative z-10 h-full flex flex-col items-center justify-center text-center text-white p-4">
                        <h1 className="text-4xl sm:text-6xl font-extrabold">
                            Gerador de Landing Page com IA
                        </h1>
                        <p className="mt-4 text-lg sm:text-xl text-slate-200 max-w-3xl">
                            Transforme sua ideia em uma página de alta conversão em minutos. Preencha o briefing, e deixe nossa IA criar o design e o código para você.
                        </p>
                    </div>
                </div>
            </section>
            
            <main className="container mx-auto px-4 space-y-16 relative z-10">
                <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <FeatureCard icon="fa-feather-alt" title="Briefing Simplificado" text="Preencha um formulário simples com a descrição do seu negócio, cores e fontes." />
                    <FeatureCard icon="fa-image" title="Referência Visual" text="Envie uma imagem que capture o estilo e a atmosfera que você deseja para sua página." />
                    <FeatureCard icon="fa-code" title="Código Pronto para Usar" text="Receba um arquivo HTML autônomo com Tailwind CSS, pronto para copiar, baixar e hospedar." />
                </section>

                <section>
                    <Generator onGenerated={handlePageGenerated} />
                </section>
            </main>
        </div>
    );
};

export default LandingPageGenerator;