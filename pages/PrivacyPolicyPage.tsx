import React from 'react';

const PrivacyPolicyPage: React.FC = () => {
    return (
        <div className="max-w-4xl mx-auto py-12 px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="text-center">
                <h1 className="text-4xl font-extrabold text-[var(--text-headings)]">Política de Privacidade</h1>
                <p className="mt-4 text-lg text-[var(--text-secondary)]">Última atualização: 25 de Julho de 2024</p>
            </div>

            <div className="prose dark:prose-invert prose-lg max-w-none text-[var(--text-primary)] space-y-6">
                <p>Bem-vindo à Publixy AI Studio ("nós", "nosso"). A sua privacidade é importante para nós. Esta Política de Privacidade explica como coletamos, usamos, divulgamos e protegemos as suas informações quando você utiliza nossa plataforma.</p>

                <h2 className="text-[var(--text-headings)]">1. Coleta de Informações</h2>
                <p>Coletamos informações que você nos fornece diretamente, como quando cria uma conta, utiliza nossos serviços ou se comunica conosco. Isso pode incluir:</p>
                <ul>
                    <li><strong>Informações da Conta:</strong> Nome, endereço de e-mail, senha e informações de pagamento.</li>
                    <li><strong>Conteúdo Gerado:</strong> Prompts, imagens, vídeos e outros conteúdos que você cria ou envia para a plataforma.</li>
                    <li><strong>Informações de Uso:</strong> Dados sobre como você interage com nossos serviços, como as ferramentas que utiliza e a frequência de uso.</li>
                </ul>

                <h2 className="text-[var(--text-headings)]">2. Uso das Informações</h2>
                <p>Usamos as informações coletadas para:</p>
                <ul>
                    <li>Fornecer, manter e melhorar nossos serviços.</li>
                    <li>Processar transações e enviar informações relacionadas.</li>
                    <li>Comunicar consigo sobre produtos, serviços, ofertas e eventos.</li>
                    <li>Monitorar e analisar tendências, uso e atividades em conexão com nossos serviços.</li>
                    <li>Personalizar os serviços e fornecer conteúdo e recursos que correspondam aos seus interesses.</li>
                </ul>
                
                <h2 className="text-[var(--text-headings)]">3. Compartilhamento de Dados</h2>
                <p>Não compartilhamos suas informações pessoais com terceiros, exceto nas seguintes circunstâncias:</p>
                <ul>
                    <li>Com o seu consentimento.</li>
                    <li>Com fornecedores de serviços que trabalham em nosso nome.</li>
                    <li>Para cumprir com obrigações legais ou responder a processos judiciais.</li>
                    <li>Para proteger os direitos, propriedade ou segurança da Publixy, de nossos usuários ou do público.</li>
                </ul>

                <h2 className="text-[var(--text-headings)]">4. Segurança</h2>
                <p>Implementamos medidas de segurança razoáveis para proteger suas informações contra acesso não autorizado, alteração, divulgação ou destruição. No entanto, nenhum sistema de segurança é impenetrável e não podemos garantir a segurança absoluta das suas informações.</p>

                <h2 className="text-[var(--text-headings)]">5. Seus Direitos</h2>
                <p>Você tem o direito de aceder, corrigir ou excluir suas informações pessoais. Você também pode se opor ao processamento de seus dados. Para exercer esses direitos, por favor, entre em contato conosco.</p>

                <h2 className="text-[var(--text-headings)]">6. Alterações a Esta Política</h2>
                <p>Podemos atualizar esta Política de Privacidade de tempos em tempos. Notificaremos sobre quaisquer alterações publicando a nova política nesta página. Recomendamos que você reveja esta política periodicamente.</p>
                
                <h2 className="text-[var(--text-headings)]">7. Contato</h2>
                <p>Se tiver alguma dúvida sobre esta Política de Privacidade, entre em contato conosco em: <a href="mailto:contato@publixy.app" className="text-purple-600 dark:text-purple-400">contato@publixy.app</a>.</p>
            </div>
        </div>
    );
};

export default PrivacyPolicyPage;
