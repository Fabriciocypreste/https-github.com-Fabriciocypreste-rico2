import React, { useState } from 'react';
import { generateContract, generateFormExample, generateTextSuggestion } from '../services/geminiService';
import HowToUse from '../components/HowToUse';
import { Type } from '@google/genai';
import FormField from '../components/FormField';
import FormButtonGroup from '../components/FormButtonGroup';

const ContractGeneratorPage: React.FC = () => {
    const [formData, setFormData] = useState({
        contractType: 'Prestação de Serviços de Marketing Digital',
        partyA: 'Publixy AI, com CNPJ 12.345.678/0001-90',
        partyB: 'Cliente Exemplo LTDA, com CNPJ 98.765.432/0001-10',
        scope: 'Gestão de campanhas de tráfego pago no Meta Ads e Google Ads, incluindo criação de criativos e relatórios mensais.',
        term: '12 meses, com início em 1 de Agosto de 2024.',
        payment: 'R$ 2.500,00 mensais, pagos no dia 5 de cada mês via transferência bancária.',
        notes: 'O contratado deve fornecer acesso às contas de anúncio. Relatórios devem ser enviados até o dia 10.'
    });
    const [isLoading, setIsLoading] = useState(false);
    const [exampleLoading, setExampleLoading] = useState(false);
    const [contractText, setContractText] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [aiLoadingFields, setAiLoadingFields] = useState<Partial<Record<keyof typeof formData, boolean>>>({});

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };
    
    const handleAIAssist = async (fieldName: keyof typeof formData, fieldLabel: string) => {
        setAiLoadingFields(prev => ({ ...prev, [fieldName]: true }));
        try {
            const contextPrompt = `para um contrato do tipo "${formData.contractType}"`;
            const suggestionPrompt = `Gere um exemplo criativo e conciso para o campo de formulário "${fieldLabel}". O contexto é: ${contextPrompt}. A resposta deve ser apenas o texto para o campo, sem aspas.`;
            const suggestion = await generateTextSuggestion(suggestionPrompt);
            setFormData(prev => ({ ...prev, [fieldName]: suggestion.trim().replace(/^"|"$/g, '') }));
        } catch (err) {
            console.error(`AI assist failed for ${String(fieldName)}:`, err);
            setError(`Falha ao gerar sugestão para ${fieldLabel}.`);
        } finally {
            setAiLoadingFields(prev => ({ ...prev, [fieldName]: false }));
        }
    };

    const handleFillExample = async () => {
        setExampleLoading(true);
        const prompt = "Gere dados de exemplo para um contrato de prestação de serviços de um fotógrafo para um casamento.";
        const schema = {
            type: Type.OBJECT,
            properties: {
                contractType: { type: Type.STRING },
                partyA: { type: Type.STRING },
                partyB: { type: Type.STRING },
                scope: { type: Type.STRING },
                term: { type: Type.STRING },
                payment: { type: Type.STRING },
                notes: { type: Type.STRING },
            },
        };
        try {
            const exampleData = await generateFormExample(prompt, schema);
            setFormData(exampleData);
        } catch (err) {
            console.error(err);
            setError("Não foi possível gerar um exemplo.");
        } finally {
            setExampleLoading(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError(null);
        setContractText(null);
        try {
            const result = await generateContract(formData);
            setContractText(result);
        } catch (err: any) {
            setError(err.message || 'Ocorreu um erro ao gerar o contrato.');
        } finally {
            setIsLoading(false);
        }
    };
    
    const handleCopy = () => {
        if (!contractText) return;
        navigator.clipboard.writeText(contractText)
            .then(() => alert('Contrato copiado para a área de transferência!'))
            .catch(err => console.error('Falha ao copiar:', err));
    };

    const tutorialSteps = [
        { icon: 'fa-pencil-alt', title: 'Preencha os Detalhes', description: 'Forneça as informações das partes, o objeto do contrato, prazo e condições de pagamento.' },
        { icon: 'fa-magic-wand-sparkles', title: 'Gere o Rascunho', description: 'Clique em "Gerar Contrato" para que a IA crie um rascunho completo com cláusulas padrão.' },
        { icon: 'fa-gavel', title: 'Revise e Utilize', description: 'Copie o texto gerado e revise-o com um profissional legal antes de utilizar.' }
    ];

    return (
        <section className="space-y-12">
            <div className="text-center">
                <h2 className="text-4xl font-bold text-[var(--text-headings)]">Gerador de Contratos com IA</h2>
                <p className="mt-4 text-[var(--text-secondary)]">Crie rascunhos de contratos de prestação de serviços de forma rápida e fácil.</p>
            </div>

            <HowToUse steps={tutorialSteps} title="Como Gerar um Contrato" />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
                <form onSubmit={handleSubmit} className="bg-white/75 dark:bg-slate-900/50 p-8 rounded-2xl shadow-xl border-t-4 border-gray-600 space-y-6">
                    <FormField
                        name="contractType"
                        label="Tipo de Contrato"
                        icon="fa-file-alt"
                        iconColor="text-gray-600"
                        value={formData.contractType}
                        onChange={handleChange}
                        onAIAssist={() => handleAIAssist('contractType', 'Tipo de Contrato')}
                        isAILoading={aiLoadingFields.contractType}
                    />
                    <FormField
                        name="partyA"
                        label="Contratante (Parte A)"
                        icon="fa-user-tie"
                        iconColor="text-gray-600"
                        value={formData.partyA}
                        placeholder="Nome/Razão Social, CPF/CNPJ"
                        onChange={handleChange}
                        onAIAssist={() => handleAIAssist('partyA', 'Contratante')}
                        isAILoading={aiLoadingFields.partyA}
                    />
                    <FormField
                        name="partyB"
                        label="Contratado (Parte B)"
                        icon="fa-user-tie"
                        iconColor="text-gray-600"
                        value={formData.partyB}
                        placeholder="Nome/Razão Social, CPF/CNPJ"
                        onChange={handleChange}
                        onAIAssist={() => handleAIAssist('partyB', 'Contratado')}
                        isAILoading={aiLoadingFields.partyB}
                    />
                    <FormField
                        name="scope"
                        label="Objeto do Contrato"
                        icon="fa-bullseye"
                        iconColor="text-gray-600"
                        type="textarea"
                        rows={3}
                        value={formData.scope}
                        placeholder="Descreva detalhadamente os serviços a serem prestados."
                        onChange={handleChange}
                        onAIAssist={() => handleAIAssist('scope', 'Objeto do Contrato')}
                        isAILoading={aiLoadingFields.scope}
                    />
                     <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <FormField
                            name="term"
                            label="Prazo"
                            icon="fa-calendar-alt"
                            iconColor="text-gray-600"
                            value={formData.term}
                            onChange={handleChange}
                            onAIAssist={() => handleAIAssist('term', 'Prazo')}
                            isAILoading={aiLoadingFields.term}
                        />
                        <FormField
                            name="payment"
                            label="Valor e Pagamento"
                            icon="fa-dollar-sign"
                            iconColor="text-gray-600"
                            value={formData.payment}
                            onChange={handleChange}
                            onAIAssist={() => handleAIAssist('payment', 'Valor e Pagamento')}
                            isAILoading={aiLoadingFields.payment}
                        />
                    </div>
                    <FormField
                        name="notes"
                        label="Observações / Cláusulas Adicionais"
                        icon="fa-info-circle"
                        iconColor="text-gray-600"
                        type="textarea"
                        rows={2}
                        value={formData.notes}
                        onChange={handleChange}
                        onAIAssist={() => handleAIAssist('notes', 'Observações Adicionais')}
                        isAILoading={aiLoadingFields.notes}
                    />

                    <FormButtonGroup
                        onFillExample={handleFillExample}
                        isExampleLoading={exampleLoading}
                        isSubmitting={isLoading}
                        submitText="Gerar Contrato"
                        submitIcon="fa-magic-wand-sparkles"
                    />
                </form>
                <div className="bg-gray-100 dark:bg-black/20 p-4 rounded-lg flex flex-col min-h-[500px] lg:min-h-0">
                    {isLoading && (
                        <div className="flex flex-col items-center justify-center text-center text-[var(--text-secondary)] flex-grow animate-fadeIn">
                            <div className="spinner mb-4"></div>
                            <p className="text-lg font-semibold text-[var(--text-headings)]">A redigir o seu contrato...</p>
                        </div>
                    )}
                    {error && <div className="flex-grow flex items-center justify-center text-center text-red-500"><p>Ocorreu um erro: {error}</p></div>}
                    {contractText ? (
                        <div className="flex-grow flex flex-col">
                           <div className="relative flex-grow">
                             <textarea 
                                readOnly 
                                value={contractText} 
                                className="w-full h-full p-4 form-textarea bg-white dark:bg-slate-800 text-sm"
                             />
                              <button onClick={handleCopy} className="absolute top-2 right-2 btn-secondary !p-2 !text-xs" title="Copiar Contrato"><i className="fas fa-copy"></i></button>
                           </div>
                           <p className="text-xs text-red-500 mt-2 p-2 bg-red-100 dark:bg-red-900/50 rounded-md"><b>Atenção:</b> Este é um rascunho gerado por IA. Consulte um profissional legal para validar o documento.</p>
                        </div>
                    ) : ( !isLoading && !error &&
                        <div className="flex-grow flex items-center justify-center text-center text-gray-500 dark:text-gray-400">
                           <i className="fas fa-file-signature fa-3x mb-4"></i>
                           <p>O seu rascunho de contrato aparecerá aqui.</p>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};

export default ContractGeneratorPage;