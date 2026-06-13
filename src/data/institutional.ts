export interface MethodologyStep {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  details?: {
    scopeTitle: string;
    items: string[];
    topicsTitle: string;
    topics: string[];
  };
  quote?: string;
  bgColor?: string;
}

export interface PillarTransition {
  fromLabel: string;
  fromValue: string;
  toLabel: string;
  toValue: string;
}

export interface QuoteItem {
  id: number;
  text: string;
}

export const HERO_CONTENT = {
  banner: "INTELIGÊNCIA ARTIFICIAL · AUTOMAÇÃO · NOVOS MODELOS OPERACIONAIS",
  title: "Da intenção à execução inteligente.",
  subtitle: "Transformamos ambições estratégicas de negócio em resultados operacionais concretos por meio de Inteligência Artificial, automação e novos modelos ágeis.",
  documentType: "DIRETRIZ DE TRANSFORMAÇÃO & COPILOTS",
  documentMeta: "Metodologia e Visão Corporativa · 2026",
  confidentialTag: "Confidencial",
};

export const START_POINT = {
  category: "O PONTO DE PARTIDA",
  title: "A Inteligência Artificial deixou de ser uma promessa — o desafio agora é executar.",
  description: "Ela já mudou como empresas operam, decidem, atendem e desenvolvem pessoas. Mas a realidade dentro das organizações é diferente do discurso do mercado: muitas já decidiram usar IA, automações e agentes — e travam na hora de transformar intenção em execução.",
  cards: [
    {
      title: "Paralisia",
      description: "Travadas pelo excesso de possibilidades, sem saber por onde começar.",
      badge: "Incerteza",
    },
    {
      title: "Dispersão",
      description: "Dezenas de pilotos desconectados, sem estratégia, governança ou retorno claro.",
      badge: "Incompatibilidade",
    }
  ]
};

export const QUOTES_SECTION = {
  category: "O QUE OUVIMOS NAS EMPRESAS",
  title: "Muito discurso sobre IA, pouca execução real",
  quotes: [
    { id: 1, text: "Todo mundo fala de IA, mas não sabemos por onde começar no dia operacional." },
    { id: 2, text: "Temos muitas ideias operacionais, mas nenhuma prioridade funcional unificada." },
    { id: 3, text: "Não sabemos distinguir tendência de TI do que realmente gera eficiência no processo." },
    { id: 4, text: "Não temos analistas dedicados em casa para liderar essa integração técnica." },
    { id: 5, text: "Os projetos tradicionais demoram meses demais para entregar a primeira triagem." },
    { id: 6, text: "Já tentamos antes e as automações falharam na primeira alteração do sistema legada." },
    { id: 7, text: "Não sabemos medir com exatidão se as automações estão de fato poupando horas de engenharia." }
  ],
  solution: "A AI Fast Lab existe para construir a ponte entre a estratégia e a execução."
};

export const OUR_ROLE = {
  category: "NOSSO PAPEL",
  title: "A ponte entre estratégia e execução",
  transitions: [
    {
      fromLabel: "DA",
      fromValue: "Ideia estratégica",
      toLabel: "PARA A",
      toValue: "Entrega operacional concreta"
    },
    {
      fromLabel: "DA",
      fromValue: "Incerteza",
      toLabel: "PARA A",
      toValue: "Execução disciplinada"
    },
    {
      fromLabel: "DO",
      fromValue: "Potencial da tecnologia",
      toLabel: "PARA O",
      toValue: "Valor real para o negócio"
    }
  ],
  footerText: "Falamos a linguagem de negócios, trabalhamos ao lado das equipes e conduzimos a transformação operacional ponta a ponta — com resultados mensuráveis."
};

export const METHODOLOGY_STEPS: MethodologyStep[] = [
  {
    number: "01",
    title: "Awareness & Executive Alignment",
    subtitle: "Compreender antes de agir.",
    description: "Ajudamos a sua empresa a entender o cenário atual da tecnologia e suas implicações para o negócio. Não exigimos que analistas virem especialistas em codificação — traduzimos a complexidade técnica para viabilizar decisões melhores.",
    details: {
      scopeTitle: "Atuamos com",
      items: ["Palestras conceituais", "Imersões operacionais", "Workshops práticos", "Capacitação de times funcionais", "Mentoring de sponsors"],
      topicsTitle: "Temas estruturais que abordamos",
      topics: ["IA Generativa", "Agentes Autônomos", "RPA", "Process Mining", "Copilots", "OCR Inteligente", "Analytics", "Governança unificada", "Tendências de tecnologia"]
    },
    quote: "Dar clareza para que a organização saiba o que fazer, o que evitar e onde direcionar esforços."
  },
  {
    number: "02",
    title: "Discovery & Opportunity Assessment",
    subtitle: "Descobrir onde está o valor de eficiência.",
    description: "Antes de desenhar qualquer inteligência autônoma, mapeamos detalhadamente a operação. Trabalhamos junto aos analistas e gestores para encontrar gargalos e desperdícios corporativos elimináveis.",
    details: {
      scopeTitle: "Mapeamos de forma profunda",
      items: ["Processos repetitivos", "Gargalos manuais", "Sistemas legados integráveis", "Riscos de segurança", "Metas de negócio", "Potencial de otimização"],
      topicsTitle: "Abordagens práticas",
      topics: ["Assessment de prontidão", "Entrevistas de processo", "Workshops colaborativos", "Mapeamento Lean", "Diagnóstico operacional"]
    },
    quote: "Onde a automação inteligente pode economizar mais esforço semanal?"
  },
  {
    number: "03",
    title: "ESSA Framework®",
    subtitle: "Antes de aplicar tecnologia, simplifique totalmente.",
    description: "Nenhum desperdício corporativo deve ser automatizado. Aplicamos rigidez ordenada sob os quatro pilares do framework ESSA para limpar e purificar fluxos organizacionais primeiro.",
    details: {
      scopeTitle: "Os 4 Pilares do ESSA Framework",
      items: [
        "E - Eliminar: A tarefa ou relatório realmente agrega valor hoje?",
        "S - Simplificar: Podemos reduzir o número de telas, cliques ou validações obsoletas?",
        "S - Padronizar: Há documentações e guias claros para a execução?",
        "A - Automatizar: Apenas após sanear o fluxo aplicamos agentes de IA ou RPA"
      ],
      topicsTitle: "Diretrizes",
      topics: ["Otimização estrutural", "Fim do retrabalho sistemático", "Workflow Clean-up", "Mapeamento simplificado", "Redes de automação garantida"]
    },
    quote: "Nunca automatizar processos desnecessários ou ineficientes."
  },
  {
    number: "04",
    title: "Fast Portfolio Design",
    subtitle: "Organizar ideias em ondas de entrega clara.",
    description: "Organizações acumulam dezenas de aspirações de automação. Canalizamos essas propostas organizando-as em portfólios rápidos com focos prioritários baseados em ganho e esforço.",
    details: {
      scopeTitle: "Fatores de Priorização",
      items: ["Valor de tempo recuperado", "Facilidade de integração técnica", "Previsibilidade de API", "Critérios regulatórios", "Complexidade operacional", "Compatibilidade de dados"],
      topicsTitle: "Estruturação sob 3 Ondas de Transformação",
      topics: ["Onda 1: Quick Wins (Alto valor de retorno imediato, baixo tempo de setup)", "Onda 2: Médio Prazo (Ganhos operacionais estruturantes)", "Onda 3: Estratégicas (Fundações de sistemas centrais)"]
    },
    quote: "Subir do papel para um roadmap pragmático de entregas continuas."
  },
  {
    number: "05",
    title: "Value Slicing",
    subtitle: "Entregar valor operacional em ciclos quinzenais.",
    description: "Desenvolvemos de forma iterativa fatiando os épicos grandes em micro-beneficios mensuráveis e testáveis rapidamente — mitigando o risco de projetos que nunca entram em ambiente de uso real.",
    details: {
      scopeTitle: "Do Amplo ao Executável",
      items: ["Roadmap estratégico amplo", "Fatiamento em Ondas funcionais", "Entregáveis específicos quinzenais", "Micro capacidades testáveis", "Trabalho técnico simplificado", "Feedback prático contínuo"],
      topicsTitle: "Objetivos",
      topics: ["Prevenir paralisia de planejamento", "Mitigar bugs de escopo técnicos", "Acelerar experimentação estruturada", "Validação rápida de integrações de API"]
    },
    quote: "Visar longe. Dividir inteligente. Entregar rápido."
  },
  {
    number: "06",
    title: "Governance & Decision Making",
    subtitle: "Consolidar apenas o que funciona com evidências.",
    description: "Portões de decisão ágeis estruturam cada entrega. Se as premissas de um modelo ou robô em fase piloto não se confirmam operacionalmente, pivotamos ou pausamos sem atrito ou apego corporativo.",
    details: {
      scopeTitle: "Critérios de Passagem de Gate",
      items: ["Estabilidade da automação", "Satisfação do usuário final", "Tempo economizado comprovado", "Complexidade de suporte", "Prontidão de dados", "Alinhamento operacional"],
      topicsTitle: "Decisões Possíveis",
      topics: ["GO: Escalar para toda a operação empresarial", "KILL: Cancelar sem arrependimento", "Ajustar regras do fluxo", "Refinar treinamento do prompt", "Expandir fontes de dados"]
    },
    quote: "Apego zero. Foco obsessivo no que realmente poupa horas de trabalho."
  },
  {
    number: "07",
    title: "Accelerate",
    subtitle: "Surgir com infraestrutura pronta desde o Dia 1.",
    description: "Preparamos os pré-requisitos essenciais de arquitetura e acessos às plataformas corporativas antes que qualquer codificação de robôs ou agentes seja iniciada.",
    details: {
      scopeTitle: "Segurança & Estrutura",
      items: ["Estudo de conectores e APIs", "Auditoria de segurança de informação", "Avaliação de privacidade de dados", "Desenho de modelos de segurança", "Configuração de accounts de nuvem", "Homologação de chaves"],
      topicsTitle: "Prontidão de Desenvolvimento",
      topics: ["Estruturação do backlog de tarefas", "Criação de histórias de usuário", "Ambiente sandbox pronto", "Limpeza prévia de tabelas"]
    },
    quote: "Garantir vias livres para o avanço rápido das engenharias."
  },
  {
    number: "08",
    title: "Fast Delivery",
    subtitle: "Codificar, integrar e colocar no ar.",
    description: "Coordenamos profissionais especializados para construir, parametrizar e conectar os robôs, fluxos automatizados e agentes generativos integrados de forma transparente com seus softwares legados.",
    details: {
      scopeTitle: "Sistemas em Atuação Prática",
      items: ["IA Generativa (Geração de minutas, extração de relatórios, copilotos)", "Agentes inteligentes (Respostas automáticas, roteamento inteligente, bots)", "Automação assistida e integrada (Integração n8n, Make, RPA, Webhooks)", "Dutos de processamento (Mapeadores OCR, tratamento de PDFs robustos)"],
      topicsTitle: "Gestão do Delivery",
      topics: ["Agile sprints", "Gerenciamento de integrações", "Garantia de qualidade contínua", "Correção inteligente de desvios técnica"]
    },
    quote: "A tecnologia implementada gerando utilidade real no dia-a-dia."
  },
  {
    number: "09",
    title: "Adoption & Change",
    subtitle: "Trabalhar com as pessoas, não contra elas.",
    description: "Automatizar processos requer preparo humano. Acompanhamos os colaboradores para neutralizar o receio técnico, promovendo uma cultura ágil de cocriação e cocopiloto com a tecnologia.",
    details: {
      scopeTitle: "Apoio Metodológico",
      items: ["Mapeamento de impacto funcional", "Comunicação simples e esclarecedora", "Workshops de operação e teste", "Tutoriais didáticos e documentações", "Sessões assistidas de início rápido", "Capacitação contínua"],
      topicsTitle: "Métricas de Adoção",
      topics: ["Aproveitamento de licenças de sistema", "Índices de uso recorrente", "Mitigação ativa de gargalos operacionais", "Ideias adicionais originadas do time"]
    },
    quote: "A tecnologia só tem valor se for usada pelas pessoas reais de sua empresa."
  },
  {
    number: "10",
    title: "Value Realization",
    subtitle: "Consolidar retorno de tempo e eficiência.",
    description: "Relatórios objetivos analisam o impacto alcançado após as automações estarem estáveis. Demonstramos claramente a produtividade reconquistada pela organização.",
    details: {
      scopeTitle: "Pilares de Benefício",
      items: [
        "Economia de Esforço: Horas de trabalho analítico poupadas semanalmente",
        "Qualidade Operacional: Fim de erros manuais em digitações de planilhas",
        "Satisfação de Usuários: Menor estresse operacional em tarefas áridas",
        "Aceleração de Resposta: Prazos internos de processos reduzidos de dias para segundos"
      ],
      topicsTitle: "Painéis de Acompanhamento",
      topics: ["Relatório de horas poupadas", "Auditorias de consistência", "Feedbacks de impacto funcional", "Melhorias incrementais permanentes"]
    },
    quote: "Visualizar o ganho de produtividade com dados confiáveis."
  }
];

export const WHY_US = {
  category: "POR QUE A AI FAST LAB",
  title: "Nosso diferencial estratégico",
  negatives: [
    "Não somos uma consultoria que entrega apenas PDFs estáticos",
    "Não somos apenas programadores isolados desvinculados do negócio",
    "Não somos vendedores de licenças sob parcerias comerciais exclusivas"
  ],
  positiveMain: "SOMOS",
  positiveTitle: "Uma ponte indissociável entre visão estratégica e execução de engenharia.",
  bullets: [
    "Traduzimos conceitos técnicos complexos de IA em planos de ação de negócios",
    "Trabalhamos em conjunto direto com seus times de processos",
    "Lideramos todas as fases metodológicas da jornada corporativa com disciplina",
    "Focamos obsessivamente em métricas funcionais de tempo recuperado no dia operacional"
  ]
};

export const PHILOSOPHY = {
  category: "NOSSA FILOSOFIA",
  pillars: [
    { text: "Think Big.", sub: "Visão ampla de aplicabilidade" },
    { text: "Slice Smart.", sub: "Fatiamento inteligente de fluxos" },
    { text: "Deliver Fast.", sub: "Entrega ágil e de alta utilidade" },
    { text: "Scale Safely.", sub: "Escala estável e monitorada" }
  ],
  description: "Da clareza conceitual para a ação de engenharia. E da engenharia pragmática para a excelência de processos operacionais."
};

export const THESIS = {
  category: "A TESE DA AI FAST LAB",
  highlight: "A próxima vantagem operacional não reside em debater a tecnologia — reside na disciplina de fazê-la rodar integradamente no dia-a-dia.",
  bodyLeft: "IA e automação não substituem a estratégia de processos. Elas alavancam organizações que sabem mapear o gargalo humano antes de comprar softwares — transformando horas manuais desperdiçadas em produtividade focada.",
  bodyRight: "O futuro produtivo pertence às empresas que possuem a maturidade operacional para alinhar infraestrutura técnica moderna a uma visão de fluxos limpos e sustentabilidade de governança."
};

export const DIAGNOSTIC_TOPICS = [
  { id: "atendimento", label: "Automação de Atendimento ou CRM", desc: "Triagem de e-mails, roteamento dinâmico de chamados, assistentes de resposta imediata." },
  { id: "processos", label: "Robôs de Processo & Integração de Sistemas", desc: "RPA ou scripts conectando portais legado, planilhas complexas ou relatórios repetitivos." },
  { id: "copilots", label: "Copilotos e Bases de Dados Inteligentes", desc: "Consultas unificadas a documentos em PDF, manuais de compliance, ou regras regulatórias utilizando IA." },
  { id: "backoffice", label: "Eficiência de Backoffice (RH / Financeiro / Compras)", desc: "Leitura de notas fiscais por OCR, classificação inteligente de contratos, automação de onboarding." }
];
