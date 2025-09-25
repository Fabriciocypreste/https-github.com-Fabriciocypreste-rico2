import React from 'react';

interface FormButtonGroupProps {
    onFillExample: () => void;
    isExampleLoading: boolean;
    isSubmitting: boolean;
    submitText: string;
    submitIcon: string;
}

const FormButtonGroup: React.FC<FormButtonGroupProps> = ({
    onFillExample,
    isExampleLoading,
    isSubmitting,
    submitText,
    submitIcon
}) => {
    return (
        <div className="flex flex-col sm:flex-row gap-4 !mt-8">
            <button
                type="button"
                onClick={onFillExample}
                className="w-full btn-secondary flex-1"
                disabled={isExampleLoading || isSubmitting}
            >
                {isExampleLoading ? (
                    <span className="loading-dots">A Ajudar</span>
                ) : (
                    <><i className="fas fa-lightbulb mr-2"></i>Preencher Exemplo</>
                )}
            </button>
            <button
                type="submit"
                className="w-full btn-primary flex-1"
                disabled={isSubmitting}
            >
                {isSubmitting ? (
                    <span className="loading-dots">A Gerar</span>
                ) : (
                    <><i className={`fas ${submitIcon} mr-2`}></i>{submitText}</>
                )}
            </button>
        </div>
    );
};

export default FormButtonGroup;
