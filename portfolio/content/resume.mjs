// Résumé content, following the author's LaTeX résumé (Curriculo_Pedro_Henrique_Pereira_Santos.pdf).
// **text** marks bold keywords. Links are written out so ATS parsers and printed copies keep them.
const contacts = [
  { label: "contato.pedrohpsantos@gmail.com", url: "mailto:contato.pedrohpsantos@gmail.com" },
  { label: "linkedin.com/in/pedrohpsant0s", url: "https://www.linkedin.com/in/pedrohpsant0s/" },
  { label: "github.com/pedrohpsantos", url: "https://github.com/pedrohpsantos" },
  { label: "pedrohpsantos.github.io/pedrohpsantos", url: "https://pedrohpsantos.github.io/pedrohpsantos/" },
];
const repo = path => ({ label: `github.com/${path}`, url: `https://github.com/${path}` });
const links = {
  fatura: repo("grupo-8-residencia/Fatura-Aberta"),
  evidencia: repo("evidencia-grupo/EvidencIA"),
  conform: repo("conformia-bndes/conformia-platform"),
  edtech: repo("pedrohpsantos/EdTech"),
  agents: repo("pedrohpsantos/trello-coach-agent"),
  elevators: repo("pedrohpsantos/trabalho1-fse"),
};

export const resume = {
  pt: {
    name: "Pedro Henrique Pereira Santos",
    location: "Brasília, DF",
    contacts,
    tagline: "Engenharia de Software com foco em IA aplicada: LLMs, RAG, OCR e agentes sobre backends Python/FastAPI",
    headings: { education: "Formação Acadêmica", experience: "Experiência", projects: "Projetos", skills: "Habilidades", extras: "Idiomas e Certificações" },
    education: [
      { school: "Universidade de Brasília (UnB/FCTE)", place: "Brasília, DF", degree: "Bacharelado em Engenharia de Software (Previsão de conclusão: 2028.1)", period: "mar. 2023 – jul. 2028" },
      { school: "Centro Universitário UniFatecie", place: "EAD", degree: "Tecnólogo em Segurança da Informação", period: "jan. 2026 – dez. 2027" },
    ],
    experience: [
      {
        role: "Residência Tecnológica em IA", period: "set. 2026 – Presente",
        org: "LabLivre/UnB + Instituto de Pesquisas Eldorado · P&D aplicado, 20 h/semana", place: "Brasília, DF",
        groups: [
          { title: "Fatura Aberta · Tech Lead e gerente do projeto (equipe de 6)", link: links.fatura, bullets: [
            "Verificador aberto e auditável de contas de luz: o usuário envia a fatura (PDF ou foto) e recebe um parecer que confronta cada cobrança com a norma e a tarifa vigentes, **citando a fonte**.",
            "Defini a arquitetura em monorepo: **OCR, LLM, RAG** sobre normas do setor elétrico e **motor de regras** com tabelas tarifárias oficiais versionadas; API em **FastAPI**. Cada achado recebe nível de evidência (A/B/C).",
            "Conduzo sprints e um backlog de 50+ issues; qualidade e MLOps com **harness de avaliação**, pytest, ruff, gitleaks no pre-commit e revisão obrigatória de PRs.",
          ] },
          { title: "EvidencIA · Product Owner (equipe de 5)", link: links.evidencia, bullets: [
            "Extensão Chrome (Manifest V3) que checa alegações em vídeos do YouTube com arquitetura **evidence-first**: um LLM local (Qwen via Ollama) extrai as alegações e a Google Fact Check Tools API traz checagens publicadas.",
            "Experimento de ML no corpus Fake.br: **regressão logística calibrada com macro-F1 de 0,93** (93,5% de acurácia) em 1.088 notícias de teste. Conduzi o backlog (20 issues) e revisei 10 PRs.",
          ] },
        ],
      },
      {
        role: "Desenvolvedor Web (Freelance)", period: "ago. 2026 – Presente",
        org: "Heavens Studio · site da Pure Life Ministries Brasil", place: "Remoto",
        bullets: ["Preparei o site para produção: migração da Vercel para o **Cloudflare Pages**, proteção anti-bot com Turnstile e **Content Security Policy por hash**; integração dos formulários à API de produção."],
      },
      {
        role: "Monitor de Graduação (4 semestres)", period: "mar. 2025 – Presente",
        org: "Universidade de Brasília", place: "Brasília, DF",
        bullets: ["Estrutura de Dados 1 (C), Orientação a Objetos, Matemática Discreta 1 e Interação Humano-Computador: depuração de ponteiros e memória, análise de complexidade (Big-O) e revisão de modelagem."],
      },
      {
        role: "Estagiário de TI", period: "jul. 2025 – set. 2025",
        org: "Santri Soluções", place: "Brasília, DF",
        bullets: ["Suporte a usuários, manutenção de equipamentos e apoio à rede e a sistemas internos, com documentação técnica."],
      },
    ],
    projects: [
      { name: "Conform.IA", stack: "FastAPI, Celery, Tesseract OCR, LLM, React 18, PostgreSQL, Redis, MinIO", period: "2026", link: links.conform,
        bullets: ["**Tech Lead e PO** de plataforma open source (Apache-2.0) de processamento inteligente de documentos para a Consulta Pública BNDES nº 01/2025: extração nativa de PDF com fallback de OCR, regras declarativas em JSON Schema e **harness Maker-Checker** que valida as saídas do LLM, com trilha de auditoria imutável."] },
      { name: "EdTech", stack: "Java/Spring Boot, React/TypeScript, PostgreSQL, Terraform, GCP", period: "jun. – jul. 2026", link: links.edtech,
        bullets: ["**PO e Tech Lead** de plataforma acadêmica em produção (edtechacademic.com.br), com CI/CD e testes E2E, de carga, de mutação e de segurança."] },
      { name: "Agentes de IA", stack: "Google ADK, Python, engenharia de prompt", period: "2026", link: links.agents,
        bullets: ["Agente com Google ADK que gerencia tarefas via API do Trello; pipeline multiagente de triagem de carreiras; agente que estima a pegada de carbono de viagens por modal."] },
      { name: "Sistema distribuído de elevadores", stack: "Python, Raspberry Pi, ESP32", period: "2026", link: links.elevators,
        bullets: ["Controle de 3 elevadores com GPIO por interrupção, PID de posição, UART/MODBUS RTU, TCP/IP e despacho por destino."] },
    ],
    skills: [
      { label: "IA/ML", value: "LLMs, RAG, embeddings, fine-tuning, agentes (Google ADK), OCR, avaliação de LLMs, engenharia de prompt, Ollama" },
      { label: "Backend", value: "Python, FastAPI, Pydantic, Celery, Java/Spring Boot, Node.js", extra: { label: "Frontend", value: "TypeScript, React" } },
      { label: "Dados e Infra", value: "PostgreSQL, Redis, MinIO, Docker, GitHub Actions, Terraform, GCP, Cloudflare" },
      { label: "Segurança", value: "CSP, proteção anti-bot, varredura de segredos (gitleaks), trilhas de auditoria", extra: { label: "Outras", value: "C, Rust" } },
    ],
    extras: [
      { label: "Idiomas", value: "Português (nativo) · Inglês (avançado, CIL Gama) · Francês (intermediário) · Espanhol (básico)" },
      { label: "Certificações", value: "Rust AI Developer – Bootcamp Santander 2026 · Do Prompt ao Agente – CI&T" },
    ],
  },
  en: {
    name: "Pedro Henrique Pereira Santos",
    location: "Brasília, Brazil",
    contacts,
    tagline: "Software Engineering focused on applied AI: LLMs, RAG, OCR and agents on Python/FastAPI backends",
    headings: { education: "Education", experience: "Experience", projects: "Projects", skills: "Skills", extras: "Languages and Certifications" },
    education: [
      { school: "Universidade de Brasília (UnB/FCTE)", place: "Brasília, Brazil", degree: "B.S. in Software Engineering (expected graduation: 2028.1)", period: "Mar 2023 – Jul 2028" },
      { school: "Centro Universitário UniFatecie", place: "Online", degree: "Associate degree (Tecnólogo) in Information Security", period: "Jan 2026 – Dec 2027" },
    ],
    experience: [
      {
        role: "AI Technology Residency", period: "Sep 2026 – Present",
        org: "LabLivre/UnB + Instituto de Pesquisas Eldorado · applied R&D, 20 h/week", place: "Brasília, Brazil",
        groups: [
          { title: "Fatura Aberta · Tech Lead and project manager (team of 6)", link: links.fatura, bullets: [
            "Open, auditable electricity-bill checker: users upload a bill (PDF or photo) and get a report that checks each charge against the regulation and tariff in force, **citing the source**.",
            "Designed the monorepo architecture: **OCR, LLM, RAG** over power-sector regulations and a **rules engine** with versioned official tariff tables; **FastAPI** API. Each finding gets an evidence level (A/B/C).",
            "Run sprints and a 50+ issue backlog; quality and MLOps with an **evaluation harness**, pytest, ruff, gitleaks pre-commit and mandatory PR review.",
          ] },
          { title: "EvidencIA · Product Owner (team of 5)", link: links.evidencia, bullets: [
            "Chrome extension (Manifest V3) that checks claims in YouTube videos with an **evidence-first** architecture: a local LLM (Qwen via Ollama) extracts claims and the Google Fact Check Tools API retrieves published fact-checks.",
            "ML experiment on the Fake.br corpus: **calibrated logistic regression with 0.93 macro-F1** (93.5% accuracy) on 1,088 test articles. Led the backlog (20 issues) and reviewed 10 PRs.",
          ] },
        ],
      },
      {
        role: "Web Developer (Freelance)", period: "Aug 2026 – Present",
        org: "Heavens Studio · Pure Life Ministries Brasil website", place: "Remote",
        bullets: ["Prepared the site for production: migration from Vercel to **Cloudflare Pages**, Turnstile bot protection and a **hash-based Content Security Policy**; connected the forms to the production API."],
      },
      {
        role: "Teaching Assistant (4 semesters)", period: "Mar 2025 – Present",
        org: "Universidade de Brasília", place: "Brasília, Brazil",
        bullets: ["Data Structures 1 (C), Object-Oriented Programming, Discrete Mathematics 1 and Human–Computer Interaction: pointer and memory debugging, complexity analysis (Big-O) and design review."],
      },
      {
        role: "IT Intern", period: "Jul 2025 – Sep 2025",
        org: "Santri Soluções", place: "Brasília, Brazil",
        bullets: ["User support, equipment maintenance and help with the network and internal systems, with technical documentation."],
      },
    ],
    projects: [
      { name: "Conform.IA", stack: "FastAPI, Celery, Tesseract OCR, LLM, React 18, PostgreSQL, Redis, MinIO", period: "2026", link: links.conform,
        bullets: ["**Tech Lead and PO** of an open-source (Apache-2.0) intelligent document-processing platform for BNDES Public Consultation No. 01/2025: native PDF extraction with OCR fallback, declarative JSON Schema rules and a **Maker-Checker harness** that validates LLM outputs, with an immutable audit trail."] },
      { name: "EdTech", stack: "Java/Spring Boot, React/TypeScript, PostgreSQL, Terraform, GCP", period: "Jun – Jul 2026", link: links.edtech,
        bullets: ["**PO and Tech Lead** of an academic platform in production (edtechacademic.com.br), with CI/CD and end-to-end, load, mutation and security tests."] },
      { name: "AI agents", stack: "Google ADK, Python, prompt engineering", period: "2026", link: links.agents,
        bullets: ["Google ADK agent that manages tasks through the Trello API; multi-agent pipeline for career triage; agent that estimates the carbon footprint of a trip by transport mode."] },
      { name: "Distributed elevator system", stack: "Python, Raspberry Pi, ESP32", period: "2026", link: links.elevators,
        bullets: ["Control of 3 elevators with interrupt-driven GPIO, position PID, UART/MODBUS RTU, TCP/IP and destination dispatch."] },
    ],
    skills: [
      { label: "AI/ML", value: "LLMs, RAG, embeddings, fine-tuning, agents (Google ADK), OCR, LLM evaluation, prompt engineering, Ollama" },
      { label: "Backend", value: "Python, FastAPI, Pydantic, Celery, Java/Spring Boot, Node.js", extra: { label: "Frontend", value: "TypeScript, React" } },
      { label: "Data and Infra", value: "PostgreSQL, Redis, MinIO, Docker, GitHub Actions, Terraform, GCP, Cloudflare" },
      { label: "Security", value: "CSP, bot protection, secret scanning (gitleaks), audit trails", extra: { label: "Other", value: "C, Rust" } },
    ],
    extras: [
      { label: "Languages", value: "Portuguese (native) · English (advanced, CIL Gama) · French (intermediate) · Spanish (basic)" },
      { label: "Certifications", value: "Rust AI Developer – Bootcamp Santander 2026 · Do Prompt ao Agente – CI&T" },
    ],
  },
};
