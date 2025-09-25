import React from 'react';

interface AIAssistButtonProps {
    onClick: () => void;
    isLoading: boolean;
    title?: string;
}

const AIAssistButton: React.FC<AIAssistButtonProps> = ({ onClick, isLoading, title = "Gerar sugestão com IA" }) => {
    return (
        <button
            type="button"
            className="flex-shrink-0 px-3 bg-purple-100 dark:bg-slate-800 text-purple-700 dark:text-purple-300 border border-l-0 border-[var(--form-border)] rounded-r-lg hover:bg-purple-200 dark:hover:bg-slate-700 focus:z-10 transition-colors disabled:opacity-50"
            title={title}
            onClick={onClick}
            disabled={isLoading}
        >
            {isLoading ? (
                <i className="fas fa-spinner fa-spin text-xs"></i>
            ) : (
                <i className="fas fa-magic-wand-sparkles text-xs"></i>
            )}
        </button>
    );
};

export default AIAssistButton;
