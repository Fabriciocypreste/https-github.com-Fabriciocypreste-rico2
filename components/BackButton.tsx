import React from 'react';

const BackButton: React.FC = () => {
    const goBack = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
        window.history.back();
    };

    return (
        <button
            onClick={goBack}
            className="mb-8 flex items-center gap-2 text-sm font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors focus:outline-none"
            aria-label="Voltar"
        >
            <i className="fas fa-arrow-left icon-interactive"></i>
            Voltar
        </button>
    );
};

export default BackButton;