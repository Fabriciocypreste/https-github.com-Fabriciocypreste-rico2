import React, { useState } from 'react';
import ImageGeneratorTool from './creative-tools/ImageGeneratorTool';
import AIImageEditorTool from './creative-tools/AIImageEditorTool';
import BackgroundRemoverTool from './creative-tools/BackgroundRemoverTool';
import PhotoEnhancerTool from './creative-tools/PhotoEnhancerTool';
import ObjectRemoverTool from './creative-tools/ObjectRemoverTool';
import ImageTranslatorTool from './creative-tools/ImageTranslatorTool';

type CreativeTool = 'image-generator' | 'ai-designer' | 'background-remover' | 'photo-enhancer' | 'object-remover' | 'image-translator';

const toolsConfig = [
    { id: 'image-generator' as CreativeTool, icon: 'fas fa-magic-wand-sparkles text-purple-500', title: 'Gerador de Imagens IA', description: 'Crie imagens únicas a partir de texto.' },
    { id: 'ai-designer' as CreativeTool, icon: 'fas fa-edit text-teal-500', title: 'Editor de Imagem IA', description: 'Edite imagens através de comandos.' },
    { id: 'background-remover' as CreativeTool, icon: 'fas fa-eraser text-pink-500', title: 'Removedor de Fundo', description: 'Isole objetos com um clique.' },
    { id: 'photo-enhancer' as CreativeTool, icon: 'fas fa-rocket text-blue-500', title: 'Melhorador de Foto', description: 'Corrija cores e melhore a nitidez.' },
    { id: 'object-remover' as CreativeTool, icon: 'fas fa-eye-slash text-red-500', title: 'Removedor de Objetos', description: 'Limpe imperfeições ou objetos.' },
    { id: 'image-translator' as CreativeTool, icon: 'fas fa-language text-yellow-500', title: 'Tradutor de Imagens', description: 'Traduza textos em imagens.' }
];

const CreativeStudioPage: React.FC = () => {
    const [activeTool, setActiveTool] = useState<CreativeTool>('image-generator');

    const renderActiveTool = () => {
        switch (activeTool) {
            case 'image-generator': return <ImageGeneratorTool />;
            case 'ai-designer': return <AIImageEditorTool />;
            case 'background-remover': return <BackgroundRemoverTool />;
            case 'photo-enhancer': return <PhotoEnhancerTool />;
            case 'object-remover': return <ObjectRemoverTool />;
            case 'image-translator': return <ImageTranslatorTool />;
            default: return <ImageGeneratorTool />;
        }
    };

    const NavButton: React.FC<{ tool: typeof toolsConfig[0] }> = ({ tool }) => (
        <button
            onClick={() => setActiveTool(tool.id)}
            className={`flex items-center w-full text-left p-3 rounded-lg transition-colors ${
                activeTool === tool.id
                    ? 'bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300 font-semibold'
                    : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-white/5'
            }`}
        >
            <i className={`${tool.icon} w-6 text-center mr-3`}></i>
            <span>{tool.title}</span>
        </button>
    );

    return (
        <div className="space-y-16">
            <section className="w-screen relative left-1/2 -translate-x-1/2 mt-[92px]">
                <div className="relative w-full h-[470px] overflow-hidden">
                    <img
                        src="https://rmjconcept.com/ban2.png"
                        alt="Banner do Estúdio Criativo Publixy"
                        className="absolute inset-0 w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/30"></div>
                </div>
            </section>

            <section className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-4xl mx-auto mb-16">
                    <h1 className="text-4xl sm:text-5xl font-extrabold text-white">
                        Estúdio Criativo
                    </h1>
                    <p className="mt-4 text-lg text-slate-300">
                       Explore nosso conjunto de ferramentas de IA para gerar e editar imagens. Crie conteúdo visual incrível em segundos, de imagens a partir de texto a edições complexas com simples comandos.
                    </p>
                </div>
            
                 <div className="flex flex-col lg:flex-row gap-8">
                    <aside className="w-full lg:w-1/4 xl:w-1/5 self-start lg:sticky lg:top-28">
                        <h2 className="text-xl font-bold text-[var(--text-headings)] mb-4">Ferramentas Criativas</h2>
                        <nav className="space-y-2 bg-[var(--bg-secondary)] p-4 rounded-lg shadow-md border border-[var(--border-primary)]">
                            {toolsConfig.map(tool => (
                                <NavButton key={tool.id} tool={tool} />
                            ))}
                        </nav>
                    </aside>
                    <main className="flex-grow lg:w-3/4 xl:w-4/5">
                        {renderActiveTool()}
                    </main>
                </div>
            </section>
        </div>
    );
};

export default CreativeStudioPage;