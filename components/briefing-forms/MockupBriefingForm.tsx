import React from 'react';
import FormField from '../FormField';

interface MockupBriefingFormProps {
    data: any;
    onChange: (data: any) => void;
    onAIAssist: (fieldName: string, fieldLabel: string) => void;
    aiLoadingFields: Record<string, boolean>;
}

const MockupBriefingForm: React.FC<MockupBriefingFormProps> = ({ data, onChange, onAIAssist, aiLoadingFields }) => {
    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        onChange({ ...data, [name]: value });
    };

    return (
        <div className="bg-slate-800/50 rounded-xl border border-amber-500 shadow-lg p-6 space-y-6">
            <h3 className="font-semibold text-white text-center text-lg">Briefing do Mockup</h3>
            <FormField 
                name="productType" 
                label="Produto" 
                icon="fa-box" 
                iconColor="text-amber-500" 
                value={data.productType || ''} 
                onChange={handleChange} 
                placeholder="Ex: T-shirt branca de algodão, caneca preta"
                onAIAssist={() => onAIAssist('productType', 'Tipo de Produto para um mockup')}
                isAILoading={aiLoadingFields['productType']}
            />
            <FormField 
                name="scene" 
                label="Cena / Ambiente" 
                icon="fa-image" 
                iconColor="text-amber-500" 
                type="textarea" 
                rows={3} 
                value={data.scene || ''} 
                onChange={handleChange} 
                placeholder="Ex: Sendo usada por uma pessoa numa rua de cidade"
                onAIAssist={() => onAIAssist('scene', 'Cena / Ambiente para um mockup')}
                isAILoading={aiLoadingFields['scene']}
            />
            <FormField
                name="logoUrl"
                label="URL do Logotipo/Design a ser aplicado"
                icon="fa-link"
                iconColor="text-amber-500"
                type="url"
                value={data.logoUrl || ''}
                onChange={handleChange}
                placeholder="https://exemplo.com/seu-logo.png"
                helpText="A imagem neste URL será aplicada ao produto."
            />
        </div>
    );
};

export default MockupBriefingForm;