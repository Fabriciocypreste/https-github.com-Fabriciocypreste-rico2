import React from 'react';

// Using 'any' for variation because the shape differs between pages.
// In a larger project, I would use a generic type.
interface VariationSuggestionsProps {
    variations: any[];
    onSelect: (variation: any) => void;
    fields: { key: string; label: string }[];
    isLoading: boolean;
}

const VariationSuggestions: React.FC<VariationSuggestionsProps> = ({ variations, onSelect, fields, isLoading }) => {
    if (isLoading) {
        return (
            <div className="mt-8 text-center text-gray-500 dark:text-gray-400">
                <p className="loading-dots">A gerar variações</p>
            </div>
        );
    }

    if (variations.length === 0) return null;

    return (
        <div className="mt-8 animate-fadeIn">
            <h4 className="text-lg font-bold text-[var(--text-headings)] mb-4 text-center">✨ Sugestões da IA (Clique para usar)</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {variations.map((variation, index) => (
                    <div 
                        key={index}
                        onClick={() => onSelect(variation)}
                        className="bg-white/5 dark:bg-slate-800/50 p-4 rounded-lg border border-transparent hover:border-purple-500 cursor-pointer transition-all hover:scale-105"
                    >
                        {fields.map(field => (
                            <div key={field.key} className="mb-2 last:mb-0">
                                <p className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase">{field.label}</p>
                                <p className="text-sm text-[var(--text-primary)] line-clamp-2">{variation[field.key]}</p>
                            </div>
                        ))}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default VariationSuggestions;
