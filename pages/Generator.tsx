import React, { useState } from 'react';
import BriefingForm from '../components/BriefingForm';
import { BriefingData } from '../types';
import { initialBriefingData } from '../constants';
import { generateLandingPageCode } from '../services/geminiService';
import AppIcon from '../components/AppIcon';

interface GeneratorProps {
    onGenerated: (html: string, briefing: BriefingData) => void;
}

const steps = [
    "Informações do Projeto",
    "Identidade Visual",
    "Objetivos e Estrutura",
    "Conteúdo e Funcionalidades",
    "Contato e Redes Sociais",
    "Observações Finais"
];

const Generator: React.FC<GeneratorProps> = ({ onGenerated }) => {
    const [briefingData, setBriefingData] = useState<BriefingData>(initialBriefingData);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string>('');
    const [currentStep, setCurrentStep] = useState(0);

    const nextStep = () => {
        if (currentStep < steps.length - 1) {
            setCurrentStep(currentStep + 1);
        }
    };
    
    const prevStep = () => {
        if (currentStep > 0) {
            setCurrentStep(currentStep - 1);
        }
    };

    const handleFormSubmit = async () => {
        setIsLoading(true);
        setError('');
        try {
            const code = await generateLandingPageCode(briefingData);
            
            onGenerated(code, briefingData);
        } catch (err: any) {
            setError(err.message || 'Ocorreu um erro desconhecido ao gerar a página.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="space-y-12">
            <div className="max-w-7xl mx-auto bg-slate-900/50 p-6 sm:p-8 rounded-2xl shadow-xl border border-white/10">
                {/* Progress Bar */}
                <div className="mb-8">
                    <div className="relative pt-1">
                        <div className="flex mb-2 items-center justify-between">
                            <div>
                                <span className="text-xs font-semibold inline-block py-1 px-2 uppercase rounded-full text-purple-600 bg-purple-200 dark:bg-purple-900 dark:text-purple-300">
                                    Passo {currentStep + 1} de {steps.length}
                                </span>
                            </div>
                            <div className="text-right">
                                <span className="text-xs font-semibold inline-block text-purple-400">
                                    {steps[currentStep]}
                                </span>
                            </div>
                        </div>
                        <div className="overflow-hidden h-2 mb-4 text-xs flex rounded bg-purple-200 dark:bg-slate-700">
                            <div style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }} className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-purple-500 transition-all duration-500"></div>
                        </div>
                    </div>
                </div>

                <BriefingForm
                    briefingData={briefingData}
                    setBriefingData={setBriefingData}
                    step={currentStep}
                />
                
                {/* Navigation Buttons */}
                <div className="flex justify-between mt-8 pt-6 border-t border-slate-700">
                    <button
                        onClick={prevStep}
                        className="btn-secondary"
                        disabled={currentStep === 0 || isLoading}
                    >
                        <i className="fas fa-arrow-left mr-2"></i> Anterior
                    </button>
                    {currentStep < steps.length - 1 ? (
                        <button
                            onClick={nextStep}
                            className="btn-primary"
                            disabled={isLoading}
                        >
                            Próximo <i className="fas fa-arrow-right ml-2"></i>
                        </button>
                    ) : (
                        <button
                            onClick={handleFormSubmit}
                            className="btn-primary"
                            disabled={isLoading}
                        >
                            {isLoading ? (
                                <span className="loading-dots">A Gerar</span>
                            ) : (
                                <>
                                    <i className="fas fa-magic-wand-sparkles mr-2"></i> Gerar Landing Page
                                </>
                            )}
                        </button>
                    )}
                </div>
            </div>
            {error && (
                 <div className="bg-red-900/50 border border-red-500 text-red-300 p-4 rounded-lg text-center max-w-7xl mx-auto">
                    <h3 className="font-bold">Ocorreu um erro</h3>
                    <p>{error}</p>
                </div>
            )}
        </div>
    );
};

export default Generator;
