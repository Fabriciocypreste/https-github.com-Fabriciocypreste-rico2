import React, { useState, useEffect, useRef } from 'react';
import { BrandKit } from '../types';
import { supabase } from '../services/supabaseService';

interface BrandKitPageProps {
    // No user prop needed anymore
}

const BRAND_KIT_USER_ID = 'e27b8e8f-eb89-4b95-9b09-35b8a6a3b2ab'; // Using a static ID for demo purposes without auth

const BrandKitPage: React.FC<BrandKitPageProps> = () => {
    const [brandKit, setBrandKit] = useState<BrandKit>({
        logo: null,
        colors: ['#7B42F6', '#c026d3', '#ffffff', '#0D0924'],
        primaryFont: 'Inter',
        secondaryFont: 'Inter',
    });
    const [newColor, setNewColor] = useState('#000000');
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const logoInputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        const loadBrandKit = async () => {
            setIsLoading(true);
            if (supabase) {
                try {
                    const { data, error } = await supabase
                        .from('brand_kits')
                        .select('*')
                        .eq('user_id', BRAND_KIT_USER_ID)
                        .single();

                    if (error && error.code !== 'PGRST116') { // PGRST116 means no rows found, which is fine.
                        console.error("Failed to load brand kit from Supabase:", error);
                        setError(`Não foi possível carregar o Kit de Marca: ${error.message}`);
                    } else if (data) {
                        setBrandKit(data.kit_data);
                    }
                } catch (err) {
                    console.error("Unexpected error in loadBrandKit:", err);
                    setError("Ocorreu um erro inesperado ao carregar o Kit de Marca.");
                } finally {
                    setIsLoading(false);
                }
            } else {
                 setIsLoading(false);
            }
        };
        loadBrandKit();
    }, []);

    const handleSave = async () => {
        // Always save to local storage first for immediate feedback and offline use
        localStorage.setItem('publixy-brand-kit', JSON.stringify(brandKit));

        if (supabase) {
            try {
                const { error } = await supabase
                    .from('brand_kits')
                    .upsert({ user_id: BRAND_KIT_USER_ID, kit_data: brandKit, updated_at: new Date() });

                if (error) {
                    console.error("Failed to save brand kit to Supabase:", error);
                    alert(`Erro ao sincronizar com o banco de dados: ${error.message}. As alterações foram guardadas localmente.`);
                } else {
                    alert('Kit de Marca guardado e sincronizado com sucesso!');
                }
            } catch (err) {
                console.error("Unexpected error in handleSave for brand kit:", err);
                alert(`Ocorreu um erro inesperado ao sincronizar. As alterações foram guardadas localmente.`);
            }
        } else {
            alert('Kit de Marca guardado localmente!');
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
        <section id="brand-kit-page" className="bg-white dark:bg-slate-900/50 border border-gray-200 dark:border-slate-800 p-8 rounded-lg shadow-lg">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Kit de Marca</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Logo Section */}
                <div>
                    <h3 className="text-xl font-bold text-purple-600 dark:text-purple-400 mb-4">Logótipo</h3>
                    <div 
                        className="w-full h-48 bg-gray-100 dark:bg-black/20 rounded-lg flex items-center justify-center border-2 border-dashed border-gray-300 dark:border-slate-700 cursor-pointer hover:bg-gray-200 dark:hover:bg-black/30 hover:border-purple-400 dark:hover:border-purple-500/50 transition-colors"
                        onClick={() => logoInputRef.current?.click()}
                    >
                        {brandKit.logo ? (
                            <img src={brandKit.logo} alt="Brand Logo" className="max-h-full max-w-full p-4 object-contain" />
                        ) : (
                            <div className="text-center text-gray-500 dark:text-gray-500">
                                <i className="fas fa-upload fa-2x"></i>
                                <p className="mt-2 text-sm">Carregar Logótipo</p>
                            </div>
                        )}
                    </div>
                    <input type="file" ref={logoInputRef} onChange={handleLogoUpload} accept="image/*" className="hidden" />
                </div>

                {/* Fonts Section */}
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

            {/* Colors Section */}
            <div className="mt-8">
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
            
            <div className="mt-12 text-center">
                <button onClick={handleSave} className="btn-primary">
                    <i className="fas fa-save mr-2"></i>Guardar Kit de Marca
                </button>
            </div>
        </section>
    );
};

export default BrandKitPage;