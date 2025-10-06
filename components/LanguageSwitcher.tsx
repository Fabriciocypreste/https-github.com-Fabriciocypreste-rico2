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
];

const LanguageSwitcher: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [selectedLanguage, setSelectedLanguage] = useState(languages[0]);
    const switcherRef = useRef<HTMLDivElement>(null);

    // Reads the Google Translate cookie on load to set the correct language
    useEffect(() => {
        const cookieMatch = document.cookie.match(/googtrans=\/pt\/(\w{2,5})/);
        const langCode = cookieMatch ? cookieMatch[1] : 'pt'; // Default to 'pt' if cookie doesn't exist
        const currentLang = languages.find(l => l.code === langCode) || languages[0];
        setSelectedLanguage(currentLang);
    }, []);
    
    // Closes the dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (switcherRef.current && !switcherRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const changeLanguage = (langCode: string) => {
        // 1. Find the hidden Google Translate select element
        const googleTranslateSelect = document.querySelector('#google_translate_element select') as HTMLSelectElement | null;
    
        if (googleTranslateSelect) {
            // 2. Set its value to the desired language code
            googleTranslateSelect.value = langCode;
            // 3. Dispatch a 'change' event to trigger the translation without reloading
            googleTranslateSelect.dispatchEvent(new Event('change', { bubbles: true }));
        }
    
        // Update the cookie for persistence on future page loads
        document.cookie = `googtrans=/pt/${langCode}; path=/`;
        
        // Update the UI to show the new flag
        const newLang = languages.find(l => l.code === langCode);
        if (newLang) {
            setSelectedLanguage(newLang);
        }
        
        // Close the dropdown
        setIsOpen(false);
    };

    return (
        <div className="relative" ref={switcherRef}>
            {/* Requirement 3: Circular button with only the flag, no text. */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-10 h-10 rounded-full flex items-center justify-center bg-white/10 hover:bg-white/20 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-purple-500"
                aria-haspopup="true"
                aria-expanded={isOpen}
                aria-label={`Mudar idioma. Idioma atual: ${selectedLanguage.name}.`}
            >
                <img
                    src={`https://flagcdn.com/w40/${selectedLanguage.countryCode}.png`}
                    alt={`Bandeira de ${selectedLanguage.name}`}
                    className="w-7 h-auto rounded-full object-cover"
                    aria-hidden="true"
                />
            </button>
            
            {/* Dropdown menu */}
            {isOpen && (
                // Requirement 2: Submenu opens directly below, matching other dropdowns.
                <div 
                    className="navbar-dropdown" 
                    role="menu"
                >
                    <ul>
                        {languages.map(lang => (
                            <li key={lang.code}>
                                <button
                                    type="button"
                                    onClick={() => changeLanguage(lang.code)}
                                    // Requirement 4 & 5: Correct styling and closes on click.
                                    className="w-full text-left flex items-center px-4 py-3 text-sm rounded-md text-gray-300 hover:bg-purple-500/20 hover:text-purple-300 transition-colors duration-200 whitespace-nowrap"
                                    role="menuitem"
                                >
                                    <img 
                                        src={`https://flagcdn.com/w20/${lang.countryCode}.png`} 
                                        alt={`Bandeira de ${lang.name}`} 
                                        className="w-5 h-auto mr-3 rounded-sm"
                                    />
                                    <span>{lang.name}</span>
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    );
};

export default LanguageSwitcher;
