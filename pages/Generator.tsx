import React, { useState } from 'react';
import BriefingForm from '../components/BriefingForm';
import { BriefingData } from '../types';
import { initialBriefingData } from '../constants';
import { generateLandingPageCode, saveLandingPage } from '../services/geminiService';
import AppIcon from '../components/AppIcon';

interface GeneratorProps {
    onGenerated: (html: string) => void;
}

const Generator: React.FC<GeneratorProps> = ({ onGenerated }) => {
    const [briefingData, setBriefingData] = useState<BriefingData>(initialBriefingData);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string>('');

    const handleFormSubmit = async () => {
        setIsLoading(true);
        setError('');
        try {
            const code = await generateLandingPageCode(briefingData);
            
            // Save to Supabase before navigating to the editor
            await saveLandingPage(briefingData.project_info.project_name, code, briefingData);

            onGenerated(code);
        } catch (err: any) {
            setError(err.message || 'Ocorreu um erro desconhecido ao gerar ou salvar a página.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="space-y-12">
            <div>
                <BriefingForm
                    briefingData={briefingData}
                    setBriefingData={setBriefingData}
                    onSubmit={handleFormSubmit}
                    isLoading={isLoading}
                />
            </div>
            {error && (
                 <div className="bg-red-900/50 border border-red-500 text-red-300 p-4 rounded-lg text-center">
                    <h3 className="font-bold">Ocorreu um erro</h3>
                    <p>{error}</p>
                </div>
            )}
        </div>
    );
};

export default Generator;
