import React, { useState, useEffect, useRef } from 'react';
import { BrandKit, User } from '../types';
import { getCurrentUser } from '../services/authService';
import CameraCaptureModal from '../components/CameraCaptureModal';

interface BrandKitPageProps {
    // No user prop needed anymore
}

const BrandKitPage: React.FC<BrandKitPageProps> = () => {
    const [currentUser, setCurrentUser] = useState<User | null>(null);
    const [brandKit, setBrandKit] = useState<BrandKit>({
        logo: null,
        colors: ['#7B42F6', '#c026d3', '#ffffff', '#0D0924'],
        primaryFont: 'Inter',
        secondaryFont: 'Inter',
        brand_images: [],
    });
    const [newColor, setNewColor] = useState('#000000');
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const logoInputRef = useRef<HTMLInputElement>(null);
    const brandImagesInputRef = useRef<HTMLInputElement>(null);
    const [isLogoCameraOpen, setIsLogoCameraOpen] = useState(false);
    const [isBrandImageCameraOpen, setIsBrandImageCameraOpen] = useState(false);

    useEffect(() => {
        const user = getCurrentUser();
        setCurrentUser(user);

        if (!user) {
            setError("Utilizador não autenticado. Não é possível carregar o Kit de Marca.");
            setIsLoading(false);
            return;
        }

        setIsLoading(true);
        
        try {
            const storageKey = `publixy-brand-kit-${user.id}`;
            const localKitJson = localStorage.getItem(storageKey);
            if (localKitJson) {
                const localKit = JSON.parse(localKitJson);
                setBrandKit(prev => ({...prev, ...localKit}));
            }
        } catch(e) { 
            console.error("Failed to parse local brand kit", e);
            setError("Não foi possível carregar o Kit de Marca localmente.");
        } finally {
            setIsLoading(false);
        }
    }, []);

    const handleSave = () => {
        if (!currentUser) {
            alert("Precisa de estar autenticado para guardar o Kit de Marca.");
            return;
        }

        try {
            const storageKey = `publixy-brand-kit-${currentUser.id}`;
            localStorage.setItem(storageKey, JSON.stringify(brandKit));
            alert('Kit de Marca guardado com sucesso!');
        } catch (e) {
            console.error("Failed to save brand kit to local storage", e);
            alert("Ocorreu um erro ao guardar o Kit de Marca.");
        }
    };
    
    const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                setBrandKit(prev => ({ ...prev, logo: event.target?.result as string }));
            };
            reader.readAsDataURL(file);
        }
    };

    const handleLogoCapture = (dataUrl: string) => {
        setBrandKit(prev => ({ ...prev, logo: dataUrl }));
        setIsLogoCameraOpen(false);
    };

    const handleBrandImagesUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files;
        if (!files) return;

        Array.from(files).forEach((file: File) => {
            const reader = new FileReader();
            reader.onload = (event) => {
                const dataUrl = event.target?.result as string;
                setBrandKit(prev => {
                    const existingImages = prev.brand_images || [];
                    if (existingImages.includes(dataUrl)) return prev;
                    return { ...prev, brand_images: [...existingImages, dataUrl] };
                });
            };
            reader.readAsDataURL(file);
        });
    };

    const handleBrandImageCapture = (dataUrl: string) => {
        setBrandKit(prev => {
            const existingImages = prev.brand_images || [];
            if (existingImages.includes(dataUrl)) return prev;
            return { ...prev, brand_images: [...existingImages, dataUrl] };
        });
        setIsBrandImageCameraOpen(false);
    };

    const handleRemoveBrandImage = (imageToRemove: string) => {
        setBrandKit(prev => ({
            ...prev,
            brand_images: (prev.brand_images || []).filter(img => img !== imageToRemove)
        }));
    };
    
    const handleAddColor = () => {
        if (newColor && !brandKit.colors.includes(newColor)) {
            setBrandKit(prev => ({ ...prev, colors: [...prev.colors, newColor] }));
        }
    };

    const handleRemoveColor = (colorToRemove: string) => {
        setBrandKit(prev => ({ ...prev, colors: prev.colors.filter(c => c !== colorToRemove) }));
    };

    if (isLoading) {
        return <div className="text-center p-8">A carregar Kit de Marca...</div>;
    }
    
    if (error) {
        return <div className="text-center p-8 text-red-500 bg-red-100 dark:bg-red-900/50 rounded-lg">{error}</div>;
    }

    return (
        <section id="brand-kit-page" className="bg-white dark:bg-slate-900/50 border border-gray-200 dark:border-slate-800 p-8 rounded-lg shadow-lg space-y-8">
            {isLogoCameraOpen && <CameraCaptureModal onClose={() => setIsLogoCameraOpen(false)} onCapture={handleLogoCapture} />}
            {isBrandImageCameraOpen && <CameraCaptureModal onClose={() => setIsBrandImageCameraOpen(false)} onCapture={handleBrandImageCapture} />}
            
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Kit de Marca</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Logo & Fonts Section */}
                <div className="space-y-8">
                    <div>
                        <h3 className="text-xl font-bold text-purple-600 dark:text-purple-400 mb-4">Logótipo</h3>
                        {brandKit.logo ? (
                            <div className="relative group">
                                <div className="w-full h-48 bg-gray-100 dark:bg-black/20 rounded-lg flex items-center justify-center border border-gray-300 dark:border-slate-700">
                                    <img src={brandKit.logo} alt="Brand Logo" className="max-h-full max-w-full p-4 object-contain" />
                                </div>
                                <button
                                    onClick={() => setBrandKit(prev => ({ ...prev, logo: null }))}
                                    className="absolute top-2 right-2 bg-red-600 text-white rounded-full w-6 h-6 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                                >
                                    &times;
                                </button>
                            </div>
                        ) : (
                            <div className="flex flex-col sm:flex-row gap-4">
                                <button type="button" className="flex-1 h-32 flex flex-col items-center justify-center gap-2 bg-gray-100 dark:bg-black/20 rounded-lg border-2 border-dashed border-gray-300 dark:border-slate-700 cursor-pointer hover:bg-gray-200 dark:hover:bg-black/30 transition-colors" onClick={() => logoInputRef.current?.click()}>
                                    <i className="fas fa-upload text-2xl text-gray-500"></i>
                                    <span className="text-sm text-gray-500">Carregar Logótipo</span>
                                </button>
                                <button type="button" className="flex-1 h-32 flex flex-col items-center justify-center gap-2 bg-gray-100 dark:bg-black/20 rounded-lg border-2 border-dashed border-gray-300 dark:border-slate-700 cursor-pointer hover:bg-gray-200 dark:hover:bg-black/30 transition-colors" onClick={() => setIsLogoCameraOpen(true)}>
                                    <i className="fas fa-camera text-2xl text-gray-500"></i>
                                    <span className="text-sm text-gray-500">Usar Câmera</span>
                                </button>
                            </div>
                        )}
                        <input type="file" ref={logoInputRef} onChange={handleLogoUpload} accept="image/*" className="hidden" />
                    </div>
                     <div>
                        <h3 className="text-xl font-bold text-purple-600 dark:text-purple-400 mb-4">Fontes</h3>
                        <div className="space-y-4">
                            <div>
                                <label htmlFor="primaryFont" className="block text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Fonte Primária (Títulos)</label>
                                <input type="text" id="primaryFont" value={brandKit.primaryFont} onChange={e => setBrandKit(p => ({...p, primaryFont: e.target.value}))} className="w-full form-input p-2" />
                            </div>
                            <div>
                                <label htmlFor="secondaryFont" className="block text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Fonte Secundária (Corpo)</label>
                                <input type="text" id="secondaryFont" value={brandKit.secondaryFont} onChange={e => setBrandKit(p => ({...p, secondaryFont: e.target.value}))} className="w-full form-input p-2" />
                            </div>
                        </div>
                    </div>
                </div>
                {/* Colors & Brand Images */}
                 <div>
                    <h3 className="text-xl font-bold text-purple-600 dark:text-purple-400 mb-4">Cores da Marca</h3>
                    <div className="flex flex-wrap gap-4 items-center">
                        {brandKit.colors.map(color => (
                            <div key={color} className="relative group">
                                <div style={{ backgroundColor: color }} className="w-16 h-16 rounded-lg border-2 border-gray-300 dark:border-slate-700"></div>
                                <button 
                                    onClick={() => handleRemoveColor(color)}
                                    className="absolute -top-2 -right-2 bg-red-600 text-white rounded-full w-6 h-6 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                                >
                                    &times;
                                </button>
                            </div>
                        ))}
                        <div className="flex items-center gap-2">
                             <input type="color" value={newColor} onChange={e => setNewColor(e.target.value)} className="w-16 h-16 p-0 border-none rounded-lg bg-transparent" style={{height: '4rem', width: '4rem'}} />
                            <button onClick={handleAddColor} className="bg-green-600 hover:bg-green-700 text-white font-bold w-10 h-10 rounded-full text-xl">+</button>
                        </div>
                    </div>
                </div>
            </div>
             {/* Brand Images Section */}
            <div className="mt-8">
                <h3 className="text-xl font-bold text-purple-600 dark:text-purple-400 mb-4">Imagens da Marca</h3>
                 <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">Carregue imagens de produtos, estilo de vida ou outras imagens que representem a sua marca. A IA poderá usá-las como referência de estilo.</p>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                    {(brandKit.brand_images || []).map((imgSrc, index) => (
                        <div key={index} className="relative group aspect-square">
                            <img src={imgSrc} alt={`Brand image ${index + 1}`} className="w-full h-full object-cover rounded-lg border-2 border-gray-300 dark:border-slate-700" />
                             <button 
                                onClick={() => handleRemoveBrandImage(imgSrc)}
                                className="absolute top-1 right-1 bg-red-600 text-white rounded-full w-6 h-6 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                                &times;
                            </button>
                        </div>
                    ))}
                    <button
                        type="button"
                        className="w-full aspect-square bg-gray-100 dark:bg-black/20 rounded-lg flex flex-col items-center justify-center gap-2 border-2 border-dashed border-gray-300 dark:border-slate-700 cursor-pointer hover:bg-gray-200 dark:hover:bg-black/30 transition-colors"
                        onClick={() => brandImagesInputRef.current?.click()}
                    >
                        <i className="fas fa-upload text-2xl text-gray-500"></i>
                        <p className="text-xs text-gray-500">Carregar</p>
                    </button>
                    <button
                        type="button"
                        className="w-full aspect-square bg-gray-100 dark:bg-black/20 rounded-lg flex flex-col items-center justify-center gap-2 border-2 border-dashed border-gray-300 dark:border-slate-700 cursor-pointer hover:bg-gray-200 dark:hover:bg-black/30 transition-colors"
                        onClick={() => setIsBrandImageCameraOpen(true)}
                    >
                        <i className="fas fa-camera text-2xl text-gray-500"></i>
                        <p className="text-xs text-gray-500">Usar Câmera</p>
                    </button>
                </div>
                <input type="file" ref={brandImagesInputRef} onChange={handleBrandImagesUpload} accept="image/*" multiple className="hidden" />
            </div>
            
            <div className="mt-12 text-center">
                <button onClick={handleSave} className="btn-primary">
                    <i className="fas fa-save mr-2"></i>Guardar Kit de Marca
                </button>
            </div>
        </section>
    );
};

export default BrandKitPage;
