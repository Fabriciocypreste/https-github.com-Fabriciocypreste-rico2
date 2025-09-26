import React, { useState, useEffect, useCallback, useRef } from 'react';
// FIX: Changed import to a relative path.
import { DesignElement } from '../types';
import { generateImage, generateLayoutSuggestion, generateTextSuggestion } from '../services/geminiService';
import AIAssistButton from '../components/AIAssistButton';

declare const interact: any;

const DESIGN_STORAGE_KEY = 'publixy-editor-design-v2';

const EditorPage: React.FC = () => {
    const [elements, setElements] = useState<DesignElement[]>([]);
    const [history, setHistory] = useState<DesignElement[][]>([]);
    const [redoStack, setRedoStack] = useState<DesignElement[][]>([]);
    const [isAiModalOpen, setIsAiModalOpen] = useState(false);
    const [aiModalType, setAiModalType] = useState<'layout' | 'image' | null>(null);
    // FIX: Define selectedElementId and its setter.
    const [selectedElementId, setSelectedElementId] = useState<string | null>(null);

    const selectedElement = elements.find(el => el.id === selectedElementId);

    // Function to update elements and manage history
    const updateElements = (newElements: DesignElement[], saveHistory = true) => {
        if (saveHistory) {
            // FIX: Explicitly type 'prev' to help TypeScript type inference, which seems to be failing here.
            setHistory((prev: DesignElement[][]) => [...prev, elements]);
            setRedoStack([]); // Clear redo stack on new action
        }
        setElements(newElements);
    };
    
    const handleUndo = () => {
        if (history.length === 0) return;
        const previousState = history[history.length - 1];
        // FIX: Explicitly type 'prev' to help TypeScript type inference.
        setRedoStack((prev: DesignElement[][]) => [...prev, elements]);
        // FIX: Explicitly type 'prev' to help TypeScript type inference.
        setHistory((prev: DesignElement[][]) => prev.slice(0, -1));
        setElements(previousState);
    };

    const handleRedo = () => {
        if (redoStack.length === 0) return;
        const nextState = redoStack[redoStack.length - 1];
        setHistory(prev => [...prev, elements]);
        // FIX: Explicitly type 'prev' to help TypeScript type inference.
        setRedoStack((prev: DesignElement[][]) => prev.slice(0, -1));
        setElements(nextState);
    };
    
    const addElement = (type: DesignElement['type'], options: Partial<DesignElement> = {}) => {
        const newElement: DesignElement = {
            id: `el-${Date.now()}`,
            design_id: 'local-design',
            type,
            x: 50, y: 50, width: 150, height: 50,
            zIndex: elements.length + 1,
            rotation: 0,
            ...(type === 'text' && { content: 'Texto Editável', color: '#333333', font_size: 24, fontFamily: 'Inter', textAlign: 'center', height: 'auto' }),
            ...(type === 'shape' && { height: 100, width: 100, background_color: '#8b5cf6', borderRadius: 0 }),
            ...(type === 'image' && { src: 'https://picsum.photos/seed/placeholder/200', width: 200, height: 200 }),
            ...options,
        };
        updateElements([...elements, newElement]);
    };

    const deleteSelectedElement = () => {
        if (!selectedElementId) return;
        updateElements(elements.filter(el => el.id !== selectedElementId));
        setSelectedElementId(null);
    };
    
    const updateSelectedElement = (props: Partial<Omit<DesignElement, 'id' | 'design_id'>>) => {
        if (!selectedElementId) return;
        updateElements(elements.map(el => el.id === selectedElementId ? { ...el, ...props } : el), false); // Do not save history on every small property change
    };

    // Save/Load from localStorage
    useEffect(() => {
        try {
            const savedDesign = localStorage.getItem(DESIGN_STORAGE_KEY);
            if (savedDesign) {
                updateElements(JSON.parse(savedDesign), false);
            }
        } catch (e) { console.error("Failed to load from storage", e); }
    }, []);

    const saveDesign = () => {
        try {
            localStorage.setItem(DESIGN_STORAGE_KEY, JSON.stringify(elements));
            alert('Design guardado com sucesso no seu navegador!');
        } catch (e) { alert('Falha ao guardar o design.'); }
    };
    
    const openAiModal = (type: 'layout' | 'image') => {
        setAiModalType(type);
        setIsAiModalOpen(true);
    };

    return (
        <div className="w-full h-full bg-[var(--bg-primary)] flex flex-col text-[var(--text-primary)]">
            {isAiModalOpen && <AIModal type={aiModalType} onClose={() => setIsAiModalOpen(false)} updateElements={updateElements} addElement={addElement} />}
            {/* Top Bar */}
            <header className="flex-shrink-0 bg-[var(--bg-secondary)] border-b border-[var(--border-primary)] p-2 flex justify-between items-center z-20">
                 <div className="flex items-center gap-2">
                    <button onClick={saveDesign} className="px-3 py-1.5 text-sm rounded-md hover:bg-[var(--bg-tertiary)]"><i className="fas fa-save mr-2"></i>Guardar</button>
                    <div className="h-6 w-px bg-[var(--border-primary)]"></div>
                    <button onClick={handleUndo} disabled={history.length === 0} className="px-3 py-1.5 text-sm rounded-md hover:bg-[var(--bg-tertiary)] disabled:opacity-50"><i className="fas fa-undo"></i></button>
                    <button onClick={handleRedo} disabled={redoStack.length === 0} className="px-3 py-1.5 text-sm rounded-md hover:bg-[var(--bg-tertiary)] disabled:opacity-50"><i className="fas fa-redo"></i></button>
                </div>
                 <div className="text-sm font-semibold">Meu Design Incrível</div>
                 <div className="flex items-center gap-2">
                    <button onClick={() => openAiModal('layout')} className="bg-purple-100 dark:bg-purple-900/50 text-purple-700 dark:text-purple-300 px-3 py-1.5 text-sm font-semibold rounded-md hover:bg-purple-200 dark:hover:bg-purple-800/50">
                        <i className="fas fa-magic-wand-sparkles mr-2"></i>Sugerir Layout com IA
                    </button>
                </div>
            </header>

            <div className="flex flex-grow overflow-hidden">
                {/* Left Toolbar */}
                <aside className="w-20 bg-[var(--bg-secondary)] border-r border-[var(--border-primary)] flex-shrink-0 flex flex-col items-center p-2 space-y-2 z-10">
                    <ToolButton icon="fa-font" label="Texto" onClick={() => addElement('text')} />
                    <ToolButton icon="fa-shapes" label="Forma" onClick={() => addElement('shape')} />
                    <ToolButton icon="fa-image" label="Imagem" onClick={() => addElement('image')} />
                    <ToolButton icon="fa-magic" label="Gerar IA" onClick={() => openAiModal('image')} />
                </aside>

                {/* Main Canvas Area */}
                <main className="flex-grow editor-canvas-container p-4 overflow-auto">
                    <Canvas
                        elements={elements}
                        setElements={updateElements}
                        selectedElementId={selectedElementId}
                        setSelectedElementId={setSelectedElementId}
                    />
                </main>

                {/* Right Sidebar */}
                <aside className="w-72 bg-[var(--bg-secondary)] border-l border-[var(--border-primary)] flex-shrink-0 flex flex-col overflow-y-auto">
                   <PropertiesPanel key={selectedElementId} element={selectedElement} updateElement={updateSelectedElement} deleteElement={deleteSelectedElement} />
                   <LayersPanel elements={elements} selectedElementId={selectedElementId} setSelectedElementId={setSelectedElementId} updateElements={updateElements} />
                </aside>
            </div>
        </div>
    );
};

const ToolButton: React.FC<{ icon: string, label: string, onClick: () => void }> = ({ icon, label, onClick }) => (
    <button onClick={onClick} className="w-full flex flex-col items-center p-2 rounded-md hover:bg-[var(--bg-tertiary)] transition-colors">
        <i className={`fas ${icon} text-xl mb-1`}></i>
        <span className="text-xs">{label}</span>
    </button>
);

const Canvas: React.FC<{
    elements: DesignElement[],
    setElements: (els: DesignElement[], saveHistory?: boolean) => void,
    selectedElementId: string | null,
    setSelectedElementId: (id: string | null) => void,
}> = ({ elements, setElements, selectedElementId, setSelectedElementId }) => {
    
    // FIX: Add a ref to hold the latest elements to avoid stale closures in interactjs listeners.
    const elementsRef = useRef(elements);
    useEffect(() => {
        elementsRef.current = elements;
    });

    useEffect(() => {
        interact('.canvas-element')
            .draggable({
                listeners: {
                    move(event: any) {
                        const target = event.target;
                        const id = target.id;
                        // FIX: Use the ref to get current elements and pass an array to setElements.
                        const newElements = elementsRef.current.map(el => {
                            if (el.id === id) {
                                const newX = (el.x || 0) + event.dx;
                                const newY = (el.y || 0) + event.dy;
                                target.style.transform = `translate(${newX}px, ${newY}px)`;
                                return {...el, x: newX, y: newY};
                            }
                            return el;
                        });
                        setElements(newElements, false);
                    },
                    end(event: any) {
                         // FIX: On drag end, create a new array from the ref to trigger state update and save history.
                         setElements([...elementsRef.current], true);
                    }
                }
            })
            .resizable({
                edges: { left: true, right: true, bottom: true, top: true },
                listeners: {
                    move(event: any) {
                         const target = event.target;
                         const id = target.id;
                         // FIX: Use the ref to get current elements and pass an array to setElements.
                         const newElements = elementsRef.current.map(el => {
                            if (el.id === id) {
                                const newWidth = event.rect.width;
                                let newHeight: number | 'auto' = event.rect.height;
                                if (el.type === 'text') newHeight = 'auto';

                                target.style.width = `${newWidth}px`;
                                if (el.type !== 'text') target.style.height = `${newHeight}px`;

                                return {...el, width: newWidth, height: newHeight};
                            }
                            return el;
                        });
                        setElements(newElements, false);
                    },
                     end(event: any) {
                         // FIX: On resize end, save history.
                         setElements([...elementsRef.current], true);
                    }
                },
                modifiers: [
                    interact.modifiers.aspectRatio({
                        ratio: 'preserve',
                        equalDelta: true,
                    }),
                ],
            })
    }, [setElements]);

    return (
        <div id="canvas-wrapper" className="w-[1080px] h-[1080px] bg-white dark:bg-slate-800 shadow-lg mx-auto relative" onClick={() => setSelectedElementId(null)}>
            {elements.sort((a,b) => a.zIndex - b.zIndex).map(el => (
                <div
                    key={el.id}
                    id={el.id}
                    onClick={(e) => { e.stopPropagation(); setSelectedElementId(el.id); }}
                    className={`canvas-element ${selectedElementId === el.id ? 'selected-element' : ''}`}
                    style={{
                        transform: `translate(${el.x}px, ${el.y}px)`,
                        width: el.width,
                        height: el.height === 'auto' ? 'auto' : `${el.height}px`,
                        zIndex: el.zIndex,
                        color: el.color,
                        fontSize: `${el.font_size || 16}px`,
                        fontFamily: el.fontFamily || 'Inter',
                        textAlign: el.textAlign || 'center',
                        backgroundColor: el.type === 'shape' ? el.background_color : 'transparent',
                        borderRadius: `${el.borderRadius || 0}px`,
                    }}
                >
                    {el.type === 'image' && el.src && <img src={el.src} alt="" className="w-full h-full object-cover pointer-events-none" style={{ borderRadius: `${el.borderRadius || 0}px`}}/>}
                    {el.type === 'text' && <div className="w-full h-full flex items-center justify-center p-2 pointer-events-none" style={{ textAlign: el.textAlign }}>{el.content}</div>}
                </div>
            ))}
        </div>
    );
};

const PropertiesPanel: React.FC<{element: DesignElement | undefined, updateElement: (props: Partial<DesignElement>) => void, deleteElement: () => void}> = ({ element, updateElement, deleteElement }) => {
    const [aiLoading, setAiLoading] = useState(false);
    
    if (!element) return (
        <div className="p-4 text-center text-sm text-[var(--text-secondary)]">
            <i className="fas fa-mouse-pointer text-2xl mb-2"></i>
            <p>Selecione um elemento para editar as suas propriedades.</p>
        </div>
    );

    const handleAIAssist = async () => {
        if (element.type !== 'text' || !element.content) return;
        setAiLoading(true);
        try {
            const suggestion = await generateTextSuggestion(`Reescreva ou melhore este texto para um design: "${element.content}"`);
            updateElement({ content: suggestion.trim() });
        } catch (e) {
            console.error(e);
        } finally {
            setAiLoading(false);
        }
    };
    
    return (
        <div className="p-4 space-y-4 border-b border-[var(--border-primary)]">
            <h3 className="font-bold text-lg capitalize">{element.type} Propriedades</h3>
            
            {/* Text Properties */}
            {element.type === 'text' && (
                <>
                    <div className="relative">
                        <textarea value={element.content} onChange={e => updateElement({ content: e.target.value })} className="w-full form-textarea text-sm" rows={3}/>
                        <AIAssistButton onClick={handleAIAssist} isLoading={aiLoading} title="Melhorar texto com IA"/>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                        <input type="number" value={element.font_size} onChange={e => updateElement({ font_size: parseInt(e.target.value, 10) })} className="w-full form-input text-sm" />
                        <input type="color" value={element.color} onChange={e => updateElement({ color: e.target.value })} className="w-full h-10 p-1 rounded-md" />
                    </div>
                    <select value={element.fontFamily} onChange={e => updateElement({ fontFamily: e.target.value })} className="w-full form-select text-sm">
                        <option>Inter</option><option>Arial</option><option>Verdana</option><option>Georgia</option>
                    </select>
                     <div className="flex gap-1 bg-[var(--bg-tertiary)] p-1 rounded-md">
                        {(['left', 'center', 'right'] as const).map(align => (
                           <button key={align} onClick={() => updateElement({ textAlign: align })} className={`w-full p-1 text-xs rounded ${element.textAlign === align ? 'bg-purple-500 text-white' : 'hover:bg-gray-300'}`}>
                               <i className={`fas fa-align-${align}`}></i>
                           </button>
                        ))}
                    </div>
                </>
            )}
            
            {/* Shape Properties */}
            {element.type === 'shape' && (
                <>
                    <div>
                        <label className="text-xs">Cor de Fundo</label>
                        <input type="color" value={element.background_color} onChange={e => updateElement({ background_color: e.target.value })} className="w-full h-10 p-1 rounded-md" />
                    </div>
                    <div>
                        <label className="text-xs">Raio da Borda (px)</label>
                        <input type="range" min="0" max="100" value={element.borderRadius} onChange={e => updateElement({ borderRadius: parseInt(e.target.value, 10) })} className="w-full" />
                    </div>
                </>
            )}

            {/* Image Properties */}
            {element.type === 'image' && (
                <>
                     <div>
                        <label className="text-xs">URL da Imagem</label>
                        <input type="text" value={element.src} onChange={e => updateElement({ src: e.target.value })} className="w-full form-input text-sm"/>
                    </div>
                    <div>
                        <label className="text-xs">Raio da Borda (px)</label>
                        <input type="range" min="0" max="200" value={element.borderRadius} onChange={e => updateElement({ borderRadius: parseInt(e.target.value, 10) })} className="w-full" />
                    </div>
                </>
            )}

            <button onClick={deleteElement} className="w-full bg-red-500 hover:bg-red-600 text-white text-sm py-2 rounded-md transition-colors"><i className="fas fa-trash mr-2"></i>Apagar Elemento</button>
        </div>
    );
};

const LayersPanel: React.FC<{
    elements: DesignElement[],
    selectedElementId: string | null,
    setSelectedElementId: (id: string | null) => void,
    updateElements: (els: DesignElement[]) => void,
}> = ({ elements, selectedElementId, setSelectedElementId, updateElements }) => {
    
    const moveLayer = (id: string, direction: 'up' | 'down') => {
        const arr = [...elements].sort((a,b) => a.zIndex - b.zIndex);
        const index = arr.findIndex(el => el.id === id);
        if ((direction === 'up' && index === arr.length - 1) || (direction === 'down' && index === 0)) return;

        const otherIndex = direction === 'up' ? index + 1 : index - 1;
        const currentZ = arr[index].zIndex;
        arr[index].zIndex = arr[otherIndex].zIndex;
        arr[otherIndex].zIndex = currentZ;
        
        updateElements(arr);
    };

    return (
        <div className="p-4 space-y-2 flex-grow">
            <h3 className="font-bold text-lg mb-2">Camadas</h3>
            <div className="space-y-1">
                {elements.sort((a,b) => b.zIndex - a.zIndex).map(el => (
                    <div key={el.id} onClick={() => setSelectedElementId(el.id)} className={`p-2 rounded-md cursor-pointer flex justify-between items-center text-sm ${selectedElementId === el.id ? 'bg-purple-100 dark:bg-purple-900/50' : 'hover:bg-[var(--bg-tertiary)]'}`}>
                       <span><i className={`fas ${el.type === 'text' ? 'fa-font' : el.type === 'shape' ? 'fa-shapes' : 'fa-image'} mr-2 w-4 text-center`}></i>{el.type} {el.content ? `"${el.content.substring(0,10)}..."` : ''}</span>
                       <div className="flex gap-2">
                           <button onClick={(e) => {e.stopPropagation(); moveLayer(el.id, 'up')}} className="hover:text-purple-500"><i className="fas fa-arrow-up"></i></button>
                           <button onClick={(e) => {e.stopPropagation(); moveLayer(el.id, 'down')}} className="hover:text-purple-500"><i className="fas fa-arrow-down"></i></button>
                       </div>
                    </div>
                ))}
            </div>
        </div>
    );
};


const AIModal: React.FC<{
    type: 'layout' | 'image' | null;
    onClose: () => void;
    updateElements: (els: DesignElement[]) => void;
    addElement: (type: 'image', options: Partial<DesignElement>) => void;
}> = ({ type, onClose, updateElements, addElement }) => {
    const [prompt, setPrompt] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError('');
        try {
            if (type === 'layout') {
                const layoutElements = await generateLayoutSuggestion(prompt);
                updateElements(layoutElements);
            } else if (type === 'image') {
                const imageUrl = await generateImage(prompt, '1:1');
                addElement('image', { src: imageUrl, x: 100, y: 100, width: 256, height: 256 });
            }
            onClose();
        } catch (err: any) {
            setError(err.message || 'Ocorreu um erro.');
        } finally {
            setIsLoading(false);
        }
    };

    const title = type === 'layout' ? 'Sugerir Layout com IA' : 'Gerar Imagem com IA';
    const placeholder = type === 'layout' ? 'Ex: um post para Instagram sobre o lançamento de um café' : 'Ex: um gato astronauta a flutuar no espaço';
    const buttonText = type === 'layout' ? 'Gerar Layout' : 'Gerar Imagem';

    return (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
            <div className="bg-[var(--bg-secondary)] p-6 rounded-lg shadow-xl w-full max-w-lg">
                <form onSubmit={handleSubmit}>
                    <h3 className="text-xl font-bold mb-4">{title}</h3>
                    <textarea
                        value={prompt}
                        onChange={e => setPrompt(e.target.value)}
                        className="w-full form-textarea"
                        rows={4}
                        placeholder={placeholder}
                        required
                    />
                    {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
                    <div className="flex justify-end gap-4 mt-4">
                        <button type="button" onClick={onClose} className="btn-secondary">Cancelar</button>
                        <button type="submit" className="btn-primary" disabled={isLoading}>
                            {isLoading ? <span className="loading-dots">A Gerar</span> : buttonText}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default EditorPage;