import React, { useState, useEffect, useRef, useCallback } from 'react';
import { generateEbookBlueprint, generateTextSuggestion, generateImage } from '../services/geminiService';
import { Ebook, EbookBlueprint, EbookChapter } from '../types';
import { marked } from 'marked';

// These are loaded via script tags in index.html
declare const jspdf: any;
declare const html2canvas: any;

const loadingMessages = [
    "Criando um título criativo...",
    "Esboçando a espinha dorsal do e-book...",
    "Gerando o texto analítico do Capítulo 1...",
    "Criando a ilustração visual para o Capítulo 1...",
    "Gerando o texto analítico do Capítulo 2...",
    "Criando a ilustração visual para o Capítulo 2...",
    "Gerando o texto analítico do Capítulo 3...",
    "Criando a ilustração visual para o Capítulo 3...",
    "Finalizando o layout e paginação...",
];

const EbookGeneratorPage: React.FC = () => {
    const [phase, setPhase] = useState<'form' | 'generating' | 'editor'>('form');
    const [userInput, setUserInput] = useState('');
    const [numChapters, setNumChapters] = useState(5);
    const [ebook, setEbook] = useState<Ebook | null>(null);
    const [loadingMessage, setLoadingMessage] = useState(loadingMessages[0]);
    const [error, setError] = useState<string | null>(null);

    const handleGenerate = async () => {
        if (!userInput.trim()) return;

        setPhase('generating');
        setError(null);
        let messageIndex = 0;
        const messageInterval = setInterval(() => {
            messageIndex = (messageIndex + 1) % loadingMessages.length;
            setLoadingMessage(loadingMessages[messageIndex]);
        }, 2000);

        try {
            // Step 1: Generate structure
            setLoadingMessage("Esboçando a espinha dorsal do e-book...");
            const blueprint = await generateEbookBlueprint(userInput, numChapters);

            // Step 2: Generate content and media
            setLoadingMessage("Criando a capa e as ilustrações...");
            const coverPromptWithTitle = `${blueprint.coverImagePrompt}. A capa do livro deve incluir o título de forma proeminente e legível: "${blueprint.title}".`;
            const coverImageUrl = await generateImage(coverPromptWithTitle, '3:4');

            const chaptersPromises = blueprint.chapters.map(async (chapterBlueprint) => {
                setLoadingMessage(`Gerando o texto do Capítulo ${chapterBlueprint.id}...`);
                const contentMarkdown = await generateTextSuggestion(chapterBlueprint.contentPrompt);
                const contentHtml = marked.parse(contentMarkdown) as string;
                
                setLoadingMessage(`Criando as ilustrações para o Capítulo ${chapterBlueprint.id}...`);
                 const imageUrls = await Promise.all([
                    generateImage(chapterBlueprint.imagePrompt, '4:3'),
                    generateImage(chapterBlueprint.imagePrompt + ', ilustração em aquarela', '4:3'),
                    generateImage(chapterBlueprint.imagePrompt + ', arte vetorial minimalista', '4:3'),
                ]);

                return { ...chapterBlueprint, content: contentHtml, imageUrls };
            });

            const chapters = await Promise.all(chaptersPromises);

            setEbook({
                title: blueprint.title,
                coverImageUrl,
                chapters,
                blueprint,
            });
            setPhase('editor');

        } catch (err: any) {
            setError(err.message || "Ocorreu um erro desconhecido durante a geração.");
            setPhase('form');
        } finally {
            clearInterval(messageInterval);
        }
    };

    const handleRegenerateImage = async (
        type: 'cover' | 'chapter', 
        chapterId?: number, 
        imageIndex?: number,
        styleVariation?: string
    ) => {
        if (!ebook) return;
    
        let prompt: string | undefined;
        let aspectRatio: '3:4' | '4:3' = '3:4';
    
        if (type === 'cover') {
            prompt = `${ebook.blueprint.coverImagePrompt}. A capa do livro deve incluir o título de forma proeminente e legível: "${ebook.title}".`;
            if (styleVariation) prompt += styleVariation;
        } else if (type === 'chapter' && chapterId !== undefined && imageIndex !== undefined) {
            prompt = ebook.blueprint.chapters.find(c => c.id === chapterId)?.imagePrompt;
            aspectRatio = '4:3';
    
            if (styleVariation) {
                // If a new style is explicitly requested, use it.
                if(prompt) prompt += styleVariation;
            } else {
                // If just "regenerate" is clicked, use the original variation for that index.
                if (prompt && imageIndex > 0) {
                    const variations = [', ilustração em aquarela', ', arte vetorial minimalista'];
                    prompt += variations[imageIndex - 1] || `, variação ${imageIndex}`;
                }
            }
        }
    
        if (!prompt) return;
    
        try {
            const newImageUrl = await generateImage(prompt, aspectRatio);
            
            setEbook(prevEbook => {
                if (!prevEbook) return null;
                if (type === 'cover') {
                    return { ...prevEbook, coverImageUrl: newImageUrl };
                } else {
                    return {
                        ...prevEbook,
                        chapters: prevEbook.chapters.map(c => {
                            if (c.id === chapterId) {
                                const newImageUrls = [...c.imageUrls];
                                if (imageIndex !== undefined) {
                                    newImageUrls[imageIndex] = newImageUrl;
                                }
                                return { ...c, imageUrls: newImageUrls };
                            }
                            return c;
                        })
                    };
                }
            });
        } catch (err) {
            alert("Falha ao regenerar imagem.");
        }
    };
    
    const handleUpdateTitle = (newTitle: string) => {
        setEbook(prevEbook => prevEbook ? { ...prevEbook, title: newTitle } : null);
    };

    const handleDownloadPdf = async () => {
        const pages = document.querySelectorAll('.ebook-page-render');
        if (pages.length === 0) return;
        
        const { jsPDF } = jspdf;
        const pdf = new jsPDF({
            orientation: 'p',
            unit: 'px',
            format: 'a4',
        });
        
        const A4_WIDTH = pdf.internal.pageSize.getWidth();
        const A4_HEIGHT = pdf.internal.pageSize.getHeight();

        for (let i = 0; i < pages.length; i++) {
            const pageElement = pages[i] as HTMLElement;
            // Temporarily remove hidden regen buttons to not show them in PDF
            const regenButtons = pageElement.querySelectorAll('.group-hover\\:opacity-100');
            regenButtons.forEach(btn => (btn as HTMLElement).style.visibility = 'hidden');

            const canvas = await html2canvas(pageElement, {
                scale: 2, // Higher scale for better quality
                useCORS: true,
                backgroundColor: '#ffffff'
            });
            
             // Restore visibility of buttons after canvas creation
            regenButtons.forEach(btn => (btn as HTMLElement).style.visibility = '');

            const imgData = canvas.toDataURL('image/png');
            
            if (i > 0) {
                pdf.addPage();
            }
            pdf.addImage(imgData, 'PNG', 0, 0, A4_WIDTH, A4_HEIGHT);
        }

        pdf.save(`${ebook?.title || 'ebook'}.pdf`);
    };

    const renderContent = () => {
        switch (phase) {
            case 'generating':
                return (
                    <div className="fixed inset-0 bg-black/80 z-50 flex flex-col items-center justify-center text-white">
                        <div className="spinner mb-6"></div>
                        <p className="text-xl font-semibold animate-pulse">{loadingMessage}</p>
                    </div>
                );
            case 'editor':
                return ebook && (
                    <EditorPhase 
                        ebook={ebook} 
                        setEbook={setEbook}
                        onRegenerateImage={handleRegenerateImage}
                        onUpdateTitle={handleUpdateTitle}
                        onDownloadPdf={handleDownloadPdf}
                    />
                );
            case 'form':
            default:
                return (
                    <div className="text-center max-w-2xl mx-auto">
                         <h1 className="text-4xl sm:text-5xl font-extrabold text-[var(--text-headings)]">Gerador de E-books com IA</h1>
                         <p className="mt-4 text-lg text-[var(--text-secondary)]">
                            Digite sua ideia, tema ou nicho para o e-book e deixe a IA fazer o resto.
                        </p>
                        <textarea
                            className="w-full form-textarea mt-8 p-4 text-lg"
                            rows={5}
                            placeholder="Ex: Um guia completo sobre marketing de conteúdo para startups..."
                            value={userInput}
                            onChange={(e) => setUserInput(e.target.value)}
                        />
                        <div className="mt-6">
                            <label htmlFor="numChapters" className="block text-lg font-medium text-[var(--text-secondary)] mb-2">
                                Número de Capítulos
                            </label>
                            <input
                                type="number"
                                id="numChapters"
                                name="numChapters"
                                value={numChapters}
                                onChange={(e) => setNumChapters(Math.max(1, Math.min(40, parseInt(e.target.value, 10) || 1)))}
                                min="1"
                                max="40"
                                className="form-input p-3 text-lg w-32 text-center mx-auto"
                            />
                        </div>
                        <button
                            className="btn-primary mt-6 !text-lg !py-4 !px-10"
                            onClick={handleGenerate}
                            disabled={!userInput.trim()}
                        >
                            GERAR E-BOOK
                        </button>
                        {error && <p className="text-red-500 mt-4">{error}</p>}
                    </div>
                );
        }
    };
    return <section className="py-12">{renderContent()}</section>
};

// Editor Phase Component
interface EditorPhaseProps {
    ebook: Ebook;
    setEbook: React.Dispatch<React.SetStateAction<Ebook | null>>;
    onRegenerateImage: (type: 'cover' | 'chapter', chapterId?: number, imageIndex?: number, styleVariation?: string) => void;
    onUpdateTitle: (newTitle: string) => void;
    onDownloadPdf: () => void;
}

const EditorPhase: React.FC<EditorPhaseProps> = ({ ebook, setEbook, onRegenerateImage, onUpdateTitle, onDownloadPdf }) => {
    const [paginatedContent, setPaginatedContent] = useState<React.ReactElement[][]>([]);
    const measureRef = useRef<HTMLDivElement>(null);
    const [activeEditor, setActiveEditor] = useState<HTMLElement | null>(null);

    const handleUpdateContentByElement = useCallback((chapterId: number, elementIndex: number, newHtml: string) => {
        setEbook(prevEbook => {
            if (!prevEbook) return null;
    
            const chapterToUpdate = prevEbook.chapters.find(c => c.id === chapterId);
            if (!chapterToUpdate) return prevEbook;
    
            const tempDiv = document.createElement('div');
            tempDiv.innerHTML = chapterToUpdate.content;
            const elements = Array.from(tempDiv.children);
    
            if (elementIndex < elements.length) {
                elements[elementIndex].outerHTML = newHtml;
                const newContent = tempDiv.innerHTML;
                
                return {
                    ...prevEbook,
                    chapters: prevEbook.chapters.map(c => c.id === chapterId ? { ...c, content: newContent } : c)
                };
            }
            return prevEbook;
        });
    }, [setEbook]);

    const handleUpdateChapterTitle = useCallback((chapterId: number, newTitle: string) => {
        setEbook(prev => {
            if (!prev) return null;
            return {
                ...prev,
                chapters: prev.chapters.map(c => 
                    c.id === chapterId ? { ...c, title: newTitle } : c
                )
            };
        });
    }, [setEbook]);


    useEffect(() => {
        const container = measureRef.current;
        if (!ebook || !container) return;

        const A4_HEIGHT_PX = 842;
        const CONTENT_AREA_HEIGHT = A4_HEIGHT_PX - 120; // 60px margin top/bottom

        const newPages: React.ReactElement[][] = [];
        
        const createAndMeasure = (html: string): number => {
            container.innerHTML = html;
            const element = container.firstChild as HTMLElement;
            if (!element) return 20;
            const style = getComputedStyle(element);
            const marginTop = parseFloat(style.marginTop);
            const marginBottom = parseFloat(style.marginBottom);
            return element.offsetHeight + marginTop + marginBottom;
        };

        let currentPage: React.ReactElement[] = [];
        let currentHeight = 0;

        const addElementToPage = (element: React.ReactElement, estimatedHeight: number) => {
            if (currentHeight + estimatedHeight > CONTENT_AREA_HEIGHT && currentPage.length > 0) {
                newPages.push(currentPage);
                currentPage = [];
                currentHeight = 0;
            }
            currentPage.push(element);
            currentHeight += estimatedHeight;
        };
        
        ebook.chapters.forEach(chapter => {
            const titleHtml = `<h2 class="text-3xl font-bold mb-4">${chapter.title}</h2>`;
            addElementToPage(
                <Editable 
                    key={`${chapter.id}-title`}
                    html={titleHtml} 
                    onSave={(newHtml) => {
                        const tempDiv = document.createElement('div');
                        tempDiv.innerHTML = newHtml;
                        handleUpdateChapterTitle(chapter.id, tempDiv.textContent || chapter.title);
                    }} 
                    onFocus={setActiveEditor} 
                    onBlur={() => setActiveEditor(null)} 
                />,
                createAndMeasure(titleHtml)
            );

            const tempDiv = document.createElement('div');
            tempDiv.innerHTML = chapter.content;
            const elementsHtml = Array.from(tempDiv.children).map(child => child.outerHTML);
        
            let imageCounter = 0;
            const imageInterval = 3; // Add an image every 3 text elements
        
            elementsHtml.forEach((html, index) => {
                // Add text element
                addElementToPage(
                    <Editable
                        key={`${chapter.id}-text-${index}`}
                        html={html}
                        onSave={(newHtml) => handleUpdateContentByElement(chapter.id, index, newHtml)}
                        onFocus={setActiveEditor}
                        onBlur={() => setActiveEditor(null)}
                    />,
                    createAndMeasure(html)
                );
        
                // Check if it's time to add an image
                if ((index + 1) % imageInterval === 0) {
                    if (imageCounter < chapter.imageUrls.length) {
                        const imageUrl = chapter.imageUrls[imageCounter];
                        const imageIndex = imageCounter;
                        const imageHtml = `<div class="relative group w-full h-64 my-4"><img src="${imageUrl}" alt="Generated illustration" class="w-full h-full object-cover rounded-md" /></div>`;
                        addElementToPage(
                            <ImageContainer
                                key={`${chapter.id}-img-${imageIndex}`}
                                imageUrl={imageUrl}
                                onRegenerate={(styleVariation?: string) => onRegenerateImage('chapter', chapter.id, imageIndex, styleVariation)}
                            />,
                            createAndMeasure(imageHtml)
                        );
                        imageCounter++;
                    }
                }
            });
        });

        if (currentPage.length > 0) {
            newPages.push(currentPage);
        }

        setPaginatedContent(newPages);
    }, [ebook, onRegenerateImage, handleUpdateContentByElement, handleUpdateChapterTitle]);

    return (
        <div className="bg-gray-800 p-8">
            <div className="flex justify-between items-center mb-8 sticky top-0 bg-gray-800 py-4 z-20 print-hide">
                <Editable
                    html={`<h2 class="text-2xl font-bold text-white">${ebook.title}</h2>`}
                    onSave={(newHtml) => {
                        const tempDiv = document.createElement('div');
                        tempDiv.innerHTML = newHtml;
                        onUpdateTitle(tempDiv.textContent || ebook.title);
                    }}
                    onFocus={setActiveEditor}
                    onBlur={() => setActiveEditor(null)}
                    className="focus:outline-none focus:ring-1 focus:ring-purple-400 rounded-sm p-1 -m-1 cursor-text"
                />
                 <div className="flex items-center gap-4">
                    <button onClick={onDownloadPdf} className="btn-secondary">
                        <i className="fas fa-download mr-2"></i>BAIXAR (PDF)
                    </button>
                    <button onClick={() => window.print()} className="btn-primary">
                        <i className="fas fa-print mr-2"></i>IMPRIMIR E-BOOK
                    </button>
                </div>
            </div>
            
            <FloatingToolbar target={activeEditor} />
            <div ref={measureRef} className="absolute opacity-0 pointer-events-none prose prose-sm max-w-none print-hide" style={{ width: '499px' }}></div>


            <div className="printable-area">
                <div className="space-y-8 flex flex-col items-center">
                     <div className="ebook-page-render w-[595px] h-[842px] bg-white text-black shadow-lg relative group">
                        <ImageContainer 
                            imageUrl={ebook.coverImageUrl} 
                            onRegenerate={(styleVariation?: string) => onRegenerateImage('cover', undefined, undefined, styleVariation)} 
                            isCover 
                        />
                     </div>
                    
                    {paginatedContent.map((pageElements, i) => (
                        <div key={i} className="ebook-page-render w-[595px] h-[842px] bg-white text-black p-12 shadow-lg prose prose-sm max-w-none">
                            {pageElements}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

const FloatingToolbar: React.FC<{ target: HTMLElement | null }> = ({ target }) => {
    const [position, setPosition] = useState({ top: -9999, left: -9999 });
    const toolbarRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (target) {
            const rect = target.getBoundingClientRect();
            const toolbarHeight = toolbarRef.current?.offsetHeight || 40;
            setPosition({
                top: rect.top + window.scrollY - toolbarHeight - 8,
                left: rect.left + window.scrollX + (rect.width / 2),
            });
        } else {
            setPosition({ top: -9999, left: -9999 });
        }
    }, [target]);
    
    const handleCommand = (command: string, value: string | null = null) => {
        document.execCommand(command, false, value);
        target?.focus();
    };

    const transformStyle = { transform: `translateX(-50%)` };

    return (
        <div 
            ref={toolbarRef}
            className="fixed z-50 bg-slate-800 text-white p-1 rounded-md shadow-lg flex items-center gap-1 transition-all duration-100 print-hide"
            style={{ ...position, ...transformStyle }}
            onMouseDown={(e) => e.preventDefault()} // Prevent blur on target
        >
            <button onClick={() => handleCommand('bold')} className="p-2 w-10 h-10 hover:bg-slate-700 rounded" title="Negrito"><i className="fas fa-bold"></i></button>
            <button onClick={() => handleCommand('italic')} className="p-2 w-10 h-10 hover:bg-slate-700 rounded" title="Itálico"><i className="fas fa-italic"></i></button>
            <button onClick={() => handleCommand('formatBlock', 'h3')} className="p-2 w-10 h-10 hover:bg-slate-700 rounded font-bold" title="Subtítulo">H3</button>
            <button onClick={() => handleCommand('formatBlock', 'p')} className="p-2 w-10 h-10 hover:bg-slate-700 rounded" title="Parágrafo">P</button>
        </div>
    );
};

const ImageContainer: React.FC<{ imageUrl: string, onRegenerate: (styleVariation?: string) => void, isCover?: boolean }> = ({ imageUrl, onRegenerate, isCover }) => {
    const styleVariations = [
        { name: 'Regenerar', style: undefined, icon: 'fa-sync-alt' },
        { name: 'Realista', style: ', fotografia realista', icon: 'fa-camera' },
        { name: 'Aquarela', style: ', ilustração em aquarela', icon: 'fa-paint-brush' },
        { name: 'Vetor', style: ', arte vetorial minimalista', icon: 'fa-vector-square' }
    ];

    return (
        <div className={`relative group ${isCover ? 'w-full h-full' : 'w-full h-64 my-4'}`}>
            <img src={imageUrl} alt="Generated content" className={`w-full h-full object-cover ${isCover ? '' : 'rounded-md'}`} />
            <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-sm rounded-full p-1 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity print-hide">
                {styleVariations.map(variation => (
                    <button 
                        key={variation.name}
                        onClick={() => onRegenerate(variation.style)} 
                        className="text-white rounded-full w-8 h-8 flex items-center justify-center hover:bg-white/20"
                        title={variation.name}
                    >
                        <i className={`fas ${variation.icon}`}></i>
                    </button>
                ))}
            </div>
        </div>
    );
};

const Editable: React.FC<{ html: string, onSave: (newHtml: string) => void, onFocus: (el: HTMLElement) => void, onBlur: () => void, className?: string }> = ({ html, onSave, onFocus, onBlur, className }) => {
    const elementRef = useRef<HTMLDivElement>(null);
    const isEditing = useRef(false);

    useEffect(() => {
        if (!isEditing.current && elementRef.current && elementRef.current.innerHTML !== html) {
            elementRef.current.innerHTML = html;
        }
    }, [html]);

    const handleFocus = (e: React.FocusEvent<HTMLDivElement>) => {
        isEditing.current = true;
        onFocus(e.currentTarget);
    };

    const handleBlur = () => {
        isEditing.current = false;
        if (elementRef.current) {
            onSave(elementRef.current.innerHTML);
        }
        onBlur();
    };

    return (
        <div
            ref={elementRef}
            contentEditable={true}
            suppressContentEditableWarning={true}
            onFocus={handleFocus}
            onBlur={handleBlur}
            dangerouslySetInnerHTML={{ __html: html }}
            className={className ?? "focus:outline-none focus:ring-1 focus:ring-purple-400 rounded-sm cursor-text"}
        />
    );
};


export default EbookGeneratorPage;