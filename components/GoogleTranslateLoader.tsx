import React, { useEffect } from 'react';

const GoogleTranslateLoader: React.FC = () => {
    useEffect(() => {
        // Prevent re-adding the script if it already exists
        if (document.getElementById('google-translate-script')) {
            return;
        }

        // Define the callback function globally so the Google script can find it
        (window as any).googleTranslateElementInit = () => {
            const targetElement = document.getElementById('google_translate_element');
            if (targetElement && (window as any).google) {
                new (window as any).google.translate.TranslateElement({
                    pageLanguage: 'pt',
                    autoDisplay: false,
                    // FIX: Include all available languages in the widget to ensure they can be selected.
                    includedLanguages: 'pt,en,es,fr,de,it,nl,sv,ru,ar,hi,ja,ko,zh-CN',
                }, 'google_translate_element');
            }
        };

        // Create and append the script tag
        const script = document.createElement('script');
        script.id = 'google-translate-script';
        script.type = 'text/javascript';
        script.src = '//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
        script.async = true;
        document.body.appendChild(script);

        // Cleanup on component unmount
        return () => {
            const existingScript = document.getElementById('google-translate-script');
            if (existingScript) {
                document.body.removeChild(existingScript);
            }
            delete (window as any).googleTranslateElementInit;
        };
    }, []);

    return null; // This component does not render anything
};

export default GoogleTranslateLoader;
