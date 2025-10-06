import React, { useState } from 'react';
import { generateSiteFiles } from '../services/siteGeneratorService';
import HowToUse from '../components/HowToUse';

const exampleJson = `{
  "company_name": "Exemplo Negócios",
  "slogan": "Transformando ideias em resultados",
  "description": "Empresa focada em inovação e qualidade, ajudando clientes a crescer com soluções personalizadas.",
  "services": [
    {"title": "Consultoria", "description": "Análise e otimização de processos empresariais."},
    {"title": "Marketing Digital", "description": "Campanhas estratégicas para aumentar sua presença online."},
    {"title": "Design Gráfico", "description": "Criação de identidades visuais impactantes."}
  ],
  "address": "Av. Brasil, 123 - São Paulo, SP",
  "phone": "+55 11 98888-9999",
  "email": "contato@exemplo.com",
  "whatsapp": "https://wa.me/5511988889999",
  "cores": {
    "primary": "#007BFF",
    "secondary": "#0056b3",
    "background": "#FFFFFF",
    "text": "#333333"
  },
  "sitemap": ["Home", "Sobre", "Serviços", "Contato"],
  "pages": {
    "Home": {
      "hero": {
        "headline_variations": ["Bem-vindo à Exemplo Negócios", "Transformando ideias em resultados", "Cresça com inovação"],
        "cta": "Fale Conosco",
        "cta_buttons": ["Fale no WhatsApp", "Conheça nossos serviços"],
        "subtext": "Soluções personalizadas para sua empresa"
      },
      "cards": [
        {"title":"Consultoria","description":"Diagnóstico e plano de ação."},
        {"title":"Marketing Digital","description":"Campanhas pagas e conteúdo orgânico."},
        {"title":"Design Gráfico","description":"Branding e identidade visual."}
      ],
      "cta": {"text":"Solicitar Proposta","link":"#"}
    },
    "Sobre": {
      "title": "Sobre Nós",
      "text": "Somos uma empresa especializada em soluções empresariais modernas.",
      "image_description": "Equipe de profissionais em escritório moderno."
    },
    "Serviços": {
      "title": "Nossos Serviços",
      "cards": [
        {"title":"Consultoria","description":"Análise estratégica e implementação."},
        {"title":"Marketing Digital","description":"Gestão e criação de campanhas."},
        {"title":"Design Gráfico","description":"Identidade visual e materiais."}
      ]
    },
    "Contato": {
      "title": "Fale Conosco",
      "address": "Av. Brasil, 123 - São Paulo, SP",
      "phone": "+55 11 98888-9999",
      "email": "contato@exemplo.com"
    }
  },
  "seo": {
    "meta_title": "Exemplo Negócios - Inovação e Resultados",
    "meta_description": "Consultoria e soluções estratégicas para o sucesso da sua empresa."
  },
  "layout": {
    "hero_section": {
      "headline_variations": ["Bem-vindo","Nossa missão","Cresça conosco"],
      "cta_buttons": ["Fale no WhatsApp"]
    },
    "footer": {
      "text": "© 2025 Exemplo Negócios - Todos os direitos reservados.",
      "links": ["Política de Privacidade","Termos de Uso"],
      "social_icons": ["facebook","instagram","linkedin"]
    }
  },
  "scripts": {
    "edit_mode": {
      "button": {"label":"Modo Edição","save_label":"Salvar"}
    },
    "whatsapp_button": {"link":"https://wa.me/5511988889999"}
  }
}`;

const SiteGeneratorPage: React.FC = () => {
    const [jsonInput, setJsonInput] = useState(exampleJson);
    const [isLoading, setIsLoading] = useState(false);
    const [generatedFiles, setGeneratedFiles] = useState<{ filename: string; content: string }[]>([]);
    const [activeFile, setActiveFile] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError(null);
        setGeneratedFiles([]);
        setActiveFile(null);

        // Simulate a short delay for better UX
        setTimeout(() => {
            try {
                const files = generateSiteFiles(jsonInput);
                setGeneratedFiles(files);
                const htmlFile = files.find(f => f.filename.endsWith('.html'));
                setActiveFile(htmlFile ? htmlFile.filename : files[0]?.filename);
            } catch (err: any) {
                setError(err.message || 'Ocorreu um erro desconhecido ao gerar o site.');
            } finally {
                setIsLoading(false);
            }
        }, 300);
    };
    
    const activeFileContent = generatedFiles.find(f => f.filename === activeFile)?.content || null;

    const handleCopy = () => {
        if (activeFileContent) navigator.clipboard.writeText(activeFileContent).then(() => alert(`Conteúdo de ${activeFile} copiado!`));
    };

    const handleDownload = () => {
        if (activeFileContent && activeFile) {
            const blob = new Blob([activeFileContent], { type: activeFile.endsWith('.css') ? 'text/css' : 'text/html' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = activeFile;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
        }
    };
    
    const tutorialSteps = [
        { icon: 'fa-file-code', title: 'Ajuste o JSON', description: 'Personalize o arquivo de configuração com os dados do seu site.' },
        { icon: 'fa-cogs', title: 'Gere os Ficheiros', description: 'Clique para que o gerador local crie os ficheiros HTML e CSS.' },
        { icon: 'fa-eye', title: 'Visualize e Baixe', description: 'Navegue entre os ficheiros gerados, visualize e baixe individualmente.' }
    ];

    return (
        <section className="space-y-12">
            <div className="text-center">
                <h2 className="text-4xl font-bold text-[var(--text-headings)]">Gerador de Site Completo</h2>
                <p className="mt-4 text-[var(--text-secondary)]">Gere um site HTML completo a partir de um arquivo JSON de configuração.</p>
            </div>

            <HowToUse steps={tutorialSteps} title="Como Gerar um Site" />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
                <form onSubmit={handleSubmit} className="bg-white/75 dark:bg-slate-900/50 p-8 rounded-2xl shadow-xl border-t-4 border-green-600 space-y-6">
                    <div>
                        <label htmlFor="json-input" className="block text-sm font-semibold text-[var(--text-secondary)] mb-2">Configuração do Site (JSON)</label>
                        <textarea
                            id="json-input"
                            value={jsonInput}
                            onChange={(e) => setJsonInput(e.target.value)}
                            className="w-full form-textarea p-3 h-96 font-mono text-xs"
                        />
                    </div>
                    <button type="submit" className="w-full btn-primary" disabled={isLoading}>
                        {isLoading ? <span className="loading-dots">A Gerar</span> : 'Gerar Site'}
                    </button>
                </form>

                <div className="bg-gray-100 dark:bg-black/20 p-4 rounded-lg flex flex-col min-h-[500px] lg:min-h-0">
                    {isLoading && <div className="flex-grow flex items-center justify-center text-center text-gray-500 dark:text-gray-400"><div className="loading-dots text-2xl">A construir o seu site...</div></div>}
                    {error && <div className="flex-grow flex items-center justify-center text-red-500 text-center"><p>Ocorreu um erro: {error}</p></div>}
                    {generatedFiles.length > 0 ? (
                        <div className="flex-grow flex flex-col w-full">
                            <div className="flex items-center border-b border-slate-700 mb-2">
                                <div className="flex-grow flex items-center gap-2 overflow-x-auto">
                                    {generatedFiles.map(file => (
                                        <button 
                                            key={file.filename} 
                                            onClick={() => setActiveFile(file.filename)}
                                            className={`px-3 py-2 text-sm rounded-t-md border-b-2 whitespace-nowrap ${activeFile === file.filename ? 'border-purple-500 text-white font-semibold' : 'border-transparent text-slate-400 hover:bg-slate-700/50'}`}
                                        >
                                            {file.filename}
                                        </button>
                                    ))}
                                </div>
                                <div className="flex gap-2 flex-shrink-0 pl-2">
                                    <button onClick={handleCopy} className="btn-secondary !text-xs !py-1 !px-2" title={`Copiar ${activeFile}`}><i className="fas fa-copy"></i></button>
                                    <button onClick={handleDownload} className="btn-secondary !text-xs !py-1 !px-2" title={`Baixar ${activeFile}`}><i className="fas fa-download"></i></button>
                                </div>
                            </div>
                            
                            {activeFile?.endsWith('.html') ? (
                                <iframe srcDoc={activeFileContent || ''} title={`Pré-visualização de ${activeFile}`} className="w-full flex-grow border rounded-md bg-white" />
                            ) : activeFile?.endsWith('.css') ? (
                                <pre className="bg-slate-800 text-cyan-300 p-4 rounded-md text-xs flex-grow overflow-auto"><code>{activeFileContent}</code></pre>
                            ) : (
                                <div className="flex-grow flex items-center justify-center text-slate-400">Selecione um ficheiro para visualizar.</div>
                            )}
                        </div>
                    ) : ( !isLoading && !error &&
                        <div className="flex-grow flex items-center justify-center text-center text-gray-500 dark:text-gray-400">
                           <i className="fas fa-globe-americas fa-3x mb-4"></i>
                           <p>A pré-visualização do seu site aparecerá aqui.</p>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};

export default SiteGeneratorPage;