import React, { useState, useRef, useEffect, useCallback } from 'react';
import ColorPicker from '../components/ColorPicker';

// Tipos para comunicação com o iframe
interface SelectedElement {
    id: string;
    tag: string;
    props: { [key: string]: string };
}
interface SiteColor {
    name: string;
    value: string;
}
interface SiteImage {
    id: string;
    src: string;
    label: string;
}
interface SiteSection {
    id: string;
    name: string;
}
interface EditorPageProps {
    initialHtmlContent: string;
    onBack: () => void;
    onSave: (html: string, name: string) => Promise<void>;
    projectName: string;
}
type ViewportSize = 'desktop' | 'tablet' | 'mobile';

const EditorPage: React.FC<EditorPageProps> = ({ initialHtmlContent, onBack, onSave, projectName }) => {
    const iframeRef = useRef<HTMLIFrameElement>(null);
    const [selectedElement, setSelectedElement] = useState<SelectedElement | null>(null);
    const [siteColors, setSiteColors] = useState<SiteColor[]>([]);
    const [siteImages, setSiteImages] = useState<SiteImage[]>([]);
    const [siteSections, setSiteSections] = useState<SiteSection[]>([]);
    const [activeTab, setActiveTab] = useState<'inspector' | 'structure' | 'assets' | 'styles'>('inspector');
    const [viewport, setViewport] = useState<ViewportSize>('desktop');
    const [mapUrl, setMapUrl] = useState('');
    const [isIframeReady, setIsIframeReady] = useState(false);
    const [isExportModalOpen, setIsExportModalOpen] = useState(false);
    const [exportOptions, setExportOptions] = useState({
        minify: false,
        format: false,
    });
    const [isSaving, setIsSaving] = useState(false);
    const [currentProjectName, setCurrentProjectName] = useState(projectName);
    const [saveRequest, setSaveRequest] = useState<string | null>(null);


    const viewportSizes: Record<ViewportSize, string> = {
        desktop: '100%',
        tablet: '768px',
        mobile: '420px',
    };
    
    // --- Funções Auxiliares de Processamento de HTML ---
    const minifyHtml = (html: string): string => {
        return html
            .replace(/<!--[\s\S]*?-->/g, '') // remove comments
            .replace(/\s{2,}/g, ' ')         // remove extra whitespace
            .replace(/\n|\r/g, '')          // remove newlines
            .replace(/>\s+</g, '><')         // remove whitespace between tags
            .trim();
    };
    
    const formatHtml = (html: string): string => {
        let indent: string = '';
        const tab = '  ';
        let formattedHtml = '';
        const voidElements = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'param', 'source', 'track', 'wbr']);
    
        // Adiciona novas linhas antes das tags para facilitar a divisão
        html = html.replace(/>/g, '>\n').replace(/</g, '\n<');
        
        html.split('\n').forEach(line => {
            const trimmed = line.trim();
            if (!trimmed) return;
    
            // Se a tag for de fechamento, diminui a indentação antes de adicionar a linha
            if (trimmed.startsWith('</')) {
                indent = indent.substring(0, indent.length - tab.length);
            }
    
            formattedHtml += indent + trimmed + '\n';
            
            // Se a tag for de abertura e não for auto-fechada, aumenta a indentação
            const tagNameMatch = trimmed.match(/^<([a-zA-Z0-9]+)/);
            if (tagNameMatch && !trimmed.startsWith('</') && !trimmed.endsWith('/>') && !voidElements.has(tagNameMatch[1])) {
                indent += tab;
            }
        });
    
        return formattedHtml.trim();
    };

    const downloadHtml = (html: string, filename: string = 'landing-page.html') => {
        const blob = new Blob([html], { type: 'text/html' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(a.href);
    };


    const callIframeMethod = (method: string, ...args: any[]) => {
        if (iframeRef.current?.contentWindow && (iframeRef.current.contentWindow as any).publixyEditor) {
            (iframeRef.current.contentWindow as any).publixyEditor[method](...args);
        }
    };

    useEffect(() => {
        const handleMessage = async (event: MessageEvent) => {
            if (event.source !== iframeRef.current?.contentWindow) return;

            const { type, payload } = event.data;
            switch (type) {
                case 'iframeReady':
                    setIsIframeReady(true);
                    break;
                case 'elementSelected':
                    setSelectedElement(payload as SelectedElement);
                    setActiveTab('inspector');
                    break;
                case 'elementDeselected':
                    setSelectedElement(null);
                    break;
                case 'sectionsList':
                    setSiteSections(payload);
                    break;
                case 'siteColors':
                    setSiteColors(payload);
                    break;
                case 'siteImagesList':
                    setSiteImages(payload);
                    break;
                case 'exportReady': {
                    const html = payload as string;
                    if (saveRequest) {
                        try {
                            await onSave(html, saveRequest);
                            alert('Design salvo com sucesso!');
                        } catch (err: any) {
                            alert('Falha ao salvar o design: ' + err.message);
                        } finally {
                            setIsSaving(false);
                            setSaveRequest(null);
                        }
                    } else {
                        let processedHtml = html;
                        if (exportOptions.minify) {
                            processedHtml = minifyHtml(processedHtml);
                        } else if (exportOptions.format) {
                            processedHtml = formatHtml(processedHtml);
                        }
                        downloadHtml(processedHtml, `${currentProjectName.replace(/\s+/g, '-')}.html`);
                        setIsExportModalOpen(false);
                    }
                    break;
                }
                default:
                    break;
            }
        };

        window.addEventListener('message', handleMessage);
        return () => window.removeEventListener('message', handleMessage);
    }, [exportOptions, saveRequest, onSave, currentProjectName]);

    const handlePropChange = (prop: string, value: string) => {
        if (!selectedElement) return;

        setSelectedElement(prev => {
            if (!prev) return null;
            return {
                ...prev,
                props: { ...prev.props, [prop]: value }
            };
        });
        
        iframeRef.current?.contentWindow?.postMessage({
            type: 'updateElementProp',
            payload: { id: selectedElement.id, prop, value }
        }, '*');
    };

    const handleImageReplace = (id: string, newSrc: string) => {
        callIframeMethod('updateImage', id, newSrc);
        setTimeout(() => callIframeMethod('scanAndSendImages'), 500);
    };

    const handleColorChange = (name: string, value: string) => {
        callIframeMethod('updateCssVariable', name, value);
        setSiteColors(prev => prev.map(c => (c.name === name ? { ...c, value } : c)));
    };
    
    const handleMapUrlChange = (newUrl: string) => {
        setMapUrl(newUrl);
        callIframeMethod('updateMapUrl', newUrl);
    };

    const handleSaveClick = () => {
        const newName = prompt("Salvar design como:", currentProjectName);
        if (newName && newName.trim() !== "") {
            setCurrentProjectName(newName);
            setIsSaving(true);
            setSaveRequest(newName); // Trigger save flow
            callIframeMethod('exportHtml');
        }
    };

    const InspectorPanel: React.FC = () => {
        if (!selectedElement) {
            return <div className="p-4 text-sm text-slate-400">Clique num elemento na página para o editar. Dê um duplo clique num texto para o editar diretamente.</div>;
        }

        const editableProps = Object.entries(selectedElement.props);

        return (
            <div className="p-4 space-y-4">
                <div className="bg-slate-800 p-2 rounded-md">
                    <p className="text-xs text-slate-400">Elemento Selecionado</p>
                    <p className="font-bold text-white capitalize">{selectedElement.tag}</p>
                </div>
                {editableProps.map(([prop, value]) => {
                    if (typeof value !== 'string') {
                        return null;
                    }

                    const isColor = prop.toLowerCase().includes('color');
                    const isLongText = prop === 'textContent' && value.length > 50;

                    if (isColor) {
                        return (
                            <ColorPicker
                                key={prop}
                                label={prop}
                                color={value}
                                onChange={(color) => handlePropChange(prop, color)}
                            />
                        );
                    }
                    if (isLongText || (prop === 'textContent' && selectedElement.tag === 'div')) {
                        return (
                             <div key={prop}>
                                <label className="block text-sm font-medium text-slate-400 capitalize">{prop.replace(/([A-Z])/g, ' $1')}</label>
                                <textarea
                                    value={value}
                                    onChange={(e) => handlePropChange(prop, e.target.value)}
                                    className="w-full form-textarea mt-1 !bg-slate-800 border-slate-700 !text-white"
                                    rows={4}
                                />
                            </div>
                        )
                    }
                    return (
                        <div key={prop}>
                            <label className="block text-sm font-medium text-slate-400 capitalize">{prop.replace(/([A-Z])/g, ' $1')}</label>
                            <input
                                type="text"
                                value={value}
                                onChange={(e) => handlePropChange(prop, e.target.value)}
                                className="w-full form-input mt-1 !bg-slate-800 border-slate-700 !text-white"
                            />
                        </div>
                    );
                })}
            </div>
        );
    };
    
    const ExportModal: React.FC = () => {
        const handleConfirmExport = () => {
            callIframeMethod('exportHtml');
        };
    
        return (
            <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
                <div className="bg-slate-800 rounded-lg shadow-2xl w-full max-w-md p-6 border border-slate-700 animate-fadeInUp">
                    <h3 className="text-xl font-bold text-white mb-6">Opções de Exportação</h3>
                    <div className="space-y-4">
                        <label className="flex items-center gap-3 p-3 bg-slate-700/50 rounded-md cursor-pointer">
                            <input type="radio" name="exportOption" value="default" checked={!exportOptions.minify && !exportOptions.format} onChange={() => setExportOptions({ minify: false, format: false })} className="w-5 h-5 form-radio text-indigo-500 bg-slate-900 border-slate-600 focus:ring-indigo-500" />
                            <div>
                                <span className="font-semibold text-white">Padrão</span>
                                <p className="text-xs text-slate-400">Exporta o código como foi gerado.</p>
                            </div>
                        </label>
                         <label className="flex items-center gap-3 p-3 bg-slate-700/50 rounded-md cursor-pointer">
                            <input type="radio" name="exportOption" value="minify" checked={exportOptions.minify} onChange={() => setExportOptions({ minify: true, format: false })} className="w-5 h-5 form-radio text-indigo-500 bg-slate-900 border-slate-600 focus:ring-indigo-500" />
                            <div>
                                <span className="font-semibold text-white">Minificar HTML</span>
                                <p className="text-xs text-slate-400">Remove espaços e comentários para um ficheiro mais leve.</p>
                            </div>
                        </label>
                        <label className="flex items-center gap-3 p-3 bg-slate-700/50 rounded-md cursor-pointer">
                            <input type="radio" name="exportOption" value="format" checked={exportOptions.format} onChange={() => setExportOptions({ minify: false, format: true })} className="w-5 h-5 form-radio text-indigo-500 bg-slate-900 border-slate-600 focus:ring-indigo-500" />
                            <div>
                                <span className="font-semibold text-white">Formatar Código</span>
                                <p className="text-xs text-slate-400">Adiciona indentação para melhor legibilidade do código.</p>
                            </div>
                        </label>
                    </div>
                    <div className="flex justify-end gap-4 mt-8">
                        <button onClick={() => setIsExportModalOpen(false)} className="btn-secondary">Cancelar</button>
                        <button onClick={handleConfirmExport} className="btn-primary">Exportar</button>
                    </div>
                </div>
            </div>
        );
    };

    const Sidebar: React.FC = () => (
        <aside className="w-80 bg-slate-900 flex flex-col border-r border-slate-700">
            <div className="p-4 border-b border-slate-700 flex items-center gap-2">
                 <img src="https://rmjconcept.com/logotipo.png" alt="Publixy Logo" className="h-6"/>
                <h2 className="text-xl font-bold">Editor Visual</h2>
            </div>
            <div className="flex border-b border-slate-700">
                {(['inspector', 'structure', 'assets', 'styles'] as const).map(tab => (
                    <button key={tab} onClick={() => setActiveTab(tab)} title={`Mudar para aba ${tab}`} className={`flex-1 p-2 text-sm font-medium transition-colors capitalize ${activeTab === tab ? 'bg-slate-700 text-white' : 'text-slate-400 hover:bg-slate-800'}`}>
                        {tab}
                    </button>
                ))}
            </div>
            <div className="flex-grow overflow-y-auto">
                {activeTab === 'inspector' && <InspectorPanel />}
                {activeTab === 'structure' && (
                     <div className="p-4 space-y-2">
                        {siteSections.map(section => (
                            <button key={section.id} onClick={() => callIframeMethod('scrollToSection', section.id)} className="w-full text-left p-2 rounded-md hover:bg-slate-800 text-slate-300 capitalize">
                                <i className="fas fa-layer-group fa-fw mr-2 text-slate-500"></i>
                                {section.name}
                            </button>
                        ))}
                    </div>
                )}
                {activeTab === 'assets' && (
                     <div className="p-4 space-y-4">
                        <h4 className="font-semibold text-white">Imagens</h4>
                        {siteImages.map(image => (
                            <div key={image.id} className="space-y-2">
                                <img src={image.src} alt={image.label} className="w-full rounded-md mb-2 bg-slate-700"/>
                                <input type="text" value={image.src} onChange={e => handleImageReplace(image.id, e.target.value)} className="w-full form-input text-xs !bg-slate-800 border-slate-700 !text-white"/>
                            </div>
                        ))}
                        <h4 className="font-semibold pt-4 border-t border-slate-700 text-white">Mapa</h4>
                        <input type="text" value={mapUrl} onChange={e => handleMapUrlChange(e.target.value)} placeholder="Nova URL do Google Maps" className="w-full form-input text-xs !bg-slate-800 border-slate-700 !text-white"/>
                    </div>
                )}
                {activeTab === 'styles' && (
                    <div className="p-4 space-y-4">
                        <h4 className="font-semibold text-white">Cores Globais</h4>
                        {siteColors.map(color => (
                            <ColorPicker key={color.name} label={color.name} color={color.value} onChange={value => handleColorChange(color.name, value)} />
                        ))}
                    </div>
                )}
            </div>
        </aside>
    );

    const TopBar: React.FC = () => (
        <header className="bg-slate-900 p-2 flex justify-between items-center border-b border-slate-700">
            <div className="flex items-center gap-4">
                <button onClick={onBack} className="flex items-center gap-2 text-sm px-3 py-2 rounded-md hover:bg-slate-800"><i className="fas fa-arrow-left"></i> Voltar</button>
            </div>
            <div className="flex items-center gap-2 bg-slate-800 p-1 rounded-lg">
                {(['desktop', 'tablet', 'mobile'] as const).map(size => (
                    <button key={size} onClick={() => setViewport(size)} className={`px-3 py-1 rounded-md text-sm ${viewport === size ? 'bg-indigo-600' : 'text-slate-400 hover:bg-slate-700'}`} title={`Visualizar em ${size}`}>
                        <i className={`fas fa-${size}`}></i>
                    </button>
                ))}
            </div>
            <div className="flex items-center gap-4">
                 <button onClick={handleSaveClick} disabled={isSaving} className="bg-green-600 px-4 py-2 text-sm font-semibold rounded-md hover:bg-green-700 disabled:bg-green-800 disabled:cursor-not-allowed">
                    {isSaving ? <span className="loading-dots">A Salvar</span> : <><i className="fas fa-save mr-2"></i>Salvar</>}
                </button>
                 <button onClick={() => setIsExportModalOpen(true)} className="bg-indigo-600 px-4 py-2 text-sm font-semibold rounded-md hover:bg-indigo-700">
                    <i className="fas fa-download mr-2"></i>Exportar HTML
                </button>
            </div>
        </header>
    );

    return (
        <div className="flex h-screen w-screen bg-slate-800 text-white font-sans">
            <Sidebar />
            <div className="flex-1 flex flex-col">
                <TopBar />
                <main className="flex-1 bg-slate-800 flex justify-center items-start p-8 overflow-auto">
                    <div
                        className="shadow-2xl transition-all duration-300 mx-auto"
                        style={{ width: viewportSizes[viewport] }}
                    >
                        <iframe
                            ref={iframeRef}
                            srcDoc={initialHtmlContent}
                            title="Editor de Landing Page"
                            className="w-full h-[calc(100vh-120px)] border-0 bg-white"
                            sandbox="allow-scripts allow-same-origin"
                        />
                    </div>
                </main>
            </div>
            {isExportModalOpen && <ExportModal />}
        </div>
    );
};

export default EditorPage;
