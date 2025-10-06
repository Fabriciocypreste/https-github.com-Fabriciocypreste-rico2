import React from 'react';
import FormField from '../FormField';

interface LogoBriefingFormProps {
    data: any;
    onChange: (data: any) => void;
    onAIAssist: (fieldName: string, fieldLabel: string) => void;
    aiLoadingFields: Record<string, boolean>;
}

const LogoBriefingForm: React.FC<LogoBriefingFormProps> = ({ data, onChange, onAIAssist, aiLoadingFields }) => {
    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        onChange({ ...data, [name]: value });
    };

    return (
        <div className="bg-slate-800/50 rounded-xl border border-blue-500 shadow-lg p-6 space-y-6">
             <h3 className="font-semibold text-white text-center text-lg">Briefing do Logotipo</h3>
            <FormField
                name="companyName"
                label="Nome da Empresa"
                icon="fa-building"
                iconColor="text-blue-500"
                value={data.companyName || ''}
                onChange={handleChange}
                onAIAssist={() => onAIAssist('companyName', 'Nome da Empresa')}
                isAILoading={aiLoadingFields['companyName']}
            />
            <FormField
                name="industry"
                label="Ramo de Atividade"
                icon="fa-briefcase"
                iconColor="text-blue-500"
                value={data.industry || ''}
                onChange={handleChange}
                onAIAssist={() => onAIAssist('industry', 'Ramo de Atividade')}
                isAILoading={aiLoadingFields['industry']}
            />
            <FormField
                name="style"
                label="Estilo"
                icon="fa-palette"
                iconColor="text-blue-500"
                value={data.style || 'Minimalista e moderno'}
                onChange={handleChange}
                onAIAssist={() => onAIAssist('style', 'Estilo para um logotipo')}
                isAILoading={aiLoadingFields['style']}
            />
            <div className="space-y-1">
                <label htmlFor="primaryColor" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]">
                    <i className="fas fa-swatchbook w-6 text-center text-lg mr-2 text-blue-500"></i>
                    Cor Principal
                </label>
                <input
                    type="color"
                    id="primaryColor"
                    name="primaryColor"
                    value={data.primaryColor || '#8b5cf6'}
                    onChange={handleChange}
                    className="w-full h-12 p-1 rounded-lg border border-[var(--form-border)] bg-[var(--form-bg)] cursor-pointer"
                />
            </div>
            <FormField
                name="icon"
                label="Ideia de Ícone"
                icon="fa-lightbulb"
                iconColor="text-blue-500"
                value={data.icon || ''}
                onChange={handleChange}
                onAIAssist={() => onAIAssist('icon', 'Ideia de Ícone para um logotipo')}
                isAILoading={aiLoadingFields['icon']}
            />
        </div>
    );
};

export default LogoBriefingForm;