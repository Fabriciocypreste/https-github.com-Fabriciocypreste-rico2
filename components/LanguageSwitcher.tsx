import React, { useState, useEffect, useRef } from 'react';

const languages = [
    { code: 'pt-BR', name: 'Português (Brasil)', countryCode: 'br' },
    { code: 'pt-PT', name: 'Português (Portugal)', countryCode: 'pt' },
    { code: 'en', name: 'English', countryCode: 'us' },
    { code: 'es', name: 'Español', countryCode: 'es' },
    { code: 'fr', name: 'Français', countryCode: 'fr' },
    { code: 'de', name: 'Deutsch', countryCode: 'de' },
    { code: 'it', name: 'Italiano', countryCode: 'it' },
    { code: 'nl', name: 'Nederlands', countryCode: 'nl' },
    { code: 'sv', name: 'Svenska', countryCode: 'se' },
    { code: 'ru', name: 'Русский', countryCode: 'ru' },
    { code: 'ar', name: 'العربية', countryCode: 'sa' },
    { code: 'hi', name: 'हिन्दी', countryCode: 'in' },
    { code: 'ja', name: '日本語', countryCode: 'jp' },
    { code: 'ko', name: '한국어', countryCode: 'kr' },
    { code: 'zh-CN', name: '中文 (简体)', countryCode: 'cn' },
];

const LanguageSwitcher: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [selectedLanguage, setSelectedLanguage] = useState(languages[0]);
    const dropdownRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        // 1. Tenta carregar do localStorage
        const savedLangCode = localStorage.getItem('publixy-lang');
        if (savedLangCode) {
            const lang = languages.find(l => l.code === savedLangCode);
            if (lang) {
                setSelectedLanguage(lang);
            }
        } else {
            // 2. Fallback para o cookie se não houver preferência no localStorage
            const getCookie = (name: string): string | null => {
                const value = `; ${document.cookie}`;
                const parts = value.split(`; ${name}=`);
                if (parts.length === 2) return parts.pop()?.split(';').shift() || null;
                return null;
            };

            const currentLangCookie = getCookie('googtrans');
            if (currentLangCookie) {
                const langCode = currentLangCookie.split('/')[2];
                // Se for 'pt', o padrão é o do Brasil
                const lang = languages.find(l => l.code.startsWith(langCode));
                if (lang) {
                    setSelectedLanguage(lang);
                }
            }
        }
        
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    const changeLanguage = (langCode: string) => {
        const lang = languages.find(l => l.code === langCode);
        if (lang) {
            setSelectedLanguage(lang);
            localStorage.setItem('publixy-lang', lang.code);
        }
        setIsOpen(false);
    
        const googleLangCode = langCode.split('-')[0];

        // Encontra o elemento <select> criado pelo Google Translate e dispara um evento de mudança.
        const googleTranslateElement = document.getElementById('google_translate_element');
        const select = googleTranslateElement?.querySelector('select.goog-te-combo') as HTMLSelectElement | null;
    
        if (select) {
            select.value = googleLangCode;
            select.dispatchEvent(new Event('change', { bubbles: true }));
        } else {
            console.error("Não foi possível encontrar o elemento select do Google Translate para alterar o idioma.");
        }
    };


    return (
        <div ref={dropdownRef} className="relative">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-12 h-10 rounded-full flex items-center justify-center bg-white transition-colors"
                aria-label="Mudar idioma"
            >
                <img
                    src={`https://flagcdn.com/w40/${selectedLanguage.countryCode}.png`}
                    alt={selectedLanguage.name}
                    className="w-6 h-auto rounded-sm"
                />
            </button>

            {isOpen && (
                <div className="absolute top-full right-0 mt-2 w-52 bg-white/90 dark:bg-[#1C163A]/90 backdrop-blur-md border border-black/10 dark:border-white/10 rounded-lg shadow-xl p-2 z-40">
                    <ul className="space-y-1">
                        {languages.map(lang => (
                            <li key={lang.code}>
                                <a
                                    href="#"
                                    onClick={(e) => {
                                        e.preventDefault();
                                        changeLanguage(lang.code);
                                    }}
                                    className={`flex items-center w-full px-3 py-2 text-sm rounded-md transition-colors ${
                                        selectedLanguage.code === lang.code
                                            ? 'bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300'
                                            : 'text-[var(--text-secondary)] hover:bg-gray-100 dark:hover:bg-white/5 hover:text-[var(--text-primary)]'
                                    }`}
                                >
                                    <img
                                        src={`https://flagcdn.com/w40/${lang.countryCode}.png`}
                                        alt={lang.name}
                                        className="w-5 h-auto mr-3 rounded-sm"
                                    />
                                    <span>{lang.name}</span>
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    );
};

export default LanguageSwitcher;