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
                    <span className="flex items-center justify-center gap-2">
                        <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        <span>A Preencher...</span>
                    </span>
                ) : (
                    <><i className="fas fa-magic-wand-sparkles mr-2"></i>Preencher com IA</>
                )}
            </button>
            <button
                type="submit"
                className="w-full btn-primary flex-1"
                disabled={isSubmitting}
            >
                {isSubmitting ? (
                    <span className="flex items-center justify-center gap-2">
                        <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        <span>A Gerar...</span>
                    </span>
                ) : (
                    <><i className={`fas ${submitIcon} mr-2`}></i>{submitText}</>
                )}
            </button>
        </div>
    );
};

export default FormButtonGroup;