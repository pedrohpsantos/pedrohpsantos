const identity = {
  name: "Pedro Henrique Pereira Santos",
  shortName: "Pedro Henrique",
  email: "contato.pedrohpsantos@gmail.com",
  github: "https://github.com/pedrohpsantos",
  linkedin: "https://www.linkedin.com/in/pedrohpsant0s/",
  website: "https://pedrohpsantos.github.io/pedrohpsantos/",
};

const stack = [
  "Python", "FastAPI", "TypeScript", "React", "Java/Spring Boot", "C",
  "LLMs", "RAG", "embeddings", "fine-tuning", "OCR", "Google ADK",
  "PostgreSQL", "Docker", "GitHub Actions", "Terraform", "GCP", "Cloudflare",
];

export const profile = {
  pt: {
    ...identity,
    docLabels: {
      resume: "Currículo", download: "Baixar PDF", experience: "Experiência", education: "Formação",
      certifications: "Certificações", languages: "Idiomas", skills: "Competências", stack: "Tecnologias",
      projects: "Projetos selecionados", now: "Agora", role: "Papel", result: "Resultado ou escopo",
      project: "Projeto", setup: "Como executar este portfólio", pdfPt: "Currículo em português",
      pdfEn: "Currículo em inglês", objective: "Objetivo", teaching: "Monitor de graduação", and: "e", profileLabel: "Perfil",
    },
    stack: [...stack, "Agentes"],
    headline: "Engenharia de Software @ UnB | IA Aplicada & LLMs | Estudante na Residência em IA (UnB/Eldorado) | RAG · Agentes · OCR | Python · FastAPI · TypeScript | Backend & AppSec",
    location: "Brasília, Distrito Federal, Brasil",
    intro: "Construo IA que mostra de onde veio cada resposta: a norma por trás da conta de luz, a checagem por trás da alegação, a citação por trás da decisão.",
    about: "Estudo Engenharia de Software na UnB e Segurança da Informação na UniFatecie. Na Residência em IA (LabLivre/UnB + Eldorado), lidero o Fatura Aberta e trato modelos de linguagem como componentes que precisam passar em teste, não como oráculos.",
    bio: "Sou graduando em Engenharia de Software na UnB, com conclusão prevista para o primeiro semestre de 2028, e aluno da Residência Tecnológica em IA do LabLivre/UnB com o Instituto de Pesquisas Eldorado. Lá, sou Tech Lead e gerente do Fatura Aberta, em uma equipe de seis, e fui Product Owner do EvidencIA. Meu trabalho fica entre o backend e a IA aplicada: OCR, RAG, agentes e motores de regras que precisam justificar cada saída com uma fonte. Também curso Segurança da Informação, por isso autenticação, proteção de credenciais e trilhas de auditoria entram no projeto desde o primeiro diagrama.",
    objective: "Procuro estágio em Engenharia de Software e IA: híbrido ou remoto no Brasil, remoto ou presencial no exterior.",
    experience: [
      { title: "Aluno da Residência Tecnológica em IA", org: "LabLivre/UnB e Instituto de Pesquisas Eldorado", period: "Set. 2026 – atual", body: "Residência de P&D aplicado, 20 h por semana, com seleção por prova técnica e entrevista. Lidero tecnicamente e gerencio o Fatura Aberta, em equipe de seis. No EvidencIA, fui Product Owner de uma equipe de cinco." },
      { title: "Desenvolvedor Web", org: "Heavens Studio", period: "Ago. 2026 – atual", body: "Em parceria com a Heavens Studio, preparei o site da Pure Life Ministries Brasil para produção. Migrei da Vercel para o Cloudflare Pages, configurei Turnstile e Content Security Policy por hash e integrei os formulários à API de produção." },
      { title: "Monitor em Estrutura de Dados 1", org: "Universidade de Brasília", period: "Ago. 2026 – atual", body: "Ajudo alunos a implementar listas, pilhas, filas e árvores em C, depurar ponteiros e alocações de memória e analisar complexidade e legibilidade." },
      { title: "Monitor em Interação Humano-Computador", org: "Universidade de Brasília", period: "Mar. 2026 – jul. 2026", body: "Orientei equipes na aplicação de heurísticas de usabilidade, avaliação de interfaces e design centrado no usuário. Acompanhei as entregas dos projetos da disciplina." },
      { title: "Monitor em Matemática Discreta 1", org: "Universidade de Brasília", period: "Ago. 2025 – dez. 2025", body: "Conduzi a resolução de exercícios de lógica, conjuntos, relações, combinatória e grafos." },
      { title: "Estagiário de TI", org: "Santri Soluções", period: "Jul. 2025 – set. 2025", body: "Atendi usuários no help desk e em campo, fiz manutenção preventiva e corretiva de equipamentos e apoiei a administração da rede e dos sistemas internos, com documentação técnica e relatórios." },
      { title: "Monitor em Orientação a Objetos", org: "Universidade de Brasília", period: "Mar. 2025 – jul. 2025", body: "Orientei alunos em classes, herança, polimorfismo e encapsulamento, com retorno sobre a modelagem e a organização do código." },
    ],
    education: [
      { title: "Bacharelado em Engenharia de Software", org: "Universidade de Brasília", period: "Mar. 2023 – jul. 2028 (previsão)", body: "Graduação em andamento, com conclusão prevista para o primeiro semestre de 2028." },
      { title: "Tecnólogo em Segurança da Informação", org: "Centro Universitário UniFatecie", period: "Jan. 2026 – dez. 2027 (previsão)", body: "Curso superior de tecnologia na modalidade a distância." },
      { title: "Técnico em Informática", org: "UNICORPtec", period: "Nov. 2024 – dez. 2025", body: "Formação técnica em Informática." },
    ],
    certifications: ["Do Prompt ao Agente — CI&T", "Rust AI Developer — Bootcamp Santander 2026", "Inglês Avançado — CIL Gama"],
    languages: ["Português — nativo", "Inglês — proficiência profissional plena", "Francês — proficiência profissional", "Espanhol — proficiência profissional limitada"],
    skills: ["Criptografia", "DevOps", "Governança de TI"],
    help: [
      { title: "Backend", body: "APIs, filas e regras de domínio que processam documentos sem perder o rastro: cada decisão pode ser reconstituída e revisada." },
      { title: "IA aplicada", body: "OCR, RAG e agentes acompanhados de avaliação: testes que medem o que cada resposta consegue sustentar com fontes." },
      { title: "Segurança", body: "Autenticação, CSP, varredura de segredos e trilhas de auditoria desde o primeiro diagrama, não depois do incidente." },
    ],
    experiments: [
      { title: "Trello Coach", category: "Produtividade", summary: "Agente com Google ADK que gerencia tarefas pela API do Trello.", url: "https://github.com/pedrohpsantos/trello-coach-agent" },
      { title: "EcoTrip", category: "Sustentabilidade", summary: "Agente que estima a pegada de carbono de viagens por modal e compara alternativas.", url: "https://github.com/pedrohpsantos/Ecotrip" },
    ],
    experimentsIntro: "Projetos menores, para testar ideias rápido: agentes com Google ADK e pipelines multiagente guiados por engenharia de prompt.",
    offRecord: [
      { emoji: "🪟", text: "Windows 11 por fora; a Resistência vive no <code>WSL-Alpine</code>." },
      { emoji: "☕", text: "Combustível: café e rock." },
      { emoji: "🏴‍☠️", text: "Jogador de CTF em formação. Faça ou não faça, tentativa não há: commits atômicos, lógica precisa." },
    ],
    quote: "Que o Código-Fonte esteja com você.",
    pillars: [
      { title: "IA que mostra as fontes", body: "Saídas de modelo confrontadas com regras, normas e checagens publicadas, com a fonte à vista do leitor.", cases: ["fatura-aberta", "evidencia"] },
      { title: "Backends que guardam o histórico", body: "Filas assíncronas, contratos entre componentes e trilhas de auditoria que permitem reconstituir cada decisão.", cases: ["conform-ia", "fatura-aberta"] },
      { title: "Qualidade medida, não presumida", body: "Testes em várias camadas, inclusive de mutação, CI com varredura de segurança e infraestrutura descrita em código.", cases: ["edtech", "ailab-facial"] },
      { title: "Sistemas que continuam quando a rede cai", body: "Comunicação entre dispositivos, identidade de equipamentos, reconexão e tratamento de falhas.", cases: ["elevadores", "ailab-facial"] },
    ],
  },
  en: {
    ...identity,
    docLabels: {
      resume: "Résumé", download: "Download PDF", experience: "Experience", education: "Education",
      certifications: "Certifications", languages: "Languages", skills: "Skills", stack: "Technology stack",
      projects: "Selected projects", now: "Now", role: "Role", result: "Result or scope",
      project: "Project", setup: "Run this portfolio locally", pdfPt: "Résumé in Portuguese",
      pdfEn: "Résumé in English", objective: "Objective", teaching: "Teaching Assistant", and: "and", profileLabel: "Profile",
    },
    stack: [...stack, "Agents"],
    headline: "Software Engineering @ UnB | Applied AI & LLMs | AI Residency Student (UnB/Eldorado) | RAG · Agents · OCR | Python · FastAPI · TypeScript | Backend & AppSec",
    location: "Brasília, Federal District, Brazil",
    intro: "I build AI that shows where every answer comes from: the regulation behind an electricity bill, the fact-check behind a claim, the quote behind a decision.",
    about: "I study Software Engineering at UnB and Information Security at UniFatecie. In the AI Residency (LabLivre/UnB + Eldorado), I lead Fatura Aberta and treat language models as components that have to pass tests, not as oracles.",
    bio: "I am a Software Engineering undergraduate at UnB, expecting to graduate in the first half of 2028, and a student in the AI Technology Residency run by LabLivre/UnB with Instituto de Pesquisas Eldorado. There, I am Tech Lead and project manager of Fatura Aberta, on a team of six, and I served as Product Owner of EvidencIA. My work sits between backend and applied AI: OCR, RAG, agents and rules engines that must back every output with a source. I also study Information Security, so authentication, credential protection and audit trails are part of the design from the first diagram.",
    objective: "Open to Software Engineering and AI internships: hybrid or remote in Brazil, remote or on-site abroad.",
    experience: [
      { title: "AI Technology Residency Student", org: "LabLivre/UnB and Instituto de Pesquisas Eldorado", period: "Sep 2026 – present", body: "Applied R&D residency, 20 hours per week, with admission through a technical exam and an interview. I lead the technical work and manage Fatura Aberta on a team of six. I served as Product Owner for a team of five on EvidencIA." },
      { title: "Web Developer", org: "Heavens Studio", period: "Aug 2026 – present", body: "In partnership with Heavens Studio, I prepared the Pure Life Ministries Brasil website for production. I migrated it from Vercel to Cloudflare Pages, configured Turnstile and a hash-based Content Security Policy, and connected its forms to the production API." },
      { title: "Teaching Assistant, Data Structures 1", org: "Universidade de Brasília", period: "Aug 2026 – present", body: "I help students implement lists, stacks, queues and trees in C, debug pointers and memory allocation, and evaluate complexity and readability." },
      { title: "Teaching Assistant, Human–Computer Interaction", org: "Universidade de Brasília", period: "Mar 2026 – Jul 2026", body: "I guided teams through usability heuristics, interface evaluation and user-centered design, and followed their course projects through delivery." },
      { title: "Teaching Assistant, Discrete Mathematics 1", org: "Universidade de Brasília", period: "Aug 2025 – Dec 2025", body: "I worked through exercises with students on logic, sets, relations, combinatorics and graphs." },
      { title: "IT Intern", org: "Santri Soluções", period: "Jul 2025 – Sep 2025", body: "I provided help-desk and field support, performed preventive and corrective equipment maintenance, and helped administer the network and internal systems, including technical documentation and reports." },
      { title: "Teaching Assistant, Object-Oriented Programming", org: "Universidade de Brasília", period: "Mar 2025 – Jul 2025", body: "I helped students with classes, inheritance, polymorphism and encapsulation, and reviewed their modeling choices and code organization." },
    ],
    education: [
      { title: "Bachelor’s degree in Software Engineering", org: "Universidade de Brasília", period: "Mar 2023 – Jul 2028 (expected)", body: "Undergraduate degree in progress, with graduation expected in the first half of 2028." },
      { title: "Technology degree in Information Security", org: "Centro Universitário UniFatecie", period: "Jan 2026 – Dec 2027 (expected)", body: "An undergraduate technology program delivered through distance learning." },
      { title: "Technical diploma in Computing", org: "UNICORPtec", period: "Nov 2024 – Dec 2025", body: "Vocational training in computing." },
    ],
    certifications: ["Do Prompt ao Agente — CI&T", "Rust AI Developer — Bootcamp Santander 2026", "Advanced English — CIL Gama"],
    languages: ["Portuguese — native", "English — full professional proficiency", "French — professional working proficiency", "Spanish — limited working proficiency"],
    skills: ["Cryptography", "DevOps", "IT governance"],
    help: [
      { title: "Backend", body: "APIs, queues and domain rules that process documents without losing the trail: every decision can be reconstructed and reviewed." },
      { title: "Applied AI", body: "OCR, RAG and agents backed by evaluation: tests that measure what each answer can actually support with sources." },
      { title: "Security", body: "Authentication, CSP, secret scanning and audit trails from the first diagram, not after the incident." },
    ],
    experiments: [
      { title: "Trello Coach", category: "Productivity", summary: "An agent built with Google ADK that manages tasks through the Trello API.", url: "https://github.com/pedrohpsantos/trello-coach-agent" },
      { title: "EcoTrip", category: "Sustainability", summary: "An agent that estimates the carbon footprint of a trip by transport mode and compares alternatives.", url: "https://github.com/pedrohpsantos/Ecotrip" },
    ],
    experimentsIntro: "Smaller projects for testing ideas quickly: agents built with Google ADK and multi-agent pipelines driven by prompt engineering.",
    offRecord: [
      { emoji: "🪟", text: "Windows 11 on the outside, the Resistance lives in <code>WSL-Alpine</code>." },
      { emoji: "☕", text: "Fuel: coffee and rock." },
      { emoji: "🏴‍☠️", text: "CTF player in training. \"Do or do not, there is no try\": atomic commits, precise logic." },
    ],
    quote: "May the Source be with you.",
    readme: {
      now: [
        "**AI Technology Residency** (LabLivre/UnB + Instituto Eldorado): Tech Lead and project manager of **Fatura Aberta**, an auditable electricity-bill checker (team of 6). Previously Product Owner of **EvidencIA** (team of 5).",
        "**Web Developer with Heavens Studio:** took Pure Life Ministries Brasil to production on Cloudflare Pages, with Turnstile, a hash-based CSP and forms wired to the production API.",
        "**Teaching Assistant at UnB:** Data Structures 1 in C (lists, trees, pointers and memory).",
      ],
      pitch: "Most of my projects put a language model next to something it cannot bluff: official tariff tables, published fact-checks, the text of a PDF. The model drafts; rules, retrieval and tests decide what reaches the reader.",
      more: [
        { label: "auditor-12002", url: "https://github.com/verifyLex-org/auditor-12002", note: "auditable legislative-drafting review, local LLM (contributor)" },
        { label: "Sonatlas", url: "https://github.com/sarahgleice/Sonatlas_nasa", note: "NASA precipitation data as sound" },
        { label: "Pure Life docs", url: "https://github.com/purelifeministriesbrasil/documentation", note: "architecture, ADRs, runbooks, LGPD" },
        { label: "Trello Coach", url: "https://github.com/pedrohpsantos/trello-coach-agent", note: "Google ADK agent" },
        { label: "EcoTrip", url: "https://github.com/pedrohpsantos/Ecotrip", note: "carbon-footprint agent" },
        { label: "eda1", url: "https://github.com/pedrohpsantos/eda1", note: "Data Structures 1 in C" },
      ],
      offShort: ["🪟 WSL-Alpine inside Windows 11", "☕ coffee & rock", "🏴‍☠️ CTF in training"],
    },
    pillars: [
      { title: "AI that shows its sources", body: "Model outputs checked against rules, regulations and published fact-checks, with the source in front of the reader.", cases: ["fatura-aberta", "evidencia"] },
      { title: "Backends that keep the history", body: "Asynchronous queues, contracts between components and audit trails that let every decision be reconstructed.", cases: ["conform-ia", "fatura-aberta"] },
      { title: "Quality measured, not assumed", body: "Tests across layers, mutation testing included, CI with security scanning and infrastructure described as code.", cases: ["edtech", "ailab-facial"] },
      { title: "Systems that keep going when the network drops", body: "Device communication, equipment identity, reconnection and failure handling.", cases: ["elevadores", "ailab-facial"] },
    ],
  },
};

export { ui } from './ui.mjs';
