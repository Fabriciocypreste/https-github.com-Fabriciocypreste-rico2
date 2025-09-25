import React, { useState, useEffect, useRef } from 'react';

export interface ImageUpload {
    base64: string;
    mimeType: string;
}

interface ImageBrandingOptionsProps {
    onReferenceImageChange: (image: ImageUpload | null) => void;
    onLogoImageChange: (image: ImageUpload | null) => void;
    hideReferenceImage?: boolean;
    hideLogo?: boolean;
}

const ImageBrandingOptions: React.FC<ImageBrandingOptionsProps> = ({ 
    onReferenceImageChange, 
    onLogoImageChange,
    hideReferenceImage = false,
    hideLogo = false
}) => {
    const [referencePreview, setReferencePreview] = useState<string | null>(null);
    const [logoPreview, setLogoPreview] = useState<string | null>(null);
    const [useBrandKitLogo, setUseBrandKitLogo] = useState(true);
    const [brandKitLogo, setBrandKitLogo] = useState<ImageUpload | null>(null);

    const refInputRef = useRef<HTMLInputElement>(null);
    const logoInputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        try {
            const savedKit = localStorage.getItem('publixy-brand-kit');
            if (savedKit) {
                const kit = JSON.parse(savedKit);
                if (kit.logo) {
                    const match = kit.logo.match(/^data:(.*);base64,(.*)$/);
                    if (match && match.length === 3) {
                        const logoData = { mimeType: match[1], base64: match[2] };
                        setBrandKitLogo(logoData);
                        if (useBrandKitLogo) {
                             setLogoPreview(kit.logo);
                             onLogoImageChange(logoData);
                        }
                    }
                }
            }
        } catch (error) {
            console.error("Failed to load brand kit logo:", error);
        }
    }, [useBrandKitLogo, onLogoImageChange]);

    const handleFileChange = (
        e: React.ChangeEvent<HTMLInputElement>,
        type: 'reference' | 'logo'
    ) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                const result = event.target?.result as string;
                const fileData = {
                    base64: result.split(',')[1],
                    mimeType: file.type,
                };
                if (type === 'reference') {
                    setReferencePreview(result);
                    onReferenceImageChange(fileData);
                } else {
                    setLogoPreview(result);
                    onLogoImageChange(fileData);
                    setUseBrandKitLogo(false);
                }
            };
            reader.readAsDataURL(file);
        }
    };
    
    const removeImage = (type: 'reference' | 'logo') => {
        if (type === 'reference') {
            setReferencePreview(null);
            onReferenceImageChange(null);
            if (refInputRef.current) refInputRef.current.value = "";
        } else {
            setLogoPreview(null);
            onLogoImageChange(null);
            if (logoInputRef.current) logoInputRef.current.value = "";
        }
    };

    const handleToggleBrandKit = () => {
        const newUseState = !useBrandKitLogo;
        setUseBrandKitLogo(newUseState);
        if (newUseState && brandKitLogo) {
            setLogoPreview(`data:${brandKitLogo.mimeType};base64,${brandKitLogo.base64}`);
            onLogoImageChange(brandKitLogo);
        } else {
            removeImage('logo');
        }
    };

    return (
        <div className="space-y-4 pt-4">
            {!hideReferenceImage && (
                <div className="p-4 bg-gray-50 dark:bg-black/20 rounded-lg border border-dashed border-gray-300 dark:border-slate-700">
                    <label className="block text-sm font-medium text-[var(--text-secondary)] mb-2">Imagem de Referência (Opcional)</label>
                    {!referencePreview ? (
                        <div className="flex justify-center items-center w-full h-24 border-2 border-dashed border-gray-300 dark:border-slate-700 rounded-lg cursor-pointer hover:bg-gray-100 dark:hover:bg-black/30" onClick={() => refInputRef.current?.click()}>
                            <div className="text-center"><i className="fas fa-cloud-upload-alt text-2xl text-gray-400 dark:text-gray-500"></i><p className="text-xs text-gray-500 dark:text-gray-400">Clique para carregar</p></div>
                        </div>
                    ) : (
                        <div className="relative group">
                            <img src={referencePreview} alt="Pré-visualização da Referência" className="w-full max-h-48 object-contain rounded-lg" />
                            <button onClick={() => removeImage('reference')} className="absolute top-2 right-2 bg-black/50 text-white rounded-full w-6 h-6 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity" title="Remover imagem">&times;</button>
                        </div>
                    )}
                    <input type="file" ref={refInputRef} accept="image/*" onChange={(e) => handleFileChange(e, 'reference')} className="hidden" />
                </div>
            )}

            {!hideLogo && (
                 <div className="p-4 bg-gray-50 dark:bg-black/20 rounded-lg border border-dashed border-gray-300 dark:border-slate-700">
                    <label className="block text-sm font-medium text-[var(--text-secondary)] mb-2">Logótipo da Marca (Opcional)</label>
                    {brandKitLogo && (
                         <div className="flex items-center justify-between bg-gray-100 dark:bg-black/30 p-2 rounded-md mb-2">
                             <span className="text-xs font-medium text-[var(--text-primary)]">Usar logo do Kit de Marca</span>
                             <label htmlFor="use-brand-kit-logo" className="relative inline-flex items-center cursor-pointer">
                                 <input type="checkbox" id="use-brand-kit-logo" className="sr-only peer" checked={useBrandKitLogo} onChange={handleToggleBrandKit} />
                                 <div className="w-9 h-5 bg-gray-200 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-purple-600"></div>
                             </label>
                         </div>
                    )}
                    {!logoPreview ? (
                        <div className="flex justify-center items-center w-full h-24 border-2 border-dashed border-gray-300 dark:border-slate-700 rounded-lg cursor-pointer hover:bg-gray-100 dark:hover:bg-black/30" onClick={() => logoInputRef.current?.click()}>
                            <div className="text-center"><i className="fas fa-cloud-upload-alt text-2xl text-gray-400 dark:text-gray-500"></i><p className="text-xs text-gray-500 dark:text-gray-400">Carregar logótipo</p></div>
                        </div>
                    ) : (
                        <div className="relative group">
                            <img src={logoPreview} alt="Pré-visualização do Logótipo" className="w-full max-h-48 object-contain rounded-lg bg-white dark:bg-slate-300 p-2" />
                            <button onClick={() => removeImage('logo')} className="absolute top-2 right-2 bg-black/50 text-white rounded-full w-6 h-6 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity" title="Remover logótipo">&times;</button>
                        </div>
                    )}
                    <input type="file" ref={logoInputRef} accept="image/*" onChange={(e) => handleFileChange(e, 'logo')} className="hidden" />
                 </div>
            )}
        </div>
    );
};

export default ImageBrandingOptions;