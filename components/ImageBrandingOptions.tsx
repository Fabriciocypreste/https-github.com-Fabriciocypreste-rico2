import React, { useState, useRef } from 'react';
import { ImageUpload } from '../types';
import { urlToImageUpload, findLogoUrl, findReferenceImageUrl } from '../services/geminiService';
import FormField from './FormField';

interface ImageBrandingOptionsProps {
    onReferenceImageChange: (image: ImageUpload | null) => void;
    onLogoImageChange: (image: ImageUpload | null) => void;
    hideReferenceImage?: boolean;
    hideLogo?: boolean;
    brandNameForLogo?: string;
    styleForReference?: string;
}

const ImageBrandingOptions: React.FC<ImageBrandingOptionsProps> = ({ 
    onReferenceImageChange, 
    onLogoImageChange,
    hideReferenceImage = false,
    hideLogo = false,
    brandNameForLogo,
    styleForReference,
}) => {
    const [referenceUrl, setReferenceUrl] = useState('');
    const [logoUrl, setLogoUrl] = useState('');
    const [referencePreview, setReferencePreview] = useState<string | null>(null);
    const [logoPreview, setLogoPreview] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState({ reference: false, logo: false });
    const [isAiUrlLoading, setIsAiUrlLoading] = useState({ reference: false, logo: false });
    const [error, setError] = useState<{ reference: string | null, logo: string | null }>({ reference: null, logo: null });

    const referenceFileRef = useRef<HTMLInputElement>(null);
    const logoFileRef = useRef<HTMLInputElement>(null);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, type: 'reference' | 'logo') => {
        const file = e.target.files?.[0];
        const setter = type === 'reference' ? onReferenceImageChange : onLogoImageChange;
        const previewSetter = type === 'reference' ? setReferencePreview : setLogoPreview;
        const urlSetter = type === 'reference' ? setReferenceUrl : setLogoUrl;
        const errorSetter = (err: string | null) => setError(prev => ({ ...prev, [type]: err }));
        const loadingSetter = (isLoading: boolean) => setIsLoading(prev => ({ ...prev, [type]: isLoading }));

        if (file) {
            loadingSetter(true);
            errorSetter(null);
            const reader = new FileReader();
            reader.onload = (event) => {
                const result = event.target?.result as string;
                setter({ base64: result.split(',')[1], mimeType: file.type });
                previewSetter(result);
                urlSetter('');
                loadingSetter(false);
            };
            reader.onerror = () => {
                errorSetter("Falha ao ler o ficheiro.");
                loadingSetter(false);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleUrlChange = async (url: string, type: 'reference' | 'logo') => {
        const urlSetter = type === 'reference' ? setReferenceUrl : setLogoUrl;
        const setter = type === 'reference' ? onReferenceImageChange : onLogoImageChange;
        const previewSetter = type === 'reference' ? setReferencePreview : setLogoPreview;
        const loadingSetter = (isLoading: boolean) => setIsLoading(prev => ({ ...prev, [type]: isLoading }));
        const errorSetter = (err: string | null) => setError(prev => ({ ...prev, [type]: err }));

        urlSetter(url);

        if (!url.trim() || !/^https?:\/\//.test(url.trim())) {
            setter(null);
            previewSetter(null);
            errorSetter(null);
            return;
        }

        loadingSetter(true);
        errorSetter(null);
        try {
            const imageUploadData = await urlToImageUpload(url);
            if (imageUploadData) {
                setter(imageUploadData);
                previewSetter(url);
            }
        } catch (err: any) {
            setter(null);
            previewSetter(null);
            errorSetter(err.message || 'Erro ao carregar URL.');
        } finally {
            loadingSetter(false);
        }
    };
    
    const handleAILogoUrl = async () => {
        if (!brandNameForLogo) {
            setError(prev => ({ ...prev, logo: "Nome da empresa/marca não fornecido para a pesquisa." }));
            return;
        }
        setIsAiUrlLoading(prev => ({ ...prev, logo: true }));
        setError(prev => ({...prev, logo: null}));
        try {
            const url = await findLogoUrl(brandNameForLogo);
            await handleUrlChange(url, 'logo');
        } catch (err: any) {
            setError(prev => ({ ...prev, logo: err.message || "Não foi possível encontrar um logótipo." }));
        } finally {
            setIsAiUrlLoading(prev => ({ ...prev, logo: false }));
        }
    };

    const handleAIReferenceUrl = async () => {
        if (!styleForReference) {
            setError(prev => ({ ...prev, reference: "Tema/estilo não fornecido para a pesquisa." }));
            return;
        }
        setIsAiUrlLoading(prev => ({ ...prev, reference: true }));
        setError(prev => ({...prev, reference: null}));
        try {
            const url = await findReferenceImageUrl(`inspiração de estilo para ${styleForReference}`);
            await handleUrlChange(url, 'reference');
        } catch (err: any) {
            setError(prev => ({ ...prev, reference: err.message || "Não foi possível encontrar uma imagem de referência." }));
        } finally {
            setIsAiUrlLoading(prev => ({ ...prev, reference: false }));
        }
    };


    const handleRemove = (type: 'reference' | 'logo') => {
        if (type === 'reference') {
            onReferenceImageChange(null);
            setReferencePreview(null);
            setReferenceUrl('');
            if (referenceFileRef.current) referenceFileRef.current.value = '';
        } else {
            onLogoImageChange(null);
            setLogoPreview(null);
            setLogoUrl('');
            if (logoFileRef.current) logoFileRef.current.value = '';
        }
    };

    const UploadSection: React.FC<{
        type: 'reference' | 'logo';
        title: string;
        preview: string | null;
        url: string;
        onUrlChange: (newUrl: string) => void;
        onUrlBlur: () => void;
        onFileClick: () => void;
        onRemove: () => void;
        loading: boolean;
        onAIAssist?: () => void;
        isAILoading?: boolean;
        errorText?: string | null;
    }> = ({ type, title, preview, url, onUrlChange, onUrlBlur, onFileClick, onRemove, loading, onAIAssist, isAILoading, errorText }) => {
        return (
            <div className="p-4 bg-gray-50 dark:bg-black/20 rounded-lg border border-dashed border-gray-300 dark:border-slate-700 space-y-3">
                <label className="block text-sm font-medium text-[var(--text-secondary)]">{title}</label>
                
                {loading && (
                    <div className="flex justify-center items-center h-24">
                        <div className="spinner !w-8 !h-8" role="status"></div>
                        <span className="ml-4 text-sm text-[var(--text-secondary)]">A processar imagem...</span>
                    </div>
                )}
                
                {!loading && preview && (
                    <div className="relative group">
                        <img src={preview} alt={`Pré-visualização de ${type}`} className={`w-full max-h-48 object-contain rounded-lg ${type === 'logo' ? 'bg-white dark:bg-slate-300 p-2' : ''}`} />
                        <button type="button" onClick={onRemove} className="absolute top-2 right-2 bg-black/50 text-white rounded-full w-6 h-6 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity" title={`Remover ${type}`}>&times;</button>
                    </div>
                )}
                
                {!loading && !preview && (
                    <div className="space-y-3">
                        <FormField 
                            name={`${type}Url`}
                            label=""
                            icon={type === 'logo' ? 'fa-link' : 'fa-image'}
                            iconColor="text-purple-500"
                            value={url}
                            onChange={(e) => onUrlChange(e.target.value)}
                            onBlur={onUrlBlur}
                            placeholder="Cole um URL..."
                            onAIAssist={onAIAssist}
                            isAILoading={isAILoading}
                            error={errorText || undefined}
                        />
                        <div className="text-center text-xs text-slate-500">ou</div>
                        <button
                            type="button"
                            onClick={onFileClick}
                            className="w-full flex items-center justify-center gap-2 p-3 border-2 border-dashed border-gray-300 dark:border-slate-700 rounded-lg cursor-pointer hover:bg-gray-100 dark:hover:bg-black/30"
                        >
                            <i className="fas fa-upload"></i>
                            Carregar do dispositivo
                        </button>
                    </div>
                )}
            </div>
        );
    };

    return (
        <div className="space-y-4 pt-4 border-t border-gray-200 dark:border-slate-700">
             <h3 className="font-bold text-lg text-white mb-2">🖼️ Assets Visuais (Opcional)</h3>
            {!hideReferenceImage && (
                <>
                    <UploadSection 
                        type="reference"
                        title="Imagem de Referência de Estilo"
                        preview={referencePreview}
                        url={referenceUrl}
                        onUrlChange={(url) => handleUrlChange(url, 'reference')}
                        onUrlBlur={() => {}}
                        onFileClick={() => referenceFileRef.current?.click()}
                        onRemove={() => handleRemove('reference')}
                        loading={isLoading.reference}
                        onAIAssist={styleForReference ? handleAIReferenceUrl : undefined}
                        isAILoading={isAiUrlLoading.reference}
                        errorText={error.reference}
                    />
                    <input type="file" ref={referenceFileRef} onChange={(e) => handleFileChange(e, 'reference')} accept="image/*" className="hidden" />
                </>
            )}

            {!hideLogo && (
                <>
                    <UploadSection 
                        type="logo"
                        title="Logótipo da Marca"
                        preview={logoPreview}
                        url={logoUrl}
                        onUrlChange={(url) => handleUrlChange(url, 'logo')}
                        onUrlBlur={() => {}}
                        onFileClick={() => logoFileRef.current?.click()}
                        onRemove={() => handleRemove('logo')}
                        loading={isLoading.logo}
                        onAIAssist={brandNameForLogo ? handleAILogoUrl : undefined}
                        isAILoading={isAiUrlLoading.logo}
                        errorText={error.logo}
                    />
                    <input type="file" ref={logoFileRef} onChange={(e) => handleFileChange(e, 'logo')} accept="image/*" className="hidden" />
                </>
            )}
        </div>
    );
};

export default ImageBrandingOptions;