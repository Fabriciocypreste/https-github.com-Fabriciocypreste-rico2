import React, { useState } from 'react';
import { generateContract, generateFormExample } from '../services/geminiService';
import HowToUse from '../components/HowToUse';
import { Type } from '@google/genai';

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

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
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
                    <div className="space-y-2">
                       <label htmlFor="contractType" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]"><i className="fas fa-file-alt w-6 text-center text-lg mr-2 text-gray-600"></i>Tipo de Contrato</label>
                       <input type="text" id="contractType" name="contractType" value={formData.contractType} onChange={handleChange} className="w-full form-input p-3" required />
                    </div>
                     <div className="space-y-2">
                        <label htmlFor="partyA" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]"><i className="fas fa-user-tie w-6 text-center text-lg mr-2 text-gray-600"></i>Contratante (Parte A)</label>
                        <input type="text" id="partyA" name="partyA" value={formData.partyA} onChange={handleChange} className="w-full form-input p-3" placeholder="Nome/Razão Social, CPF/CNPJ" required />
                    </div>
                     <div className="space-y-2">
                        <label htmlFor="partyB" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]"><i className="fas fa-user-tie w-6 text-center text-lg mr-2 text-gray-600"></i>Contratado (Parte B)</label>
                        <input type="text" id="partyB" name="partyB" value={formData.partyB} onChange={handleChange} className="w-full form-input p-3" placeholder="Nome/Razão Social, CPF/CNPJ" required />
                    </div>
                     <div className="space-y-2">
                        <label htmlFor="scope" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]"><i className="fas fa-bullseye w-6 text-center text-lg mr-2 text-gray-600"></i>Objeto do Contrato</label>
                        <textarea id="scope" name="scope" value={formData.scope} onChange={handleChange} rows={3} className="w-full form-textarea p-3" placeholder="Descreva detalhadamente os serviços a serem prestados." required />
                    </div>
                     <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div className="space-y-2">
                           <label htmlFor="term" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]"><i className="fas fa-calendar-alt w-6 text-center text-lg mr-2 text-gray-600"></i>Prazo</label>
                           <input type="text" id="term" name="term" value={formData.term} onChange={handleChange} className="w-full form-input p-3" required />
                        </div>
                         <div className="space-y-2">
                            <label htmlFor="payment" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]"><i className="fas fa-dollar-sign w-6 text-center text-lg mr-2 text-gray-600"></i>Valor e Pagamento</label>
                            <input type="text" id="payment" name="payment" value={formData.payment} onChange={handleChange} className="w-full form-input p-3" required />
                        </div>
                    </div>
                     <div className="space-y-2">
                        <label htmlFor="notes" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]"><i className="fas fa-info-circle w-6 text-center text-lg mr-2 text-gray-600"></i>Observações / Cláusulas Adicionais</label>
                        <textarea id="notes" name="notes" value={formData.notes} onChange={handleChange} rows={2} className="w-full form-textarea p-3" />
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4 !mt-8">
                        <button type="button" onClick={handleFillExample} className="w-full btn-secondary flex-1" disabled={exampleLoading || isLoading}>
                            {exampleLoading ? <span className="loading-dots">A Ajudar</span> : <><i className="fas fa-lightbulb mr-2"></i>Preencher Exemplo</>}
                        </button>
                        <button type="submit" className="w-full btn-primary flex-1" disabled={isLoading}>
                            {isLoading ? <span className="loading-dots">A Gerar</span> : <><i className="fas fa-magic-wand-sparkles mr-2"></i>Gerar Contrato</>}
                        </button>
                    </div>
                </form>
                <div className="bg-gray-100 dark:bg-black/20 p-4 rounded-lg flex flex-col min-h-[500px] lg:min-h-0">
                    {isLoading && <div className="flex-grow flex items-center justify-center text-center text-gray-500 dark:text-gray-400"><div className="loading-dots text-2xl">A redigir o seu contrato...</div></div>}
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