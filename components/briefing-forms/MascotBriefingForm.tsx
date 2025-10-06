import React from 'react';
import FormField from '../FormField';

interface MascotBriefingFormProps {
    data: any;
    onChange: (data: any) => void;
    onAIAssist: (fieldName: string, fieldLabel: string) => void;
    aiLoadingFields: Record<string, boolean>;
}

const MascotBriefingForm: React.FC<MascotBriefingFormProps> = ({ data, onChange, onAIAssist, aiLoadingFields }) => {
    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        onChange({ ...data, [name]: value });
    };

    return (
        <div className="bg-slate-800/50 rounded-xl border border-orange-500 shadow-lg p-6 space-y-6">
            <h3 className="font-semibold text-white text-center text-lg">Briefing do Mascote</h3>
            <FormField
                name="animal"
                label="Animal / Criatura"
                icon="fa-dragon"
                iconColor="text-orange-500"
                value={data.animal || ''}
                onChange={handleChange}
                onAIAssist={() => onAIAssist('animal', 'Sugestões de Animal/Criatura para um mascote')}
                isAILoading={aiLoadingFields['animal']}
            />
            <FormField
                name="style"
                label="Estilo Visual"
                icon="fa-palette"
                iconColor="text-orange-500"
                type="select"
                value={data.style || 'Cartoon 3D'}
                onChange={handleChange}
                options={['Cartoon 3D', 'Vetor Minimalista', 'Desenho Animado Clássico', 'Aquarela', 'Pixel Art', 'Fantasia']}
            />
            <FormField
                name="colors"
                label="Cores Principais"
                icon="fa-swatchbook"
                iconColor="text-orange-500"
                value={data.colors || ''}
                onChange={handleChange}
                onAIAssist={() => onAIAssist('colors', 'Cores Principais para um mascote')}
                isAILoading={aiLoadingFields['colors']}
            />
            <FormField
                name="accessories"
                label="Acessórios / Roupas"
                icon="fa-user-secret"
                iconColor="text-orange-500"
                value={data.accessories || ''}
                onChange={handleChange}
                onAIAssist={() => onAIAssist('accessories', 'Acessórios / Roupas para um mascote')}
                isAILoading={aiLoadingFields['accessories']}
            />
        </div>
    );
};

export default MascotBriefingForm;