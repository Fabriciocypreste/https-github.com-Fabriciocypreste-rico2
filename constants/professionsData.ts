import { Profession } from '../types';

export const professions: Profession[] = [
    {
        name: "Advogado",
        slug: "advogado",
        icon: "fa-gavel",
        description: "Profissionais que aplicam a lei para resolver conflitos e defender os interesses de seus clientes em processos judiciais e extrajudiciais.",
        tools: [
            { name: "Publixy AI", icon: "fas fa-robot", description: "Para pesquisa de jurisprudência, análise de documentos, elaboração de petições e resumos de casos complexos." },
            { name: "Publixy AI", icon: "fas fa-brain", description: "Para criar modelos de análise preditiva de resultados de litígios e automatizar a classificação de documentos legais." },
            { name: "Publixy Analytics", icon: "fas fa-database", description: "Analisar grandes volumes de dados de casos para identificar padrões e tendências legais." }
        ],
        useCases: [
            { title: "Análise de Contratos", description: "Use a Publixy AI para revisar contratos em segundos, identificando cláusulas de risco, ambiguidades e omissões." },
            { title: "Pesquisa Jurídica Acelerada", description: "Encontre precedentes e legislação relevante de forma mais rápida, fazendo perguntas em linguagem natural à Publixy AI." },
            { title: "Due Diligence Automatizada", description: "Em fusões e aquisições, utilize a IA para analisar milhares de documentos e identificar potenciais passivos legais." }
        ]
    },
    {
        name: "Médico",
        slug: "medico",
        icon: "fa-stethoscope",
        description: "Profissionais dedicados ao diagnóstico, tratamento e prevenção de doenças, buscando manter e restaurar a saúde humana.",
        tools: [
            { name: "Publixy AI (Saúde)", icon: "fas fa-heartbeat", description: "Assistente de IA especializado em medicina para auxiliar em diagnósticos diferenciais, resumir históricos de pacientes e responder a perguntas médicas complexas." },
            { name: "Publixy AI", icon: "fas fa-microscope", description: "Analisar imagens médicas (raios-X, ressonâncias) para detecção precoce de anomalias e auxiliar no diagnóstico por imagem." },
            { name: "Publixy AI", icon: "fas fa-robot", description: "Para se manter atualizado com as últimas pesquisas e artigos científicos, traduzir estudos e redigir relatórios." }
        ],
        useCases: [
            { title: "Auxílio ao Diagnóstico", description: "Alimente a Publixy AI com sintomas e exames para receber uma lista de possíveis diagnósticos diferenciais e perguntas de acompanhamento." },
            { title: "Análise de Imagens Médicas", description: "Utilize modelos da Publixy AI para obter uma segunda opinião na análise de exames de imagem, como identificar nódulos ou fraturas." },
            { title: "Comunicação com o Paciente", description: "Use a Publixy AI para simplificar termos médicos complexos em uma linguagem que os pacientes possam entender facilmente." }
        ]
    },
    {
        name: "Engenheiro",
        slug: "engenheiro",
        icon: "fa-drafting-compass",
        description: "Profissionais que aplicam conhecimentos científicos e matemáticos para projetar, construir e manter estruturas, máquinas e sistemas.",
        tools: [
            { name: "Publixy AI", icon: "fas fa-robot", description: "Para brainstorming de soluções de design, otimização de parâmetros de projetos, geração de código para simulações e análise de relatórios técnicos." },
            { name: "Publixy AI", icon: "fas fa-cogs", description: "Para manutenção preditiva de equipamentos, otimização de processos industriais e controle de qualidade por visão computacional." },
            { name: "Publixy Analytics", icon: "fas fa-chart-line", description: "Analisar dados de sensores e telemetria para prever falhas em estruturas ou sistemas." }
        ],
        useCases: [
            { title: "Otimização de Design", description: "Descreva os requisitos de uma peça e peça à Publixy AI para sugerir diferentes designs e materiais para otimizar peso e resistência." },
            { title: "Manutenção Preditiva", description: "Analise dados de vibração de uma máquina com a Publixy AI para prever quando a manutenção será necessária, evitando paradas inesperadas." },
            { title: "Geração de Documentação Técnica", description: "Forneça os dados de um projeto e peça à Publixy AI para gerar o rascunho de um relatório técnico completo." }
        ]
    },
    {
        name: "Administrador",
        slug: "administrador",
        icon: "fa-chart-line",
        description: "Responsáveis pelo planejamento, organização, direção e controle de recursos para atingir os objetivos de uma organização.",
        tools: [
            { name: "Publixy AI", icon: "fas fa-robot", description: "Para criar relatórios, analisar dados de desempenho, redigir e-mails, planejar agendas e fazer brainstorming de estratégias." },
            { name: "Publixy Analytics", icon: "fas fa-chart-pie", description: "Para criar dashboards interativos e visualizar KPIs (Key Performance Indicators) de forma clara." },
            { name: "Publixy AI", icon: "fas fa-brain", description: "Para prever tendências de vendas, otimizar a alocação de recursos e analisar o sentimento do cliente." }
        ],
        useCases: [
            { title: "Análise de Desempenho", description: "Conecte seus dados de vendas ao Publixy Analytics para criar um dashboard que mostre o desempenho por região, produto e vendedor em tempo real." },
            { title: "Otimização de Processos", description: "Descreva um processo interno para a Publixy AI e peça sugestões sobre como torná-lo mais eficiente e automatizado." },
            { title: "Comunicação Estratégica", description: "Use a Publixy AI para redigir comunicados internos, apresentações para a diretoria e planos de negócios." }
        ]
    },
    {
        name: "Varejista",
        slug: "varejista",
        icon: "fa-store",
        description: "Comerciantes que vendem produtos diretamente aos consumidores finais, gerenciando estoque, vendas e atendimento ao cliente.",
        tools: [
            { name: "Publixy Creative Studio", icon: "fas fa-store", description: "Para gerar imagens de produtos de alta qualidade para e-commerce, remover fundos e criar cenas de estilo de vida." },
            { name: "Publixy AI", icon: "fas fa-robot", description: "Para criar descrições de produtos, posts para redes sociais, campanhas de e-mail marketing e responder a avaliações de clientes." },
            { name: "Publixy AI", icon: "fas fa-brain", description: "Para criar sistemas de recomendação de produtos personalizados e prever a demanda de estoque." }
        ],
        useCases: [
            { title: "Criação de Imagens para E-commerce", description: "Tire uma foto do seu produto e use o Publixy Creative Studio para criar fundos profissionais e imagens para campanhas sazonais." },
            { title: "Descrições de Produto Otimizadas para SEO", description: "Forneça as especificações de um produto à Publixy AI e peça para ele criar uma descrição persuasiva e otimizada para buscas." },
            { title: "Previsão de Estoque", description: "Use a Publixy AI para analisar dados históricos de vendas e prever quais produtos terão maior demanda no próximo trimestre." }
        ]
    },
    {
        name: "Professor",
        slug: "professor",
        icon: "fa-chalkboard-teacher",
        description: "Educadores que facilitam a aprendizagem, desenvolvendo planos de aula, ensinando, avaliando e orientando os alunos.",
        tools: [
            { name: "Publixy AI", icon: "fas fa-robot", description: "Para criar planos de aula, gerar exemplos, questionários, adaptar materiais para diferentes níveis de aprendizagem e pesquisar tópicos." },
            { name: "Publixy Video AI", icon: "fab fa-youtube", description: "Para legendar vídeos educacionais automaticamente, traduzir conteúdo e encontrar recursos visuais relevantes." },
            { name: "Publixy Presentations", icon: "fas fa-file-powerpoint", description: "Para criar apresentações visualmente atraentes a partir de um simples prompt de texto." }
        ],
        useCases: [
            { title: "Planejamento de Aulas Personalizado", description: "Peça à Publixy AI: 'Crie um plano de aula de 50 minutos sobre a Revolução Francesa para alunos do 9º ano, incluindo uma atividade interativa'." },
            { title: "Criação Rápida de Materiais", description: "Precisa de um quiz sobre um tópico? Peça à Publixy AI para gerar 10 perguntas de múltipla escolha com respostas." },
            { title: "Acessibilidade", description: "Use as ferramentas da Publixy Video AI para legendar automaticamente seus vídeos de aula, tornando-os acessíveis a mais alunos." }
        ]
    },
    {
        name: "Contador",
        slug: "contador",
        icon: "fa-calculator",
        description: "Profissionais que registram, analisam e interpretam informações financeiras para empresas e indivíduos.",
        tools: [
            { name: "Publixy AI", icon: "fas fa-robot", description: "Para analisar balanços, interpretar novas legislações fiscais, redigir relatórios e responder a perguntas sobre contabilidade." },
            { name: "Publixy Analytics", icon: "fas fa-database", description: "Para análise de grandes conjuntos de dados financeiros, detecção de anomalias e fraudes." },
            { name: "Publixy Analytics", icon: "fas fa-chart-pie", description: "Para criar dashboards financeiros interativos para clientes, mostrando a saúde financeira da empresa." }
        ],
        useCases: [
            { title: "Análise de Relatórios Financeiros", description: "Faça upload de um balanço em PDF e peça à Publixy AI para resumir os pontos principais e identificar áreas de preocupação." },
            { title: "Detecção de Fraudes", description: "Use o Publixy Analytics para analisar transações e identificar padrões incomuns que possam indicar atividade fraudulenta." },
            { title: "Consultoria Proativa", description: "Transforme dados brutos em insights visuais com o Publixy Analytics para ajudar seus clientes a tomar melhores decisões financeiras." }
        ]
    },
    {
        name: "Arquiteto",
        slug: "arquiteto",
        icon: "fa-building",
        description: "Profissionais que projetam edifícios e espaços, combinando arte, ciência e funcionalidade para criar ambientes.",
        tools: [
            { name: "Publixy AI", icon: "fas fa-robot", description: "Para brainstorming de conceitos de design, pesquisa de materiais sustentáveis, descrição de memoriais descritivos e geração de ideias para fachadas." },
            { name: "Publixy Image AI", icon: "fas fa-image", description: "Para gerar renderizações conceituais e visualizações de projetos a partir de descrições textuais." },
            { name: "Publixy AI", icon: "fas fa-cogs", description: "Para otimizar o layout de um espaço com base em dados de fluxo de pessoas ou eficiência energética." }
        ],
        useCases: [
            { title: "Visualização Conceitual Rápida", description: "Use a Publixy Image AI com o prompt: 'Uma casa moderna de dois andares com fachada de vidro e madeira, integrada a uma floresta'." },
            { title: "Análise de Viabilidade", description: "Peça à Publixy AI para pesquisar e resumir os códigos de construção e zoneamento para um determinado terreno." },
            { title: "Design Sustentável", description: "Consulte a Publixy AI sobre os materiais de construção mais sustentáveis e energeticamente eficientes para um projeto em um clima específico." }
        ]
    },
    {
        name: "Designer Gráfico",
        slug: "designer-grafico",
        icon: "fa-palette",
        description: "Criadores visuais que comunicam ideias através de imagens, tipografia e layout para mídias impressas e digitais.",
        tools: [
            { name: "Publixy Image AI", icon: "fas fa-image", description: "Para gerar imagens, texturas, ícones e elementos visuais para compor seus designs." },
            { name: "Publixy AI", icon: "fas fa-robot", description: "Para brainstorming de conceitos, criação de paletas de cores, sugestão de combinações de fontes e redação de textos para layouts." },
            { name: "Publixy Creative Studio", icon: "fas fa-store", description: "Para criar mockups de produtos com seus designs aplicados, como em camisetas, canecas ou embalagens." }
        ],
        useCases: [
            { title: "Brainstorming Visual", description: "Peça à Publixy AI: 'Crie 5 conceitos de identidade visual para uma marca de café artesanal com um tema rústico'." },
            { title: "Geração de Ativos", description: "Use a Publixy Image AI para gerar um 'padrão sem costura de folhas tropicais em aquarela' para usar como fundo." },
            { title: "Apresentação de Projetos", description: "Aplique seu design de logotipo em um mockup de cartão de visita usando as ferramentas de IA, sem precisar de um software complexo." }
        ]
    },
    {
        name: "Programador",
        slug: "programador",
        icon: "fa-code",
        description: "Desenvolvedores que escrevem, testam e mantêm o código que compõe softwares, aplicativos e websites.",
        tools: [
            { name: "Publixy AI", icon: "fas fa-robot", description: "Para gerar código, depurar (debug), explicar trechos de código, traduzir código entre linguagens e escrever documentação." },
            { name: "Publixy AI", icon: "fas fa-cogs", description: "Para integrar modelos de IA em seus aplicativos, como reconhecimento de imagem ou processamento de linguagem natural." },
            { name: "Firebase", icon: "fas fa-fire", description: "Para construir e escalar aplicativos rapidamente com back-end gerenciado, incluindo autenticação e banco de dados com IA." }
        ],
        useCases: [
            { title: "Geração de Código", description: "Peça à Publixy AI: 'Escreva uma função em Python que use a API do Twitter para buscar os últimos 10 tweets de um usuário'." },
            { title: "Refatoração e Explicação", description: "Cole um trecho de código complexo e peça à Publixy AI para explicá-lo linha por linha ou para refatorá-lo para ser mais eficiente." },
            { title: "Prototipagem Rápida", description: "Use o Firebase para configurar rapidamente a autenticação de usuários e um banco de dados em tempo real para seu novo aplicativo." }
        ]
    },
    {
        name: "Jornalista",
        slug: "jornalista",
        icon: "fa-newspaper",
        description: "Profissionais que pesquisam, escrevem e relatam notícias e eventos para informar o público através de vários meios de comunicação.",
        tools: [
            { name: "Publixy AI", icon: "fas fa-robot", description: "Para resumir longos relatórios, transcrever entrevistas, verificar fatos, sugerir manchetes e encontrar diferentes ângulos para uma história." },
            { name: "Publixy Analytics", icon: "fas fa-database", description: "Para jornalismo de dados, analisando grandes conjuntos de dados públicos para encontrar histórias e tendências." },
            { name: "Publixy Video AI", icon: "fab fa-youtube", description: "Para analisar e legendar vídeos de fontes, tornando a apuração mais rápida e acessível." }
        ],
        useCases: [
            { title: "Apuração Eficiente", description: "Faça upload de um documento de 200 páginas e peça à Publixy AI para extrair todas as menções a uma pessoa ou empresa específica." },
            { title: "Sugestão de Pautas", description: "Use a Publixy AI para monitorar tendências em redes sociais e notícias para sugerir pautas relevantes para sua audiência." },
            { title: "Jornalismo de Dados", description: "Analise dados de despesas públicas com o Publixy Analytics para encontrar padrões de gastos e potenciais notícias." }
        ]
    },
    {
        name: "Marketing Digital",
        slug: "marketing-digital",
        icon: "fa-bullhorn",
        description: "Estrategistas que usam canais digitais para promover marcas, produtos e serviços, visando atrair e engajar clientes.",
        tools: [
            { name: "Publixy AI", icon: "fas fa-robot", description: "Para tudo: criar copys para anúncios, posts para redes sociais, roteiros de vídeo, e-mails, estratégias de SEO e planos de conteúdo." },
            { name: "Publixy Image AI", icon: "fas fa-image", description: "Para gerar imagens para anúncios, posts de blog e redes sociais." },
            { name: "Publixy Analytics", icon: "fas fa-chart-pie", description: "Para criar dashboards de performance de campanha e analisar o comportamento do consumidor." }
        ],
        useCases: [
            { title: "Criação de Campanhas Completas", description: "Use a Publixy AI para criar o conceito, os textos dos anúncios e as imagens com a Publixy Image AI para uma nova campanha de marketing." },
            { title: "Otimização de SEO", description: "Peça à Publixy AI para analisar seu website e sugerir palavras-chave, títulos e meta descrições para melhorar seu ranking no Google." },
            { title: "Análise de Sentimento", description: "Monitore menções à sua marca nas redes sociais e use a IA para classificar o sentimento (positivo, negativo, neutro) e responder de forma proativa." }
        ]
    },
    {
        name: "Recursos Humanos",
        slug: "recursos-humanos",
        icon: "fa-users",
        description: "Profissionais que gerenciam o capital humano de uma organização, incluindo recrutamento, treinamento e relações com funcionários.",
        tools: [
            { name: "Publixy AI", icon: "fas fa-robot", description: "Para triagem de currículos, elaboração de descrições de vagas, criação de perguntas para entrevistas e redação de políticas internas." },
            { name: "Publixy AI", icon: "fas fa-brain", description: "Para analisar o engajamento dos funcionários e prever o risco de turnover (rotatividade)." },
            { name: "Publixy Forms", icon: "fas fa-file-alt", description: "Para criar pesquisas de clima organizacional e analisar os resultados com a ajuda da IA." }
        ],
        useCases: [
            { title: "Triagem de Candidatos", description: "Faça o upload de currículos e peça à Publixy AI para criar uma tabela comparando as qualificações dos candidatos para uma vaga específica." },
            { title: "Criação de Descrições de Vagas", description: "Descreva a função e as responsabilidades e peça à Publixy AI para criar uma descrição de vaga atraente e inclusiva." },
            { title: "Análise de Feedback", description: "Exporte os resultados de uma pesquisa de satisfação e peça à Publixy AI para identificar os principais temas e sentimentos expressos pelos funcionários." }
        ]
    },
    {
        name: "Cientista de Dados",
        slug: "cientista-de-dados",
        icon: "fa-database",
        description: "Especialistas que extraem insights de dados complexos através de análise estatística, machine learning e visualização.",
        tools: [
            { name: "Publixy Analytics", icon: "fas fa-database", description: "Para treinar, avaliar e executar modelos de machine learning diretamente no BigQuery usando SQL." },
            { name: "Publixy AI", icon: "fas fa-cogs", description: "Plataforma unificada para construir, implantar e escalar modelos de ML, com ferramentas como AutoML e Notebooks." },
            { name: "Publixy AI", icon: "fas fa-robot", description: "Para gerar código Python/R para análise de dados, explicar algoritmos complexos e ajudar na interpretação de resultados." }
        ],
        useCases: [
            { title: "Modelagem Preditiva com SQL", description: "Use o Publixy Analytics para criar um modelo que prevê a probabilidade de um cliente cancelar um serviço (churn) sem sair do ambiente do banco de dados." },
            { title: "Análise Exploratória de Dados", description: "Carregue um dataset e peça à Publixy AI para gerar o código Python para criar visualizações e estatísticas descritivas." },
            { title: "Implantação de Modelos", description: "Treine um modelo de classificação de imagens com AutoML na Publixy AI e implante-o como um endpoint de API com poucos cliques." }
        ]
    },
    {
        name: "Fotógrafo",
        slug: "fotografo",
        icon: "fa-camera-retro",
        description: "Artistas que capturam imagens com câmeras, utilizando técnica e criatividade para registrar momentos, pessoas e lugares.",
        tools: [
            { name: "Publixy Image AI", icon: "fas fa-image", description: "Para edição avançada de fotos, como remoção de objetos, retoques e alteração de fundo." },
            { name: "Publixy AI", icon: "fas fa-robot", description: "Para gerar ideias de ensaios fotográficos, criar descrições para portfólio e sugerir configurações de iluminação." },
            { name: "Publixy Photos", icon: "fas fa-images", description: "Para organizar, pesquisar e compartilhar seu portfólio com recursos de busca por IA." }
        ],
        useCases: [
            { title: "Remoção de Distrações", description: "Use a IA para remover turistas ou objetos indesejados de uma foto de paisagem, criando uma composição limpa." },
            { title: "Inspiração para Ensaios", description: "Peça à Publixy AI: 'Crie 5 conceitos para um ensaio de retrato com o tema 'urbano noturno'." },
            { title: "Restauração de Fotos", description: "Faça upload de uma foto antiga e danificada e use as ferramentas de IA para restaurar cores e reparar imperfeições." }
        ]
    },
    {
        name: "Chef de Cozinha",
        slug: "chef-de-cozinha",
        icon: "fa-utensils",
        description: "Profissionais que criam, preparam e supervisionam a produção de pratos em cozinhas profissionais.",
        tools: [
            { name: "Publixy AI", icon: "fas fa-robot", description: "Para criar novas receitas, planejar menus, sugerir harmonizações de vinhos e adaptar pratos para restrições alimentares." },
            { name: "Publixy Image AI", icon: "fas fa-image", description: "Para gerar imagens de pratos para cardápios e redes sociais, visualizando o empratamento final." },
            { name: "Publixy Lens", icon: "fas fa-camera", description: "Para identificar ingredientes desconhecidos ou encontrar informações sobre produtos apontando a câmera." }
        ],
        useCases: [
            { title: "Criação de Receitas", description: "Peça à Publixy AI: 'Crie uma receita de prato principal vegano usando berinjela, tomate e manjericão com um toque mediterrâneo'." },
            { title: "Engenharia de Cardápio", description: "Analise dados de vendas e peça à Publixy AI para sugerir quais pratos devem ser destacados ou removidos do cardápio." },
            { title: "Food Styling Visual", description: "Use a Publixy Image AI para visualizar como um prato ficaria com diferentes empratamentos antes de prepará-lo." }
        ]
    },
    {
        name: "Músico",
        slug: "musico",
        icon: "fa-music",
        description: "Artistas que compõem, executam e gravam música, expressando-se através de instrumentos ou da voz.",
        tools: [
            { name: "Publixy Music AI", icon: "fas fa-music", description: "Para gerar loops, samples e trechos de música a partir de descrições de texto." },
            { name: "Publixy AI", icon: "fas fa-robot", description: "Para escrever letras de música, sugerir progressões de acordes e criar ideias para arranjos." },
            { name: "Publixy Video AI", icon: "fab fa-youtube", description: "Para analisar tendências musicais, encontrar inspiração e criar videoclipes com a ajuda de IA." }
        ],
        useCases: [
            { title: "Superando o Bloqueio Criativo", description: "Use a Publixy Music AI com o prompt 'um loop de bateria de hip-hop lo-fi com som de vinil' para iniciar uma nova faixa." },
            { title: "Composição de Letras", description: "Peça à Publixy AI: 'Escreva o refrão de uma canção pop sobre superar desafios'." },
            { title: "Brainstorming de Arranjos", description: "Descreva sua melodia para a Publixy AI e peça sugestões de instrumentação para diferentes seções da música." }
        ]
    },
    {
        name: "Escritor",
        slug: "escritor",
        icon: "fa-pen-nib",
        description: "Criadores de conteúdo escrito, como livros, artigos e roteiros, que usam a linguagem para contar histórias e informar.",
        tools: [
            { name: "Publixy AI", icon: "fas fa-robot", description: "Para superar o bloqueio de escritor, desenvolver personagens, criar outlines de histórias, revisar gramática e estilo, e reescrever trechos." },
            { name: "Publixy Docs", icon: "fas fa-file-word", description: "Para obter sugestões de escrita, resumos automáticos e brainstorming diretamente no seu editor de texto." },
            { name: "Publixy Analytics", icon: "fas fa-database", description: "Para pesquisar grandes volumes de texto, como obras literárias de domínio público, para análise de estilo ou tema." }
        ],
        useCases: [
            { title: "Desenvolvimento de Enredo", description: "Peça à Publixy AI: 'Minha história é sobre um detetive em uma cidade futurista. Sugira três reviravoltas inesperadas para o enredo'." },
            { title: "Criação de Diálogos", description: "Descreva dois personagens e uma situação e peça à Publixy AI para escrever um diálogo natural e crível entre eles." },
            { title: "Revisão e Aprimoramento", description: "Cole um parágrafo e peça à Publixy AI para reescrevê-lo com um tom mais formal ou para torná-lo mais conciso." }
        ]
    },
    {
        name: "Psicólogo",
        slug: "psicologo",
        icon: "fa-brain",
        description: "Profissionais que estudam a mente e o comportamento humano, auxiliando indivíduos a lidar com questões emocionais e mentais.",
        tools: [
            { name: "Publixy AI", icon: "fas fa-robot", description: "Para resumir artigos de pesquisa, preparar materiais psicoeducativos para pacientes e auxiliar na redação de anotações de sessão (com dados anonimizados)." },
            { name: "Publixy AI", icon: "fas fa-brain", description: "Para analisar dados de estudos clínicos e identificar padrões de resposta a diferentes tipos de terapia." },
            { name: "Publixy Forms", icon: "fas fa-file-alt", description: "Para criar e aplicar escalas e questionários, e depois usar a IA para uma análise preliminar dos dados." }
        ],
        useCases: [
            { title: "Educação do Paciente", description: "Peça à Publixy AI para explicar o conceito de 'terapia cognitivo-comportamental' em uma linguagem simples para um panfleto." },
            { title: "Atualização Profissional", description: "Use a Publixy AI para resumir as últimas pesquisas sobre o tratamento de ansiedade publicadas nos principais jornais científicos." },
            { title: "Análise de Dados de Grupo", description: "Analise as respostas de um questionário de bem-estar aplicado a um grupo para identificar temas comuns e necessidades." }
        ]
    },
    {
        name: "Atleta",
        slug: "atleta",
        icon: "fa-running",
        description: "Indivíduos que competem em esportes, dedicando-se ao treinamento físico e mental para alcançar o máximo desempenho.",
        tools: [
            { name: "Publixy AI", icon: "fas fa-robot", description: "Para criar planos de treinamento personalizados, desenvolver estratégias de jogo, analisar a performance de adversários e obter dicas de nutrição." },
            { name: "Publixy AI", icon: "fas fa-video", description: "Para análise de vídeo, como corrigir a forma em um levantamento de peso ou analisar a biomeânica da corrida." },
            { name: "Publixy Sheets", icon: "fas fa-file-excel", description: "Para registrar e analisar dados de treinamento, como volume, intensidade e recuperação, para encontrar tendências." }
        ],
        useCases: [
            { title: "Planejamento de Treino", description: "Peça à Publixy AI: 'Crie um plano de treino de 4 semanas para um corredor de 10km, focando em melhorar o tempo'." },
            { title: "Análise Tática", description: "Descreva o estilo de jogo de um time adversário e peça à Publixy AI para sugerir estratégias para explorar suas fraquezas." },
            { title: "Otimização da Nutrição", description: "Liste os alimentos que você comeu e peça à Publixy AI para analisar a ingestão de macronutrientes e sugerir melhorias para performance." }
        ]
    },
    {
        name: "Cineasta",
        slug: "cineasta",
        icon: "fa-film",
        description: "Diretores e produtores que criam filmes e conteúdo em vídeo, desde a concepção da ideia até a pós-produção e distribuição.",
        tools: [
            { name: "Publixy AI", icon: "fas fa-robot", description: "Para desenvolver roteiros, criar storyboards, gerar listas de planos (shot lists) e fazer brainstorming de ideias visuais." },
            { name: "Publixy Image AI", icon: "fas fa-image", description: "Para criar concept art, mood boards e visualizações de cenas antes da filmagem." },
            { name: "Publixy Video AI", icon: "fas fa-film", description: "Para gerar trechos de vídeo em alta qualidade a partir de prompts de texto para pré-visualização ou como B-roll." }
        ],
        useCases: [
            { title: "Desenvolvimento de Roteiro", description: "Use a Publixy AI para expandir uma ideia de uma linha em uma sinopse de um parágrafo ou para escrever uma cena de diálogo." },
            { title: "Pré-Produção Visual", description: "Gere um storyboard visual com a Publixy Image AI, pedindo 'um plano de close-up de um detetive sob a chuva, estilo noir'." },
            { title: "Edição e Pós-Produção", description: "Use a IA para transcrição automática de diálogos, color grading inicial e sugestões de trilha sonora." }
        ]
    },
    {
        name: "Biólogo",
        slug: "biologo",
        icon: "fa-dna",
        description: "Cientistas que estudam os organismos vivos e seus processos, desde o nível molecular até os ecossistemas.",
        tools: [
            { name: "Publixy AI", icon: "fas fa-robot", description: "Para analisar sequências de DNA, redigir artigos científicos, resumir pesquisas e gerar hipóteses." },
            { name: "Publixy Bio AI", icon: "fas fa-dna", description: "Para prever a estrutura 3D de proteínas a partir de sua sequência de aminoácidos." },
            { name: "Publixy AI", icon: "fas fa-microscope", description: "Para classificar imagens de microscopia, identificar espécies em fotos de campo e analisar dados de genômica." }
        ],
        useCases: [
            { title: "Análise Genômica", description: "Insira uma sequência de DNA e peça à Publixy AI para identificar genes e prever suas funções." },
            { title: "Modelagem de Proteínas", description: "Use a Publixy Bio AI para visualizar a estrutura de uma proteína e entender melhor seu mecanismo de ação." },
            { title: "Escrita Científica", description: "Forneça seus dados e métodos e peça à Publixy AI para escrever o rascunho da seção de resultados de seu artigo." }
        ]
    },
    {
        name: "Economista",
        slug: "economista",
        icon: "fa-chart-bar",
        description: "Especialistas que estudam a produção, distribuição e consumo de bens e serviços, analisando tendências e prevendo cenários.",
        tools: [
            { name: "Publixy AI", icon: "fas fa-robot", description: "Para analisar relatórios econômicos, prever tendências de mercado, modelar cenários e explicar conceitos complexos." },
            { name: "Publixy Analytics", icon: "fas fa-database", description: "Para criar modelos de séries temporais para prever indicadores como inflação ou PIB." },
            { name: "Publixy Analytics", icon: "fas fa-chart-pie", description: "Para criar dashboards que visualizam dados econômicos e permitem a análise interativa." }
        ],
        useCases: [
            { title: "Previsão Macroeconômica", description: "Use o Publixy Analytics com dados históricos para criar um modelo que prevê a taxa de desemprego para o próximo trimestre." },
            { title: "Análise de Políticas", description: "Peça à Publixy AI para analisar e resumir os impactos econômicos de uma nova política de taxa de juros." },
            { title: "Comunicação de Insights", description: "Crie um dashboard no Publixy Analytics para apresentar de forma clara a evolução da dívida pública para um cliente ou stakeholder." }
        ]
    },
    {
        name: "Tradutor",
        slug: "tradutor",
        icon: "fa-language",
        description: "Profissionais que convertem texto ou fala de um idioma para outro, mantendo o significado, tom e contexto originais.",
        tools: [
            { name: "Publixy AI", icon: "fas fa-robot", description: "Como principal ferramenta para tradução, revisão, adaptação cultural (localização) e criação de glossários." },
            { name: "Publixy Translate API", icon: "fas fa-language", description: "Para integrar tradução automática em fluxos de trabalho e ferramentas personalizadas." },
            { name: "Publixy Docs", icon: "fas fa-file-word", description: "Para colaboração em tempo real em projetos de tradução e uso de add-ons de IA." }
        ],
        useCases: [
            { title: "Tradução com Contexto", description: "Forneça um parágrafo e peça à Publixy AI para traduzi-lo, especificando o público-alvo e o tom desejado (formal, informal, técnico)." },
            { title: "Localização", description: "Peça à Publixy AI para adaptar uma campanha de marketing do inglês americano para o português do Brasil, ajustando expressões idiomáticas e referências culturais." },
            { title: "Revisão Pós-Edição", description: "Use a Publixy AI como uma segunda opinião para revisar uma tradução, pedindo para ele identificar possíveis erros ou sugerir melhorias de fluidez." }
        ]
    },
    {
        name: "Corretor de Imóveis",
        slug: "corretor-de-imoveis",
        icon: "fa-home",
        description: "Intermediários na compra, venda e aluguel de propriedades, auxiliando clientes em todo o processo de negociação.",
        tools: [
            { name: "Publixy AI", icon: "fas fa-robot", description: "Para criar descrições de imóveis atraentes, redigir e-mails para clientes, criar posts para redes sociais e roteiros para vídeos de tours." },
            { name: "Publixy Image AI", icon: "fas fa-image", description: "Para fazer 'home staging' virtual, melhorando fotos de imóveis vazios ou desatualizados." },
            { name: "Publixy AI", icon: "fas fa-brain", description: "Para analisar dados do mercado e prever o preço de um imóvel ou identificar bairros com potencial de valorização." }
        ],
        useCases: [
            { title: "Descrições de Anúncios", description: "Liste as características de um imóvel e peça à Publixy AI para escrever uma descrição cativante para um portal imobiliário." },
            { title: "Home Staging Virtual", description: "Faça upload da foto de uma sala vazia e use a IA para adicionar móveis e decoração em um estilo moderno." },
            { title: "Qualificação de Leads", description: "Use a Publixy AI para criar um chatbot para seu site que qualifica visitantes, fazendo perguntas sobre orçamento e preferências." }
        ]
    },
    {
        name: "Político",
        slug: "politico",
        icon: "fa-landmark",
        description: "Indivíduos envolvidos na governança e na política, representando cidadãos e tomando decisões que afetam a sociedade.",
        tools: [
            { name: "Publixy AI", icon: "fas fa-robot", description: "Para redigir discursos, analisar sentimentos em redes sociais, resumir projetos de lei e preparar briefings sobre tópicos complexos." },
            { name: "Publixy Analytics", icon: "fas fa-database", description: "Para analisar dados demográficos e de pesquisas de opinião para entender melhor o eleitorado." },
            { name: "Publixy Analytics", icon: "fas fa-chart-pie", description: "Para criar dashboards de acompanhamento de campanha e visualizar o engajamento do público." }
        ],
        useCases: [
            { title: "Análise de Sentimento Público", description: "Analise tweets sobre um determinado tema e peça à Publixy AI para categorizar o sentimento geral como positivo, negativo ou neutro." },
            { title: "Preparação para Debates", description: "Peça à Publixy AI para criar uma lista de possíveis perguntas e respostas sobre sua plataforma de governo." },
            { title: "Comunicação com Eleitores", description: "Use a Publixy AI para redigir rascunhos de newsletters e posts para redes sociais, adaptando a mensagem para diferentes públicos." }
        ]
    },
    {
        name: "Agricultor",
        slug: "agricultor",
        icon: "fa-tractor",
        description: "Produtores que cultivam a terra para produzir alimentos e matérias-primas, gerenciando safras e rebanhos.",
        tools: [
            { name: "Publixy AI", icon: "fas fa-tractor", description: "Para monitorar a saúde das plantações através de imagens de drones, prever a produção e otimizar o uso de água e fertilizantes." },
            { name: "Publixy AI", icon: "fas fa-robot", description: "Para identificar pragas e doenças a partir de fotos, obter previsões meteorológicas detalhadas e conselhos sobre o mercado." },
            { name: "Publixy Maps", icon: "fas fa-map", description: "Para mapeamento de precisão da fazenda e planejamento logístico." }
        ],
        useCases: [
            { title: "Detecção Precoce de Doenças", description: "Tire uma foto de uma folha com aparência doente e use a IA para obter um diagnóstico provável e sugestões de tratamento." },
            { title: "Agricultura de Precisão", description: "Analise imagens de satélite ou drone com a Publixy AI para identificar áreas do campo que precisam de mais ou menos irrigação." },
            { title: "Otimização de Vendas", description: "Consulte a Publixy AI sobre os preços atuais do seu produto no mercado e a melhor época para vender sua safra." }
        ]
    },
    {
        name: "Consultor",
        slug: "consultor",
        icon: "fa-user-tie",
        description: "Especialistas que fornecem aconselhamento profissional em uma área específica para ajudar empresas a melhorar seu desempenho.",
        tools: [
            { name: "Publixy AI", icon: "fas fa-robot", description: "Para realizar análises SWOT, benchmarking de concorrentes, criar frameworks estratégicos e preparar apresentações para clientes." },
            { name: "Publixy Analytics", icon: "fas fa-chart-pie", description: "Para transformar dados de clientes em dashboards de diagnóstico e acompanhamento de resultados." },
            { name: "Publixy AI", icon: "fas fa-brain", description: "Para criar modelos de previsão personalizados para clientes, como previsão de demanda ou análise de risco." }
        ],
        useCases: [
            { title: "Diagnóstico Empresarial", description: "Peça à Publixy AI: 'Realize uma análise das Cinco Forças de Porter para o mercado de cafeterias de especialidade no Brasil'." },
            { title: "Criação de Propostas", description: "Descreva o problema de um cliente e peça à Publixy AI para redigir o escopo de um projeto de consultoria para resolvê-lo." },
            { title: "Relatórios de Progresso", description: "Use o Publixy Analytics para criar um relatório visual que mostre o impacto das suas recomendações nos KPIs do cliente." }
        ]
    },
    {
        name: "Gestor de Tráfego",
        slug: "gestor-de-trafego",
        icon: "fa-mouse-pointer",
        description: "Profissionais de marketing especializados em criar, gerenciar e otimizar campanhas de anúncios pagos online.",
        tools: [
            { name: "Publixy AI", icon: "fas fa-robot", description: "Para criar variações de copy para anúncios, sugerir segmentações de público e analisar relatórios de performance." },
            { name: "Publixy Image AI", icon: "fas fa-image", description: "Para gerar imagens e criativos para campanhas no Facebook Ads, Instagram Ads e Google Display." },
            { name: "Publixy Analytics", icon: "fas fa-chart-pie", description: "Para criar dashboards que unificam dados de diferentes plataformas de anúncios (Google, Meta) e visualizar o funil de conversão." }
        ],
        useCases: [
            { title: "Criação Rápida de Criativos", description: "Peça à Publixy AI para escrever 5 headlines diferentes para um anúncio de um curso online e use a Publixy Image AI para gerar as imagens." },
            { title: "Otimização de Campanhas", description: "Exporte um relatório de campanha e peça à Publixy AI para identificar os anúncios com menor performance e sugerir melhorias." },
            { title: "Relatórios para Clientes", description: "Conecte as APIs do Google Ads e Meta Ads ao Publixy Analytics para criar um dashboard unificado e profissional para seus clientes." }
        ]
    }
];