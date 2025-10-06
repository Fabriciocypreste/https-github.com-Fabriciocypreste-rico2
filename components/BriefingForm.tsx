import React, { useState, useRef, useEffect } from 'react';
import { BriefingData, BriefingSuggestion } from '../types';
import AIAssistButton from './AIAssistButton';
import { generateTextSuggestion, generateBriefingSuggestions } from '../services/geminiService';
import { googleFonts, predefinedColorPalettes } from '../constants';
import { professions } from '../constants/professionsData';
import FormField from './FormField';

interface BriefingSectionCardProps {
    title: string;
    icon: string;
    children: React.ReactNode;
    bandColor: 'indigo' | 'pink' | 'teal' | 'amber' | 'slate';
    className?: string;
}

const colorClasses = {
    indigo: { border: 'border-indigo-500', text: 'text-indigo-400' },
    pink: { border: 'border-pink-500', text: 'text-pink-400' },
    teal: { border: 'border-teal-500', text: 'text-teal-400' },
    amber: { border: 'border-amber-500', text: 'text-amber-400' },
    slate: { border: 'border-slate-500', text: 'text-slate-400' },
};

const BriefingSectionCard: React.FC<BriefingSectionCardProps> = ({ title, icon, children, bandColor, className }) => {
    const colors = colorClasses[bandColor] || colorClasses.slate;

    return (
        <div className={`bg-slate-800/50 rounded-xl border ${colors.border} shadow-lg flex flex-col ${className || ''}`}>
            <div className={`p-4 border-b border-slate-700`}>
                <h3 className="font-semibold text-white flex items-center gap-4">
                    <i className={`fas ${icon} fa-fw text-2xl ${colors.text}`}></i>
                    {title}
                </h3>
            </div>
            <div className="p-4 space-y-4 flex-grow">
                {children}
            </div>
        </div>
    );
};


interface FieldProps {
    label: string;
    name: string;
    value: string | string[] | boolean;
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
    type?: 'text' | 'textarea' | 'checkbox' | 'url';
    rows?: number;
    placeholder?: string;
    helpText?: string;
    onAIAssist?: () => void;
    isAILoading?: boolean;
}

const Field: React.FC<FieldProps> = ({ label, name, value, onChange, type = 'text', rows, placeholder, helpText, onAIAssist, isAILoading }) => (
    <div>
        <label className="block text-sm font-medium text-slate-400">{label}</label>
        <div className={`mt-1 flex rounded-md shadow-sm ${type !== 'checkbox' ? 'w-full' : ''}`}>
             {type === 'textarea' ? (
                <textarea name={name} value={Array.isArray(value) ? value.join('\n') : String(value)} onChange={onChange} rows={rows} placeholder={placeholder} className={`w-full form-textarea bg-white text-purple-700 border-slate-300 p-4 ${onAIAssist ? 'rounded-r-none' : ''}`} />
            ) : type === 'checkbox' ? (
                <input type="checkbox" name={name} checked={Boolean(value)} onChange={onChange} className="h-5 w-5 rounded text-indigo-500 bg-slate-800 border-slate-600 focus:ring-indigo-500" />
            ) : (
                <input type={type} name={name} value={String(value)} onChange={onChange} placeholder={placeholder} className={`w-full form-input bg-white text-purple-700 border-slate-300 p-4 ${onAIAssist ? 'rounded-r-none' : ''}`} />
            )}
            {onAIAssist && type !== 'checkbox' && <AIAssistButton onClick={onAIAssist} isLoading={isAILoading || false} />}
        </div>
        {helpText && <p className="mt-1 text-xs text-slate-500">{helpText}</p>}
    </div>
);

const FontSelector: React.FC<{ value: string; onChange: (font: string) => void; }> = ({ value, onChange }) => {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const selectedFont = googleFonts.find(f => f.name === value) || googleFonts[0];

    return (
        <div>
            <label className="block text-sm font-medium text-slate-400">Tipografia</label>
            <div ref={dropdownRef} className="relative mt-1">
                <button
                    type="button"
                    className="w-full form-select p-4 text-base text-left flex justify-between items-center bg-white text-purple-700 border-slate-300"
                    style={{ fontFamily: selectedFont.family }}
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {selectedFont.name}
                    <i className={`fas fa-chevron-down text-xs transition-transform ${isOpen ? 'rotate-180' : ''}`}></i>
                </button>
                {isOpen && (
                    <div className="absolute z-10 w-full mt-1 bg-slate-800 border border-slate-600 rounded-md shadow-lg max-h-60 overflow-auto">
                        <ul>
                            {googleFonts.map(font => (
                                <li key={font.name}>
                                    <button
                                        type="button"
                                        className="w-full text-left px-4 py-2 text-sm text-slate-200 hover:bg-slate-700"
                                        style={{ fontFamily: font.family }}
                                        onClick={() => {
                                            onChange(font.name);
                                            setIsOpen(false);
                                        }}
                                    >
                                        {font.name}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}
            </div>
        </div>
    );
};

const SocialField: React.FC<{ name: string; value: string; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void; icon: string; placeholder: string }> = ({ name, value, onChange, icon, placeholder }) => (
    <div className="flex items-center gap-2">
        <i className={`fab ${icon} fa-fw text-xl w-6 text-center text-slate-400`}></i>
        <input
            type="url"
            name={name}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            className="w-full form-input bg-white text-purple-700 border-slate-300 p-2 text-sm"
        />
    </div>
);


interface BriefingFormProps {
    briefingData: BriefingData;
    setBriefingData: React.Dispatch<React.SetStateAction<BriefingData>>;
    step: number;
}

const BriefingForm: React.FC<BriefingFormProps> = ({ briefingData, setBriefingData, step }) => {
    const [newColor, setNewColor] = useState('#FFFFFF');
    const imageInputRef = useRef<HTMLInputElement>(null);
    const [aiLoadingFields, setAiLoadingFields] = useState<Record<string, boolean>>({});
    const [isBriefingLoading, setIsBriefingLoading] = useState(false);
    
    const professionOptions = ["Selecione uma profissão...", ...professions.map(p => p.name)];

    const handleNestedChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value, type } = e.target;
        // @ts-ignore - 'checked' is a valid property on HTMLInputElement
        const checked = e.target.checked;
        const [section, field] = name.split('.');

        const finalValue = type === 'checkbox' ? checked : value;

        setBriefingData(prev => ({
            ...prev,
            [section]: {
                // @ts-ignore
                ...prev[section],
                [field]: finalValue
            }
        }));
    };

    const handleArrayChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        const [section, field] = name.split('.');
        const arrayValue = value.split('\n').map(item => item.trim()).filter(Boolean);

        setBriefingData(prev => ({
            ...prev,
            [section]: {
                // @ts-ignore
                ...prev[section],
                [field]: arrayValue
            }
        }));
    };

    const handleAddColor = () => {
        if (newColor && !briefingData.visual_identity.color_palette.includes(newColor)) {
            setBriefingData(prev => ({
                ...prev,
                visual_identity: {
                    ...prev.visual_identity,
                    color_palette: [...prev.visual_identity.color_palette, newColor]
                }
            }));
        }
    };
    
    const handleRemoveColor = (colorToRemove: string) => {
        setBriefingData(prev => ({
            ...prev,
            visual_identity: {
                ...prev.visual_identity,
                color_palette: prev.visual_identity.color_palette.filter(c => c !== colorToRemove)
            }
        }));
    };

    const handleSelectPalette = (colors: string[]) => {
        setBriefingData(prev => ({
            ...prev,
            visual_identity: {
                ...prev.visual_identity,
                color_palette: colors
            }
        }));
    };
    
    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                const result = event.target?.result as string;
                setBriefingData(prev => ({
                    ...prev,
                    visual_identity: {
                        ...prev.visual_identity,
                        referenceImage: {
                            base64: result.split(',')[1],
                            mimeType: file.type,
                        }
                    }
                }));
            };
            reader.readAsDataURL(file);
        }
    };
    
    const handleRemoveImage = () => {
        setBriefingData(prev => ({
            ...prev,
            visual_identity: {
                ...prev.visual_identity,
                referenceImage: null
            }
        }));
        if(imageInputRef.current) {
            imageInputRef.current.value = "";
        }
    };
    
    const handleAIAssist = async (name: string, label: string) => {
        const [section, field] = name.split('.');
        setAiLoadingFields(prev => ({ ...prev, [name]: true }));
        try {
            const context = `para uma empresa chamada "${briefingData.project_info.brand_name}" que faz o seguinte: "${briefingData.project_info.description}"`;
            const suggestionPrompt = `Gere uma sugestão criativa para o campo "${label}". O contexto é: ${context}. A resposta deve ser apenas o texto para o campo, sem aspas.`;
            const suggestion = await generateTextSuggestion(suggestionPrompt);

            setBriefingData(prev => {
                const updatedSection = {
                     // @ts-ignore
                    ...prev[section],
                    [field]: suggestion.trim().replace(/^"|"$/g, '')
                };
                 return { ...prev, [section]: updatedSection };
            });

        } catch (err) {
            console.error(`AI assist failed for ${name}:`, err);
        } finally {
            setAiLoadingFields(prev => ({ ...prev, [name]: false }));
        }
    };

    const handleGenerateAIBriefing = async () => {
        if (!briefingData.project_info.profession || !briefingData.project_info.brand_name) {
            alert("Por favor, preencha a Profissão e o Nome da Marca primeiro.");
            return;
        }
        setIsBriefingLoading(true);
        try {
            const suggestions: BriefingSuggestion = await generateBriefingSuggestions(
                briefingData.project_info.profession,
                briefingData.project_info.brand_name
            );

            setBriefingData(prev => ({
                ...prev,
                project_info: {
                    ...prev.project_info,
                    slogan: suggestions.slogan || prev.project_info.slogan,
                    description: suggestions.description || prev.project_info.description,
                    audience: suggestions.audience || prev.project_info.audience,
                    tone_of_voice: suggestions.tone_of_voice || prev.project_info.tone_of_voice,
                },
                site_objectives: {
                    ...prev.site_objectives,
                    main_goal: suggestions.main_goal || prev.site_objectives.main_goal,
                    primary_actions: suggestions.primary_actions || prev.site_objectives.primary_actions,
                },
                site_structure: {
                    ...prev.site_structure,
                    sections: suggestions.sections || prev.site_structure.sections,
                },
                content_and_copy: {
                    ...prev.content_and_copy,
                    seo_keywords: suggestions.seo_keywords || prev.content_and_copy.seo_keywords,
                }
            }));
        } catch (err) {
            console.error("Failed to generate AI briefing:", err);
            alert("Ocorreu um erro ao gerar o briefing com IA. Tente novamente.");
        } finally {
            setIsBriefingLoading(false);
        }
    };
    
    const renderStep = () => {
        switch (step) {
            case 0:
                return (
                    <BriefingSectionCard title="1. Informações do Projeto" icon="fa-info-circle" bandColor="indigo">
                         <FormField
                            label="Sua Profissão"
                            name="project_info.profession"
                            value={briefingData.project_info.profession}
                            onChange={handleNestedChange}
                            type="select"
                            options={professionOptions}
                            icon="fa-user-tie"
                            iconColor={colorClasses.indigo.text}
                        />
                        <Field label="Nome da Marca/Empresa" name="project_info.brand_name" value={briefingData.project_info.brand_name} onChange={handleNestedChange} />
                        <Field label="Nome do Site/Projeto" name="project_info.project_name" value={briefingData.project_info.project_name} onChange={handleNestedChange} />
                        
                        <div className="pt-4 mt-4 border-t border-slate-700">
                            <button
                                type="button"
                                onClick={handleGenerateAIBriefing}
                                disabled={!briefingData.project_info.profession || briefingData.project_info.profession === "Selecione uma profissão..." || !briefingData.project_info.brand_name || isBriefingLoading}
                                className="w-full btn-primary flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {isBriefingLoading ? (
                                    <span className="loading-dots">A gerar briefing</span>
                                ) : (
                                    <>
                                        <i className="fas fa-magic-wand-sparkles"></i>
                                        Gerar Briefing com IA
                                    </>
                                )}
                            </button>
                            <p className="text-xs text-slate-500 mt-2 text-center">Preencha "Profissão" e "Nome da Marca" para ativar.</p>
                        </div>
    
                        <Field label="Slogan (Opcional)" name="project_info.slogan" value={briefingData.project_info.slogan} onChange={handleNestedChange} onAIAssist={() => handleAIAssist('project_info.slogan', 'Slogan')} isAILoading={aiLoadingFields['project_info.slogan']} />
                        <Field label="Descrição do Negócio" name="project_info.description" value={briefingData.project_info.description} onChange={handleNestedChange} type="textarea" rows={10} onAIAssist={() => handleAIAssist('project_info.description', 'Descrição do Negócio')} isAILoading={aiLoadingFields['project_info.description']} />
                        <Field label="Público-Alvo" name="project_info.audience" value={briefingData.project_info.audience} onChange={handleNestedChange} type="textarea" rows={8} helpText="Idade, interesses, dor principal, etc." onAIAssist={() => handleAIAssist('project_info.audience', 'Público-Alvo')} isAILoading={aiLoadingFields['project_info.audience']} />
                        <Field label="Tom de Voz" name="project_info.tone_of_voice" value={briefingData.project_info.tone_of_voice} onChange={handleNestedChange} placeholder="Ex: Formal, descontraído, profissional" />
                    </BriefingSectionCard>
                );
            case 1:
                return (
                     <BriefingSectionCard title="2. Identidade Visual" icon="fa-palette" bandColor="pink">
                        <Field label="URL do Logo (PNG/SVG)" name="visual_identity.logo_url" value={briefingData.visual_identity.logo_url} onChange={handleNestedChange} type="url" />
                        <Field label="Descrição do Logotipo" name="visual_identity.logo_description" value={briefingData.visual_identity.logo_description} onChange={handleNestedChange} type="textarea" rows={3} helpText="Descreva o logotipo caso não tenha um URL."/>
                        <Field label="Descrição do Escritório/Ambiente" name="visual_identity.office_description" value={briefingData.visual_identity.office_description} onChange={handleNestedChange} type="textarea" rows={4} helpText="Descreva o ambiente físico do seu negócio."/>
                         <div>
                            <label className="block text-sm font-medium text-slate-400">Paleta de Cores</label>
                             <p className="text-xs text-slate-500 mb-2">Adicione cores manualmente ou escolha uma paleta pré-definida abaixo.</p>
                            <div className="flex items-center gap-2 mt-1">
                                <input
                                    type="color"
                                    value={newColor}
                                    onChange={(e) => setNewColor(e.target.value)}
                                    className="w-10 h-10 p-1 rounded border-slate-600 bg-slate-800 cursor-pointer"
                                />
                                <input
                                    type="text"
                                    value={newColor}
                                    onChange={(e) => setNewColor(e.target.value)}
                                    className="flex-grow form-input bg-white text-purple-700 p-2 text-sm"
                                    placeholder="#RRGGBB"
                                />
                                <button
                                    type="button"
                                    onClick={handleAddColor}
                                    className="bg-indigo-600 text-white rounded-md px-3 py-2 text-sm font-semibold"
                                >
                                    Adicionar
                                </button>
                            </div>
                            <div className="flex flex-wrap gap-2 items-center mt-2 min-h-[32px]">
                                {briefingData.visual_identity.color_palette.map(color => (
                                    <div key={color} className="relative group">
                                        <div style={{ backgroundColor: color }} className="w-8 h-8 rounded border border-slate-600"></div>
                                        <button type="button" onClick={() => handleRemoveColor(color)} className="absolute -top-1 -right-1 bg-red-600 text-white rounded-full w-4 h-4 text-xs flex items-center justify-center opacity-0 group-hover:opacity-100">&times;</button>
                                    </div>
                                ))}
                            </div>
                             <div className="mt-4 pt-4 border-t border-slate-700">
                                <div className="space-y-3">
                                    {predefinedColorPalettes.map(palette => (
                                        <div 
                                            key={palette.name} 
                                            className="p-2 rounded-lg bg-slate-700/50 hover:bg-slate-700 cursor-pointer transition-colors"
                                            onClick={() => handleSelectPalette(palette.colors)}
                                            role="button"
                                            aria-label={`Selecionar paleta ${palette.name}`}
                                        >
                                            <p className="text-xs font-semibold text-slate-300 mb-1">{palette.name}</p>
                                            <div className="flex gap-1">
                                                {palette.colors.map(color => (
                                                    <div key={color} style={{ backgroundColor: color }} className="w-full h-5 rounded-sm border border-slate-800 flex-1"></div>
                                                ))}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                        <FontSelector 
                            value={briefingData.visual_identity.typography}
                            onChange={(font) => handleNestedChange({ target: { name: 'visual_identity.typography', value: font } } as any)}
                        />
                        <Field label="Estilo Visual" name="visual_identity.style" value={briefingData.visual_identity.style} onChange={handleNestedChange} placeholder="Ex: Moderno, minimalista, dark mode" onAIAssist={() => handleAIAssist('visual_identity.style', 'Estilo Visual')} isAILoading={aiLoadingFields['visual_identity.style']} />
                        <Field label="Estilo de Ilustração" name="visual_identity.illustration_style" value={briefingData.visual_identity.illustration_style} onChange={handleNestedChange} placeholder="Ex: Realista, 3D, Pixar, flat"/>
                        <Field label="Sites de Referência" name="visual_identity.reference_sites" value={briefingData.visual_identity.reference_sites} onChange={handleArrayChange} type="textarea" rows={5} helpText="Um site por linha"/>
                        <div>
                            <label className="block text-sm font-medium text-slate-400">Imagem de Referência Visual (Opcional)</label>
                            <input
                                type="file"
                                accept="image/*"
                                onChange={handleImageUpload}
                                ref={imageInputRef}
                                className="mt-1 w-full text-sm file:mr-2 file:py-1 file:px-2 file:rounded-md file:border-0 file:bg-slate-700 file:text-slate-300"
                            />
                             {briefingData.visual_identity.referenceImage && (
                                <div className="mt-2 relative group w-fit">
                                    <img
                                        src={`data:${briefingData.visual_identity.referenceImage.mimeType};base64,${briefingData.visual_identity.referenceImage.base64}`}
                                        alt="Referência"
                                        className="max-h-40 rounded-md"
                                    />
                                    <button
                                        type="button"
                                        onClick={handleRemoveImage}
                                        className="absolute top-1 right-1 bg-red-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs opacity-0 group-hover:opacity-100 transition-opacity"
                                        title="Remover imagem"
                                    >
                                        &times;
                                    </button>
                                </div>
                            )}
                        </div>
                    </BriefingSectionCard>
                );
            case 2:
                return (
                    <BriefingSectionCard title="3. Objetivos e Estrutura" icon="fa-bullseye" bandColor="teal">
                        <Field label="Objetivo Principal" name="site_objectives.main_goal" value={briefingData.site_objectives.main_goal} onChange={handleNestedChange} placeholder="Ex: Vendas, geração de leads" />
                        <Field label="Ações Primárias" name="site_objectives.primary_actions" value={briefingData.site_objectives.primary_actions} onChange={handleArrayChange} type="textarea" rows={5} helpText="Uma ação por linha (Ex: Comprar produto)"/>
                        <Field label="Seções da Landing Page" name="site_structure.sections" value={briefingData.site_structure.sections} onChange={handleArrayChange} type="textarea" rows={12} helpText="Uma seção por linha, na ordem desejada" onAIAssist={() => handleAIAssist('site_structure.sections', 'Seções da Landing Page')} isAILoading={aiLoadingFields['site_structure.sections']} />
                    </BriefingSectionCard>
                );
            case 3:
                return (
                    <BriefingSectionCard title="4. Conteúdo e Funcionalidades" icon="fa-cogs" bandColor="amber">
                        <div className="flex items-center gap-3">
                           <Field label="Gerar Textos com IA?" name="content_and_copy.generate_texts_with_ai" value={briefingData.content_and_copy.generate_texts_with_ai} onChange={handleNestedChange} type="checkbox"/>
                        </div>
                        <Field label="Palavras-chave para SEO" name="content_and_copy.seo_keywords" value={briefingData.content_and_copy.seo_keywords} onChange={handleArrayChange} type="textarea" rows={5} helpText="Separar por vírgula ou linha" onAIAssist={() => handleAIAssist('content_and_copy.seo_keywords', 'Palavras-chave para SEO')} isAILoading={aiLoadingFields['content_and_copy.seo_keywords']} />
                        <div className="pt-4 border-t border-slate-700 space-y-4">
                            <h4 className="font-semibold text-white">SEO</h4>
                            <Field label="Meta Title" name="seo.meta_title" value={briefingData.seo.meta_title} onChange={handleNestedChange} />
                            <Field label="Meta Description" name="seo.meta_description" value={briefingData.seo.meta_description} onChange={handleNestedChange} type="textarea" rows={3} />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="flex items-center gap-3">
                               <Field label="Formulários" name="functionalities.forms" value={briefingData.functionalities.forms} onChange={handleNestedChange} type="checkbox"/>
                            </div>
                             <div className="flex items-center gap-3">
                               <Field label="Chatbot" name="functionalities.chatbot" value={briefingData.functionalities.chatbot} onChange={handleNestedChange} type="checkbox"/>
                            </div>
                        </div>
                    </BriefingSectionCard>
                );
            case 4:
                return (
                     <BriefingSectionCard title="5. Contato e Redes Sociais" icon="fa-address-book" bandColor="pink">
                        <Field label="Telefone de Contato" name="contact_and_socials.phone" value={briefingData.contact_and_socials.phone} onChange={handleNestedChange} />
                        <Field label="E-mail Principal" name="contact_and_socials.email" value={briefingData.contact_and_socials.email} onChange={handleNestedChange} type="text" />
                        <Field label="Endereço Físico" name="contact_and_socials.address" value={briefingData.contact_and_socials.address} onChange={handleNestedChange} type="textarea" rows={3} />
                        <Field label="WhatsApp" name="contact_and_socials.whatsapp" value={briefingData.contact_and_socials.whatsapp} onChange={handleNestedChange} helpText="Número com código do país, ex: 5511987654321" />
                        
                        <div className="space-y-3 pt-4 border-t border-slate-700">
                            <label className="block text-sm font-medium text-slate-400">Redes Sociais (Opcional)</label>
                            <SocialField name="contact_and_socials.instagram" value={briefingData.contact_and_socials.instagram} onChange={handleNestedChange} icon="fa-instagram" placeholder="URL do Instagram" />
                            <SocialField name="contact_and_socials.facebook" value={briefingData.contact_and_socials.facebook} onChange={handleNestedChange} icon="fa-facebook" placeholder="URL do Facebook" />
                            <SocialField name="contact_and_socials.linkedin" value={briefingData.contact_and_socials.linkedin} onChange={handleNestedChange} icon="fa-linkedin" placeholder="URL do LinkedIn" />
                            <SocialField name="contact_and_socials.twitter" value={briefingData.contact_and_socials.twitter} onChange={handleNestedChange} icon="fa-twitter" placeholder="URL do Twitter / X" />
                            <SocialField name="contact_and_socials.tiktok" value={briefingData.contact_and_socials.tiktok} onChange={handleNestedChange} icon="fa-tiktok" placeholder="URL do TikTok" />
                        </div>
                    </BriefingSectionCard>
                );
            case 5:
                return (
                    <BriefingSectionCard title="6. Observações Finais" icon="fa-clipboard-check" bandColor="slate">
                        <Field label="O que NÃO incluir" name="notes.dont_include" value={briefingData.notes.dont_include} onChange={handleNestedChange} type="textarea" rows={5}/>
                        <Field label="Instruções Extras" name="notes.extra_instructions" value={briefingData.notes.extra_instructions} onChange={handleNestedChange} type="textarea" rows={5}/>
                    </BriefingSectionCard>
                );
            default:
                return null;
        }
    };

    return <div className="animate-fadeIn">{renderStep()}</div>;
};

export default BriefingForm;