import React, { useState, useEffect, useCallback, useRef } from 'react';
import { DesignElement } from '../types';

declare const interact: any;

const DESIGN_STORAGE_KEY = 'publixy-editor-design';

const EditorPage: React.FC = () => {
    const [elements, setElements] = useState<DesignElement[]>([]);
    const [selectedElementId, setSelectedElementId] = useState<string | null>(null);
    const [isTemplateModalOpen, setTemplateModalOpen] = useState(false);
    
    const interactRefs = useRef<{[key: string]: any}>({});

    const selectedElement = elements.find(el => el.id === selectedElementId);

    const loadDesign = useCallback(() => {
        try {
            const dataJSON = localStorage.getItem(DESIGN_STORAGE_KEY);
            if (dataJSON) {
                const data = JSON.parse(dataJSON);
                if (data && data.length > 0) {
                    setElements(data);
                    setTemplateModalOpen(false);
                } else {
                    setTemplateModalOpen(true);
                }
            } else {
                setTemplateModalOpen(true);
            }
        } catch (error) {
            console.error("Failed to load design from localStorage", error);
            setTemplateModalOpen(true);
        }
    }, []);

    useEffect(() => {
        loadDesign();
    }, [loadDesign]);

    const saveDesign = useCallback(() => {
        try {
            localStorage.setItem(DESIGN_STORAGE_KEY, JSON.stringify(elements));
            alert('Design guardado com sucesso no seu navegador!');
        } catch (error) {
            console.error("Failed to save design to localStorage", error);
            alert('Erro ao guardar o design.');
        }
    }, [elements]);
    
    const makeElementInteractive = useCallback((elementId: string) => {
        const target = `#${elementId}`;
        interact(target)
            .draggable({
                listeners: {
                    move(event: any) {
                        setElements(prev => prev.map(el => {
                            if (el.id === elementId) {
                                const newX = (el.x || 0) + event.dx;
                                const newY = (el.y || 0) + event.dy;
                                event.target.style.transform = `translate(${newX}px, ${newY}px)`;
                                return {...el, x: newX, y: newY};
                            }
                            return el;
                        }));
                    },
                }
            })
            .resizable({
                edges: { left: true, right: true, bottom: true, top: true },
                listeners: {
                    move(event: any) {
                         setElements(prev => prev.map(el => {
                            if (el.id === elementId) {
                                const newWidth = event.rect.width;
                                const newHeight = event.rect.height;
                                event.target.style.width = `${newWidth}px`;
                                event.target.style.height = `${newHeight}px`;
                                return {...el, width: newWidth, height: newHeight};
                            }
                            return el;
                        }));
                    }
                }
            });
    }, []);

     useEffect(() => {
        elements.forEach(el => {
            if (!interactRefs.current[el.id]) {
                makeElementInteractive(el.id);
                interactRefs.current[el.id] = true;
            }
        });
    }, [elements, makeElementInteractive]);

    const addElement = (type: DesignElement['type']) => {
        const newElement: DesignElement = {
            id: `el-${Date.now()}`,
            design_id: 'local-design',
            type,
            x: 50,
            y: 50,
            width: 150,
            height: 50,
            ...(type === 'text' && { content: 'Texto editável', color: '#111827', font_size: 16 }),
            ...(type === 'button' && { content: 'Botão', color: '#ffffff', font_size: 16, background_color: '#7B42F6' }),
            ...(type === 'shape' && { height: 100, width: 100, background_color: '#4F46E5' }),
            ...(type === 'image' && { src: 'https://picsum.photos/200', width: 200, height: 200 }),
        };
        setElements([...elements, newElement]);
    };
    
    const deleteSelectedElement = () => {
        if (!selectedElementId) return;
        setElements(elements.filter(el => el.id !== selectedElementId));
        setSelectedElementId(null);
    };
    
    const updateSelectedElement = (props: Partial<Omit<DesignElement, 'id' | 'design_id'>>) => {
        if (!selectedElementId) return;
        setElements(elements.map(el => el.id === selectedElementId ? { ...el, ...props } : el));
    };

    const handleLoadTemplate = (templateName: string) => {
        console.log(`Loading template: ${templateName}`);
        setTemplateModalOpen(false);
        setElements([]); // Clear existing elements when loading a template
    }
    
    return (
        <section id="editor-page" className="p-0">
            {isTemplateModalOpen && (
                 <div className="fixed inset-0 bg-black/70 z-40 flex items-center justify-center p-4">
                     <div className="bg-white p-8 rounded-lg max-w-4xl w-full">
                         <h2 className="text-3xl font-bold text-gray-900 text-center mb-8">Escolha um Template para Começar</h2>
                         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div onClick={() => handleLoadTemplate('business-card')} className="border-2 border-transparent hover:border-purple-500 cursor-pointer rounded-lg overflow-hidden group">
                                <img src="https://picsum.photos/400/300?random=1" alt="Cartão de Visita" className="w-full h-40 object-cover group-hover:opacity-90"/>
                                <p className="text-center p-2 font-semibold text-gray-800">Cartão de Visita</p>
                            </div>
                            <div onClick={() => handleLoadTemplate('restaurant-promo')} className="border-2 border-transparent hover:border-purple-500 cursor-pointer rounded-lg overflow-hidden group">
                                <img src="https://picsum.photos/400/300?random=2" alt="Promo Restaurante" className="w-full h-40 object-cover group-hover:opacity-90"/>
                                <p className="text-center p-2 font-semibold text-gray-800">Promoção Restaurante</p>
                            </div>
                            <div onClick={() => handleLoadTemplate('startup-banner')} className="border-2 border-transparent hover:border-purple-500 cursor-pointer rounded-lg overflow-hidden group">
                                <img src="https://picsum.photos/400/300?random=3" alt="Banner Startup" className="w-full h-40 object-cover group-hover:opacity-90"/>
                                <p className="text-center p-2 font-semibold text-gray-800">Banner Startup</p>
                            </div>
                         </div>
                         <div className="text-center mt-6">
                            <button onClick={() => setTemplateModalOpen(false)} className="btn-secondary">Começar com tela em branco</button>
                         </div>
                     </div>
                </div>
            )}
            <div className="bg-white rounded-lg shadow-lg border border-gray-200">
                 <div className="bg-gray-50 p-2 flex justify-between items-center border-b border-gray-200">
                    <h2 className="text-xl font-bold text-gray-800">Editor de Templates</h2>
                    <div>
                        <button onClick={() => setTemplateModalOpen(true)} className="btn-secondary text-sm mr-2"><i className="fas fa-th-large mr-2"></i>Mudar Template</button>
                        <button onClick={saveDesign} className="btn-primary text-sm"><i className="fas fa-save mr-2"></i>Guardar</button>
                    </div>
                </div>
                <div className="flex flex-col md:flex-row min-h-[80vh]">
                     {/* Toolbar */}
                    <div className="w-full md:w-1/4 bg-gray-50 p-4 border-r border-gray-200">
                        <h3 className="font-bold text-gray-800 mb-4">Adicionar Elementos</h3>
                        <div className="space-y-2">
                             <div onClick={() => addElement('text')} className="cursor-pointer p-3 bg-white border border-gray-200 rounded-md text-center hover:bg-purple-100 hover:border-purple-300"><i className="fas fa-font mr-2"></i>Texto</div>
                             <div onClick={() => addElement('button')} className="cursor-pointer p-3 bg-white border border-gray-200 rounded-md text-center hover:bg-purple-100 hover:border-purple-300"><i className="fas fa-square mr-2"></i>Botão</div>
                             <div onClick={() => addElement('shape')} className="cursor-pointer p-3 bg-white border border-gray-200 rounded-md text-center hover:bg-purple-100 hover:border-purple-300"><i className="fas fa-shapes mr-2"></i>Forma</div>
                             <div onClick={() => addElement('image')} className="cursor-pointer p-3 bg-white border border-gray-200 rounded-md text-center hover:bg-purple-100 hover:border-purple-300"><i className="fas fa-image mr-2"></i>Imagem</div>
                        </div>
                        <hr className="border-gray-200 my-4" />
                         {/* Properties Panel */}
                         {selectedElement && (
                             <div className="space-y-3">
                                <h3 className="font-bold text-gray-800 mb-4">Propriedades</h3>
                                {(selectedElement.type === 'text' || selectedElement.type === 'button') && (
                                    <>
                                        <div><label className="text-sm">Texto</label><input type="text" value={selectedElement.content} onChange={(e) => updateSelectedElement({ content: e.target.value })} className="w-full light-input p-2 mt-1"/></div>
                                        <div><label className="text-sm">Cor do Texto</label><input type="color" value={selectedElement.color} onChange={(e) => updateSelectedElement({ color: e.target.value })} className="w-full h-10 p-1 mt-1"/></div>
                                        <div><label className="text-sm">Tamanho da Fonte (px)</label><input type="number" value={selectedElement.font_size} onChange={(e) => updateSelectedElement({ font_size: parseInt(e.target.value) })} className="w-full light-input p-2 mt-1"/></div>
                                    </>
                                )}
                                {selectedElement.type === 'image' && (
                                    <div><label className="text-sm">URL da Imagem</label><input type="text" value={selectedElement.src} onChange={(e) => updateSelectedElement({ src: e.target.value })} className="w-full light-input p-2 mt-1"/></div>
                                )}
                                {(selectedElement.type === 'button' || selectedElement.type === 'shape') && (
                                    <div><label className="text-sm">Cor de Fundo</label><input type="color" value={selectedElement.background_color} onChange={(e) => updateSelectedElement({ background_color: e.target.value })} className="w-full h-10 p-1 mt-1"/></div>
                                )}
                                <button onClick={deleteSelectedElement} className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-4 rounded-md mt-4">Apagar Elemento</button>
                             </div>
                         )}
                    </div>
                     {/* Canvas */}
                     <div className="flex-grow p-4 bg-gray-200" onClick={() => setSelectedElementId(null)}>
                        <div className="bg-white relative w-full h-full min-h-[60vh] rounded-md overflow-hidden touch-none shadow-inner">
                            {elements.map(el => (
                                <div
                                    key={el.id}
                                    id={el.id}
                                    onClick={(e) => { e.stopPropagation(); setSelectedElementId(el.id); }}
                                    className="touch-none"
                                    style={{
                                        transform: `translate(${el.x}px, ${el.y}px)`,
                                        width: el.width, 
                                        height: el.height,
                                        border: `2px solid ${selectedElementId === el.id ? '#7B42F6' : 'transparent'}`,
                                        color: el.color,
                                        fontSize: el.font_size,
                                        backgroundColor: el.background_color,
                                        position: 'absolute',
                                        boxSizing: 'border-box'
                                    }}
                                >
                                    {el.type === 'image' ? <img src={el.src} alt="user content" className="w-full h-full object-cover pointer-events-none"/> : <div className="w-full h-full flex items-center justify-center text-center pointer-events-none">{el.content}</div>}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default EditorPage;