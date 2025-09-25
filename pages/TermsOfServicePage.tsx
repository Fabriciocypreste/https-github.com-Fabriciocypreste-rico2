import React from 'react';

const TermsOfServicePage: React.FC = () => {
    return (
        <div className="max-w-4xl mx-auto py-12 px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="text-center">
                <h1 className="text-4xl font-extrabold text-[var(--text-headings)]">Termos de Serviço</h1>
                <p className="mt-4 text-lg text-[var(--text-secondary)]">Última atualização: 25 de Julho de 2024</p>
            </div>

            <div className="prose dark:prose-invert prose-lg max-w-none text-[var(--text-primary)] space-y-6">
                <p>Bem-vindo à Publixy AI Studio. Ao aceder ou utilizar nossa plataforma, você concorda em cumprir e estar vinculado a estes Termos de Serviço.</p>

                <h2 className="text-[var(--text-headings)]">1. Uso do Serviço</h2>
                <p>Você concorda em usar nossos serviços apenas para fins lícitos e de acordo com estes Termos. Você é responsável por todo o conteúdo que gera e por garantir que ele não viole nenhuma lei ou direito de terceiros.</p>

                <h2 className="text-[var(--text-headings)]">2. Contas de Usuário</h2>
                <p>Para aceder a certas funcionalidades, você deve criar uma conta. Você é responsável por manter a confidencialidade de sua senha e por todas as atividades que ocorrem em sua conta. Você deve nos notificar imediatamente sobre qualquer uso não autorizado de sua conta.</p>

                <h2 className="text-[var(--text-headings)]">3. Propriedade Intelectual</h2>
                <p>Os serviços e seu conteúdo original, recursos e funcionalidades são e permanecerão propriedade exclusiva da Publixy AI Studio. O conteúdo que você gera utilizando nossos serviços é de sua propriedade, mas você nos concede uma licença mundial, não exclusiva e isenta de royalties para usar, reproduzir e exibir esse conteúdo com o propósito de operar e melhorar a plataforma.</p>

                <h2 className="text-[var(--text-headings)]">4. Rescisão</h2>
                <p>Podemos rescindir ou suspender sua conta imediatamente, sem aviso prévio ou responsabilidade, por qualquer motivo, incluindo, sem limitação, se você violar os Termos.</p>
                
                <h2 className="text-[var(--text-headings)]">5. Isenção de Garantias</h2>
                <p>Nosso serviço é fornecido "COMO ESTÁ" e "CONFORME DISPONÍVEL". Não oferecemos garantias de qualquer tipo, expressas ou implícitas, sobre a operação de nossos serviços ou as informações, conteúdo ou materiais incluídos.</p>
                
                <h2 className="text-[var(--text-headings)]">6. Limitação de Responsabilidade</h2>
                <p>Em nenhuma circunstância a Publixy AI Studio, nem seus diretores ou funcionários, serão responsáveis por quaisquer danos indiretos, incidentais, especiais, consequenciais ou punitivos resultantes do seu acesso ou uso do serviço.</p>

                <h2 className="text-[var(--text-headings)]">7. Alterações nos Termos</h2>
                <p>Reservamo-nos o direito, a nosso exclusivo critério, de modificar ou substituir estes Termos a qualquer momento. Notificaremos sobre quaisquer alterações publicando os novos Termos nesta página.</p>

                <h2 className="text-[var(--text-headings)]">8. Contato</h2>
                <p>Se tiver alguma dúvida sobre estes Termos, entre em contato conosco em: <a href="mailto:contato@publixy.app" className="text-purple-600 dark:text-purple-400">contato@publixy.app</a>.</p>
            </div>
        </div>
    );
};

export default TermsOfServicePage;
