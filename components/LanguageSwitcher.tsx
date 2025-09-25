import React, { useState, useEffect, useRef } from 'react';

const languages = [
    { code: 'pt', name: 'Português', countryCode: 'br' },
    { code: 'en', name: 'English', countryCode: 'us' },
    { code: 'es', name: 'Español', countryCode: 'es' },
    { code: 'fr', name: 'Français', countryCode: 'fr' },
    { code: 'sv', name: 'Svenska', countryCode: 'se' },
    { code: 'de', name: 'Deutsch', countryCode: 'de' },
    { code: 'ar', name: 'العربية', countryCode: 'sa' },
    { code: 'hi', name: 'हिन्दी', countryCode: 'in' },
    { code: 'nl', name: 'Nederlands', countryCode: 'nl' },
    { code: 'ru', name: 'Русский', countryCode: 'ru' },
    { code: 'ja', name: '日本語', countryCode: 'jp' },
];

const LanguageSwitcher: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [selectedLanguage, setSelectedLanguage] = useState(languages[0]);
    const dropdownRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const getCookie = (name: string): string | null => {
            const value = `; ${document.cookie}`;
            const parts = value.split(`; ${name}=`);
            if (parts.length === 2) return parts.pop()?.split(';').shift() || null;
            return null;
        };

        const currentLangCookie = getCookie('googtrans');
        if (currentLangCookie) {
            const langCode = currentLangCookie.split('/')[2];
            const lang = languages.find(l => l.code === langCode);
            if (lang) {
                setSelectedLanguage(lang);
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
        }
        setIsOpen(false);
    
        // Find the <select> element created by Google Translate and trigger a change event.
        // This is more reliable than reloading the page and avoids a full page refresh.
        const googleTranslateElement = document.getElementById('google_translate_element');
        const select = googleTranslateElement?.querySelector('select.goog-te-combo') as HTMLSelectElement | null;
    
        if (select) {
            select.value = langCode;
            select.dispatchEvent(new Event('change', { bubbles: true }));
        } else {
            console.error("Could not find Google Translate select element to change language.");
        }
    };


    return (
        <div ref={dropdownRef} className="relative">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-12 h-10 rounded-full flex items-center justify-center bg-gray-200/70 dark:bg-slate-800 transition-colors"
                aria-label="Change language"
            >
                <img
                    src={`https://flagcdn.com/w40/${selectedLanguage.countryCode}.png`}
                    alt={selectedLanguage.name}
                    className="w-6 h-auto rounded-sm"
                />
            </button>

            {isOpen && (
                <div className="absolute top-full right-0 mt-2 w-48 bg-white/90 dark:bg-[#1C163A]/90 backdrop-blur-md border border-black/10 dark:border-white/10 rounded-lg shadow-xl p-2 z-40">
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