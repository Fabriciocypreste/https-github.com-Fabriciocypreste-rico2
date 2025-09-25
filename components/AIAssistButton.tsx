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
            className="ai-assist-btn p-2 bg-[#2A2058] rounded-r-md self-start"
            title={title}
            onClick={onClick}
            disabled={isLoading}
        >
            {isLoading ? (
                <i className="fas fa-spinner fa-spin"></i>
            ) : (
                <i className="fas fa-magic-wand-sparkles"></i>
            )}
        </button>
    );
};

export default AIAssistButton;