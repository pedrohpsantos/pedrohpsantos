const github = 'https://github.com';
const authorStatement = 'Declaração de Pedro Henrique Pereira Santos em 29/11/2026.';

// As versões fixam os documentos consultados. Os pilotos têm origem e escopo próprios.
const fatura = `${github}/grupo-8-residencia/Fatura-Aberta`;
const conform = `${github}/conformia-bndes/conformia-platform`;
const edtech = `${github}/pedrohpsantos/EdTech`;
const ailab = `${github}/Diogo-Olivv/AILAB-FACIAL`;
const evidencia = `${github}/evidencia-grupo/EvidencIA`;
const elevadores = `${github}/pedrohpsantos/trabalho1-fse`;

const versions = {
  fatura: '0bcc076431544113a08fbc3fb2ac18770931018b',
  conform: '533301ccf65430c57ba32e205a27d2c934dac02c',
  edtech: 'd6b44378923668dc32f0a0f96ed7a1e06db21117',
  ailab: 'e690c4af5e308dd2787155be715aa407ac0ee177',
  evidencia: '93144432ef1e4690489a4bb350d9ec77c282630f',
  elevadores: 'bf766b28accec35cc71b7269361a1c2aaf328ac0',
};

const portuguese = [
  {
    slug: 'fatura-aberta',
    title: 'Fatura Aberta',
    category: 'Energia · IA aplicada',
    summary: 'Verificador aberto e auditável de contas de luz residenciais do grupo B1 da Neoenergia Brasília. A partir de um PDF ou foto, o sistema confronta cada cobrança com a norma e a tarifa vigentes.',
    context: 'Residência Tecnológica em IA · energia',
    position: 'Tech Lead e gerente do projeto', team: '6 pessoas', year: '2026',
    filters: ['ai', 'backend'],
    stack: ['Python', 'FastAPI', 'OCR', 'LLMs', 'RAG', 'Docker'],
    role: 'Defini a arquitetura do monorepo e o contrato entre o motor e os agentes. Especifiquei a validação das respostas e o retorno a trechos da norma, conduzi sprints e organizei um backlog com mais de 50 issues. Trabalhamos com um harness de avaliação, pytest, Ruff, gitleaks no pre-commit e revisão obrigatória de PRs.',
    status: 'Validação local. Demonstração em Docker sob demanda, por custo de inferência.',
    repo: fatura,
    sections: [
      { title: 'O problema da conferência', body: 'Uma cobrança pode parecer estranha mesmo quando segue a tarifa aplicável. Conferir exige localizar o item na fatura, verificar os dados disponíveis e encontrar o dispositivo em vigor naquela data.' },
      { title: 'Da conta à regra', body: 'O monorepo reúne extração, RAG, motor de regras, agentes e API FastAPI. O pipeline combina OCR e LLM, recuperação de normas do setor e tabelas tarifárias oficiais versionadas. O motor recebe os campos estruturados e produz um parecer por item, com nível de evidência A, B ou C.' },
      { title: 'Quando a explicação falha', body: 'O auditor confronta afirmações e evidências antes da apresentação. Quando barra a redação, o fluxo recorre aos trechos recuperados. Na leitura de engenharia, essa escolha sacrifica fluidez em casos difíceis para que o leitor ainda possa consultar a fonte.' },
      { title: 'Condições da avaliação', body: 'Segundo o autor, a validação local reuniu 120 faturas sintéticas e 35 reais anonimizadas. Nos testes guiados com 12 avaliadores, o tempo médio de conferência passou de aproximadamente 14 minutos para menos de 45 segundos. Os 8,3% de retorno extrativo se referem somente aos casos limítrofes.' },
      { title: 'Limites e próximo passo', body: 'O diagrama acompanha a etapa que recebe os campos estruturados após a extração. O teste guiado caracteriza o grupo residencial estudado. Um próximo estudo poderia publicar o critério usado para definir um caso limítrofe e separar erros de leitura de divergências tarifárias.' },
    ],
    metrics: [
      { value: '< 45 s', label: 'Tempo médio de conferência no teste guiado, ante cerca de 14 min' },
      { value: '12', label: 'Avaliadores nos testes guiados' },
      { value: '8,3%', label: 'Casos limítrofes em que o sistema recorreu ao texto da norma' },
    ],
    flow: [
      { title: 'Conferir', body: 'O motor aplica regras aos dados estruturados da fatura e assinala itens que precisam de explicação.' },
      { title: 'Fundamentar', body: 'O Pesquisador recupera os dispositivos vigentes. O Analista Normativo redige com base nesses trechos.' },
      { title: 'Validar', body: 'O Auditor confere as afirmações. Uma resposta barrada dá lugar ao texto extraído da fonte.' },
      { title: 'Explicar', body: 'O Comunicador apresenta o resultado com as citações e o registro das etapas.' },
    ],
    sources: [
      { label: 'Arquitetura dos quatro agentes', url: `${fatura}/blob/${versions.fatura}/docs/arquitetura/agentes.md` },
      { label: 'Contrato dos dados da fatura', url: `${fatura}/blob/${versions.fatura}/packages/contratos/src/fa_contratos/fatura.py` },
    ],
    evidence: { version: versions.fatura, resultsOrigin: authorStatement, scope: 'Teste guiado local com faturas sintéticas e reais anonimizadas.', gap: 'Protocolo público com definição dos casos limítrofes e tempos por fatura.' },
  },
  {
    slug: 'conform-ia',
    title: 'Conform.IA',
    category: 'Compliance · Backend',
    summary: 'Plataforma open source de processamento inteligente de documentos criada para a Consulta Pública BNDES nº 01/2025. A análise de dossiês separa o envio de documentos, a leitura de PDFs e a revisão de decisões.',
    context: 'Consulta Pública BNDES nº 01/2025 · documentos',
    position: 'Tech Lead e Product Owner', year: '2026',
    filters: ['ai', 'backend'],
    stack: ['FastAPI', 'Celery', 'Redis', 'PostgreSQL', 'React'],
    role: 'Desenhei as filas assíncronas, modelei a trilha de auditoria e defini o fluxo Maker-Checker com a equipe. No PR #197, implementei restrições e triggers de banco para os registros de auditoria.',
    status: 'Piloto interno com dados sintéticos. Ambiente de demonstração reproduzível com Docker Compose.',
    repo: conform,
    sections: [
      { title: 'PDFs que pedem leituras diferentes', body: 'O mesmo dossiê pode conter páginas com texto selecionável e páginas digitalizadas. O pipeline tenta aproveitar o texto nativo e recorre ao OCR por página. Um problema de extração fica registrado para a revisão.' },
      { title: 'Duas leituras da mesma evidência', body: 'Nas regras híbridas, o Maker propõe uma decisão acompanhada de uma citação. O Checker recebe a proposta e o documento em uma segunda chamada. O fluxo exige que a citação exista no texto e pode encaminhar o caso a uma pessoa.' },
      { title: 'O custo da rastreabilidade', body: 'A leitura dos PDFs segue na fila depois do envio. O histórico usa registros por acréscimo e triggers no PostgreSQL. Na leitura de engenharia, essas escolhas facilitam reconstituir decisões, mas exigem acompanhar a fila e os privilégios de administração do banco.' },
      { title: 'O que se mediu no piloto', body: 'Segundo o autor, os 450 dossiês sintéticos tinham em média 18 páginas. O processamento assíncrono levou 22 segundos em média e atingiu 41 segundos no percentil 95. Entre os casos classificados como ambíguos, 19% chegaram à revisão humana.' },
      { title: 'Limites e próximo passo', body: 'O piloto interno caracteriza o conjunto sintético avaliado. Uma repetição com perfis distintos de digitalização e volume de fila permitiria distinguir o custo do OCR do tempo de espera por um worker.' },
    ],
    metrics: [
      { value: '450', label: 'Dossiês sintéticos no piloto interno, com 18 páginas em média' },
      { value: '22 s', label: 'Tempo médio de processamento assíncrono no piloto' },
      { value: '41 s', label: 'Percentil 95 do tempo de processamento no mesmo piloto' },
      { value: '19%', label: 'Proporção dos casos ambíguos encaminhada à revisão humana' },
    ],
    flow: [
      { title: 'Receber', body: 'A API recebe o documento e encaminha o trabalho para processamento assíncrono.' },
      { title: 'Extrair', body: 'O worker lê cada página do PDF e aciona OCR quando o texto nativo é insuficiente.' },
      { title: 'Conferir', body: 'As regras híbridas passam por Maker e Checker. Falhas de validação podem exigir revisão humana.' },
      { title: 'Registrar', body: 'A trilha no PostgreSQL preserva os registros que permitem acompanhar a decisão.' },
    ],
    sources: [
      { label: 'Minha contribuição no PR #197', url: `${conform}/pull/197` },
      { label: 'Decisão e revisão no Maker-Checker', url: `${conform}/blob/${versions.conform}/docs/engineering/maker-checker.md` },
      { label: 'Extração e OCR por página', url: `${conform}/blob/${versions.conform}/docs/engineering/idp-pipeline.md` },
    ],
    evidence: { version: versions.conform, resultsOrigin: authorStatement, scope: 'Piloto interno com dossiês sintéticos.', gap: 'Distribuição de latência por etapa, carga de fila e tipo de PDF.' },
  },
  {
    slug: 'edtech',
    title: 'EdTech',
    category: 'Pesquisa · Qualidade de software',
    context: 'Laboratórios e grupos de pesquisa universitários',
    position: 'Product Owner e Tech Lead', year: '2026',
    filters: ['backend'],
    summary: 'Um repositório acadêmico acompanha artigos e conjuntos de dados do rascunho à revisão. O desafio é dar a pesquisadores, orientadores e auditores acesso adequado a cada etapa.',
    stack: ['Java', 'Spring Boot', 'React', 'TypeScript', 'PostgreSQL', 'Terraform', 'GCP'],
    role: 'Modelei o domínio, estruturei os primeiros módulos Terraform na GCP e desenhei a estratégia de testes das jornadas da plataforma.',
    status: 'Site público disponível em edtechacademic.com.br. Os indicadores de uso referem-se ao piloto acadêmico.',
    repo: edtech,
    sections: [
      { title: 'O que acontece antes da publicação', body: 'Uma submissão precisa circular dentro do grupo de pesquisa enquanto o rascunho ainda é reservado. A equipe organizou papéis e etapas de revisão para relacionar cada alteração ao documento e ao perfil responsável.' },
      { title: 'Domínio, infraestrutura e testes', body: 'React e TypeScript acompanham a jornada de cada perfil. A API Spring Boot concentra regras e persistência no PostgreSQL. Os módulos Terraform descrevem a GCP. O projeto adota CI/CD e testes de ponta a ponta, carga, mutação e segurança.' },
      { title: 'Quanto testar em cada camada', body: 'Na leitura de engenharia, testes de domínio dão retorno rápido sobre regras, enquanto fluxos de navegador percorrem integrações que um teste isolado deixa de fora. O teste de mutação acrescenta outra pergunta: quais modificações no código os testes conseguem detectar?' },
      { title: 'Um semestre de uso', body: 'Segundo o autor, o piloto reuniu dois grupos de pesquisa da UnB, cerca de 38 usuários ativos e aproximadamente 620 documentos e datasets catalogados ao longo de um semestre.' },
      { title: 'Um retrato da qualidade', body: 'Na execução de CI de outubro de 2026 relatada pelo autor, passaram 142 testes unitários e de integração com JUnit e 18 fluxos de ponta a ponta com Playwright. A cobertura de linhas do backend foi de 84%, e o PITest registrou mutation score de 71% no módulo core.' },
      { title: 'Limites e próximo passo', body: 'Os indicadores de uso descrevem o semestre do piloto, e os de qualidade registram uma execução específica da CI. Uma próxima avaliação poderia repetir o protocolo na versão implantada e vincular cada indicador ao seu relatório.' },
    ],
    metrics: [
      { value: '≈ 38', label: 'Usuários ativos durante um semestre de piloto em dois grupos da UnB' },
      { value: '≈ 620', label: 'Documentos e conjuntos de dados catalogados durante o piloto' },
      { value: '18', label: 'Fluxos Playwright aprovados na execução de CI de outubro de 2026, segundo o autor' },
    ],
    flow: [
      { title: 'Submeter', body: 'O pesquisador prepara o artigo ou conjunto de dados na interface web.' },
      { title: 'Revisar', body: 'O orientador acompanha a submissão conforme as permissões e as regras do domínio.' },
      { title: 'Catalogar', body: 'A plataforma mantém os registros do acervo e o histórico para consulta e auditoria.' },
    ],
    sources: [
      { label: 'Acessar EdTech Academic', url: 'https://edtechacademic.com.br/' },
      { label: 'Arquitetura da plataforma acadêmica', url: `${edtech}/blob/${versions.edtech}/README.md` },
      { label: 'Infraestrutura como código', url: `${edtech}/blob/${versions.edtech}/infra/README.md` },
      { label: 'Organização dos testes', url: `${edtech}/blob/${versions.edtech}/tests/README.md` },
    ],
    evidence: { version: versions.edtech, resultsOrigin: authorStatement, scope: 'Uso histórico em um semestre; resultados de qualidade relativos à CI de outubro de 2026.', gap: 'Link permanente para o run da CI associado aos indicadores informados.' },
  },
  {
    slug: 'ailab-facial',
    title: 'AILAB-FACIAL',
    category: 'Biometria · Segurança aplicada',
    context: 'Makerspace universitário · rede interna',
    position: 'Co-criador', year: '2026',
    filters: ['ai', 'systems'],
    summary: 'Um totem registra presenças em um makerspace universitário. A identidade do dispositivo, a autenticação do painel e os limites da avaliação biométrica fazem parte do mesmo problema.',
    stack: ['Expo', 'React Native', 'FastAPI', 'React', 'PostgreSQL', 'pgvector'],
    role: 'Como co-criador, atuei no reforço de segurança, na integração contínua, nas releases mobile e nas migrações de produção. O PR #113 documenta minha contribuição para o tratamento de credenciais no frontend. Também revisei o pareamento e a identidade dos totens.',
    status: 'Piloto fechado na rede interna do makerspace. O acesso à experiência biométrica é restrito.',
    repo: ailab,
    sections: [
      { title: 'Identificar o dispositivo e a pessoa', body: 'O totem captura a interação na entrada do makerspace. A API verifica a identidade do dispositivo e o desafio da sessão antes da comparação biométrica. O tutor acompanha as informações em um painel com autenticação própria.' },
      { title: 'Segurança e qualidade', body: 'A equipe usou pgvector para busca, detecção de ataques de apresentação, controle por linha (RLS) conforme o papel e fluxos voltados à LGPD. O projeto documenta mais de 300 testes e CI com CodeQL e gitleaks. O PR #113 registra a correção da autenticação e do tratamento de credenciais no frontend.' },
      { title: 'Escolher um limiar', body: 'O limiar de similaridade define quanta proximidade basta para aceitar uma comparação. Na leitura de engenharia, é preciso acompanhar em separado quem é aceito indevidamente e quem é recusado indevidamente ao examinar esse limiar.' },
      { title: 'Condições do piloto', body: 'Segundo o autor, 42 voluntários participaram e houve cerca de 1.100 presenças em seis semanas. Na avaliação controlada, com limiar de similaridade cosseno de 0,62, a taxa de falsa aceitação (FAR) foi de 0,4% e a de falsa rejeição (FRR), de 3,2%. A latência média ponta a ponta em rede local foi de 680 ms.' },
      { title: 'Limites e próximo passo', body: 'Os resultados caracterizam aquele ambiente e o limiar escolhido. Para comparar outros limiares, um estudo posterior precisaria relatar o número de tentativas genuínas e impostoras, preservando a privacidade de quem participou.' },
    ],
    metrics: [
      { value: '0,4%', label: 'Falsa aceitação em avaliação controlada com limiar cosseno de 0,62' },
      { value: '3,2%', label: 'Falsa rejeição na mesma avaliação controlada e no mesmo limiar' },
      { value: '680 ms', label: 'Latência média ponta a ponta em rede local' },
    ],
    flow: [
      { title: 'Capturar', body: 'O aplicativo Expo no totem inicia a sessão e envia os quadros capturados.' },
      { title: 'Identificar', body: 'A API valida a identidade do totem, verifica o desafio e compara os vetores biométricos no banco.' },
      { title: 'Acompanhar', body: 'O registro de presença fica disponível no painel do tutor conforme as permissões de acesso.' },
    ],
    sources: [
      { label: 'Minha contribuição no PR #113', url: `${ailab}/pull/113` },
      { label: 'Arquitetura do totem e do painel', url: `${ailab}/blob/${versions.ailab}/docs/explanation/architecture.md` },
      { label: 'Pipeline biométrico documentado', url: `${ailab}/blob/${versions.ailab}/docs/explanation/biometric-pipeline.md` },
    ],
    evidence: { version: versions.ailab, resultsOrigin: authorStatement, scope: 'Avaliação controlada no limiar cosseno de 0,62; latência na rede local.', gap: 'Contagens das tentativas genuínas e impostoras usadas nos cálculos biométricos.' },
  },
  {
    slug: 'evidencia',
    title: 'EvidencIA',
    category: 'Informação · IA aplicada',
    context: 'Residência Tecnológica em IA · investigação de fontes',
    position: 'Product Owner', team: '5 pessoas', year: '2026',
    filters: ['ai'],
    summary: 'Uma extensão para YouTube recorta alegações de uma legenda e procura checagens já publicadas. O leitor pode abrir a fonte e examinar o que ela diz sobre cada alegação.',
    stack: ['Manifest V3', 'Preact', 'TypeScript', 'FastAPI', 'Qwen', 'Ollama', 'Google Fact Check Tools API'],
    role: 'Priorizei o backlog de uma equipe de cinco. Abrimos e concluímos 20 issues, e revisei 10 PRs. Separei a recuperação factual do experimento de classificação linguística e revisei a metodologia de avaliação.',
    status: 'Extensão para instalação local no Chrome. Backend de demonstração sob demanda.',
    repo: evidencia,
    sections: [
      { title: 'Investigar uma fala', body: 'Uma legenda pode misturar opiniões, perguntas e afirmações verificáveis. A extensão seleciona as alegações e apresenta fontes por trecho, de modo que o leitor consiga inspecionar cada correspondência.' },
      { title: 'Duas perguntas de pesquisa', body: 'A arquitetura prioriza evidências com RAG durante a inferência: Qwen via Ollama extrai alegações e a Google Fact Check Tools API recupera checagens publicadas. Em um experimento separado, uma regressão logística calibrada aprendeu padrões linguísticos de notícias no corpus Fake.br.' },
      { title: 'O custo de depender das fontes', body: 'Na leitura de engenharia, exibir a checagem preserva o contexto e torna a investigação verificável. A cobertura depende do que já foi publicado: alegações novas ou formuladas de outra maneira podem ficar sem correspondência suficiente.' },
      { title: 'Recuperação no teste fechado', body: 'Segundo o autor, participaram 18 avaliadores acadêmicos. A recuperação das checagens publicadas levou, em média, 2,4 segundos. O tempo cobre essa etapa específica da interação.' },
      { title: 'Classificação no Fake.br', body: 'O relatório registra macro-F1 de 0,9347 e acurácia de 93,47% na classificação linguística de 1.088 notícias do teste. O perfil do LinkedIn arredonda esses valores para macro-F1 de 0,93 e acurácia de 93,5%. Avaliar a recuperação em vídeos exigiria um conjunto anotado de alegações e fontes.' },
    ],
    metrics: [
      { value: '2,4 s', label: 'Tempo médio de recuperação de checagens no teste fechado, segundo o autor' },
      { value: '18', label: 'Avaliadores acadêmicos participantes do teste fechado de recuperação' },
    ],
    flow: [
      { title: 'Isolar', body: 'A extensão lê a legenda disponível e identifica alegações verificáveis.' },
      { title: 'Buscar', body: 'O backend procura checagens já publicadas para a alegação selecionada.' },
      { title: 'Investigar', body: 'A interface apresenta a correspondência, seu estado e o link para a fonte original.' },
    ],
    sources: [
      { label: 'Fluxo de investigação da extensão', url: `${evidencia}/blob/${versions.evidencia}/README.md` },
      { label: 'Relatório do experimento Fake.br', url: `${evidencia}/blob/${versions.evidencia}/experiments/fakebr/relatorio_tecnico.md` },
    ],
    evidence: { version: versions.evidencia, resultsOrigin: authorStatement + ' O experimento Fake.br tem relatório público independente.', scope: 'Tempo de recuperação no teste fechado e métricas de classificação linguística no corpus histórico.', gap: 'Número de consultas e protocolo de relevância do teste de recuperação.' },
  },
  {
    slug: 'elevadores',
    title: 'Elevadores',
    category: 'Sistemas conectados · Embarcados',
    context: 'Sistemas embarcados · bancada acadêmica',
    position: 'Desenvolvedor', team: 'Pedro e Carlos', year: '2026',
    filters: ['systems'],
    summary: 'Uma central distribui chamadas entre três cabines em uma bancada acadêmica. Cada controlador precisa continuar interpretando comandos e estados quando a comunicação se interrompe e retorna.',
    stack: ['Python', 'TCP/IP', 'MODBUS RTU adaptado', 'Raspberry Pi', 'ESP32', 'PID'],
    role: 'Implementei a comunicação TCP/IP entre central e cabines, o protocolo adaptado, a reconexão, o tratamento de falhas e os testes automatizados. Carlos cuidou do controle PID, da HAL/GPIO por interrupções e da calibração da bancada. Desenhamos juntos a arquitetura distribuída e o escalonamento.',
    status: 'Bancada física acadêmica com Raspberry Pi e simulador local.',
    repo: elevadores,
    sections: [
      { title: 'Uma central, três cabines', body: 'Para atender a uma chamada, a central precisa conciliar destino, estado das cabines e acesso aos periféricos. Cada controlador local responde pela sua cabine e comunica as mudanças de estado pela rede.' },
      { title: 'Onde entra o protocolo', body: 'A central e os controladores trocam mensagens JSON por TCP/IP. O barramento serial usa uma adaptação do MODBUS com CRC-16/ARC. Distinguir esses dois enlaces permite localizar em qual etapa uma mensagem deixou de chegar íntegra.' },
      { title: 'Concorrência no barramento', body: 'A implementação concentra o acesso à UART em um gerenciador com fila. Na leitura de engenharia, serializar esse acesso evita disputa pelo periférico e faz com que a prioridade dos comandos influencie o tempo de atendimento.' },
      { title: 'O que a bancada permite verificar', body: 'O repositório inclui o simulador, testes de protocolo de rede e integração com a central. Isso permite inspecionar o comportamento das mensagens antes de observar a calibração e o movimento na bancada física.' },
      { title: 'Limites e próximo passo', body: 'O escopo é acadêmico. Para caracterizar melhor a recuperação, uma próxima avaliação poderia medir o intervalo entre a perda da conexão e a primeira atualização de estado aceita, discriminando simulação e bancada.' },
    ],
    metrics: [],
    flow: [
      { title: 'Despachar', body: 'A central recebe o destino e atribui a chamada a uma cabine.' },
      { title: 'Comunicar', body: 'O canal TCP/IP leva estado e comandos entre os controladores. A central gerencia o acesso ao enlace serial.' },
      { title: 'Controlar', body: 'O controlador da cabine aciona os periféricos locais e devolve o estado necessário às próximas decisões.' },
    ],
    sources: [
      { label: 'Autores do projeto', url: `${elevadores}/blob/${versions.elevadores}/README.md#autores` },
      { label: 'Arquitetura da entrega final', url: `${elevadores}/blob/${versions.elevadores}/entrega_final/README.md` },
      { label: 'CRC-16/ARC da bancada', url: `${elevadores}/blob/${versions.elevadores}/entrega_final/elevador/modbus/crc.py` },
      { label: 'Testes do protocolo de rede', url: `${elevadores}/blob/${versions.elevadores}/entrega_final/tests/test_protocolo_rede.py` },
    ],
    evidence: { version: versions.elevadores, resultsOrigin: 'Implementação e testes no repositório. Atribuição da equipe segundo o autor.', scope: 'Bancada física acadêmica e simulador.', gap: 'Protocolo comparativo com tempos de recuperação em bancada e simulação.' },
  },
];

const authorStatementEn = 'Reported by Pedro Henrique Pereira Santos on 29 November 2026.';

const english = {
  'fatura-aberta': {
    title: 'Fatura Aberta',
    category: 'Energy · Applied AI',
    context: 'AI Technology Residency · energy',
    position: 'Tech Lead and Project Manager', team: '6 people', year: '2026',
    summary: 'An open, auditable checker for Neoenergia Brasília’s B1 residential electricity bills. Starting with a PDF or photo, it checks each charge against the regulation and tariff in force.',
    role: 'I designed the monorepo and the contract between the rules engine and the agents. I specified response validation and the fallback to regulatory excerpts, led sprint planning and organized a backlog of over 50 issues. Our workflow included an evaluation harness, pytest, Ruff, gitleaks in pre-commit and mandatory PR review.',
    status: 'Local validation. A Docker demonstration is available on request due to inference costs.',
    sections: [
      {title: 'What does it take to check a bill?', body: 'A charge can look unusual even when the correct tariff was applied. To check it, the reviewer needs to identify the item, examine the available billing data and find the rule in force on that date.'},
      {title: 'From the bill to the rule', body: 'The monorepo contains extraction, RAG, the rules engine, agents and the FastAPI service. The pipeline combines OCR and an LLM with retrieval of electricity-sector regulations and versioned official tariff tables. The engine receives structured fields and produces an item-level assessment with an A, B or C evidence grade.'},
      {title: 'When an explanation fails validation', body: 'The auditor checks statements against the evidence before presenting them. If the draft fails, the system falls back to retrieved passages. The trade-off is a less fluent answer in difficult cases, with source material still available for the reader to examine.'},
      {title: 'Evaluation conditions', body: 'According to the author, local validation used 120 synthetic bills and 35 anonymized real bills. In guided tests with 12 evaluators, average checking time fell from about 14 minutes to under 45 seconds. Extractive fallback was used in 8.3% of the borderline cases.'},
      {title: 'Limits and next step', body: 'The diagram follows the stage that receives structured fields after extraction. The guided test describes the residential group studied. A future evaluation could publish the borderline-case criteria and distinguish reading errors from tariff discrepancies.'},
    ],
    metrics: [
      {value:'< 45 s',label:'Average checking time in the guided test, down from about 14 minutes'},
      {value:'12',label:'Evaluators in the guided tests'},
      {value:'8.3%',label:'Share of borderline cases that fell back to regulatory text'},
    ],
    flow: [
      {title:'Check',body:'The engine applies rules to the structured bill and flags items that need an explanation.'},
      {title:'Find evidence',body:'The Researcher retrieves the regulations in force. The Regulatory Analyst drafts statements grounded in those passages.'},
      {title:'Validate',body:'The Auditor checks each statement. A rejected draft falls back to an excerpt from the source.'},
      {title:'Explain',body:'The Communicator presents the result with citations and a record of the steps taken.'},
    ],
    sourceLabels: ['Four-agent architecture','Billing data contract'],
    evidence: {resultsOrigin:authorStatementEn,scope:'Local guided test with synthetic and anonymized real bills.',gap:'Public protocol defining borderline cases and per-bill checking times.'},
  },
  'conform-ia': {
    title: 'Conform.IA',
    category: 'Compliance · Backend',
    context: 'BNDES Public Consultation No. 01/2025 · documents',
    position: 'Tech Lead and Product Owner', year: '2026',
    summary: 'An open-source intelligent document processing platform built for BNDES Public Consultation No. 01/2025. The dossier workflow separates intake, PDF extraction and decision review.',
    role: 'I designed the asynchronous queues, modeled the audit trail and defined the Maker-Checker flow with the team. In PR #197 I implemented database constraints and triggers for audit records.',
    status: 'Internal pilot with synthetic data. The demonstration environment can be reproduced with Docker Compose.',
    sections: [
      {title:'Different pages need different readers',body:'A single dossier can contain selectable text and scanned pages. The pipeline first tries native text, then applies OCR by page. Extraction issues remain visible for review.'},
      {title:'Two readings of the evidence',body:'For hybrid rules, the Maker proposes a decision and a supporting quote. The Checker receives the document and the proposal in a second model call. The workflow checks whether the quote exists in the text and can refer the case to a human reviewer.'},
      {title:'The cost of traceability',body:'PDF processing continues in a queue after upload. The audit history uses append-only entries and PostgreSQL triggers. These choices help reconstruct decisions and require operators to monitor queue behavior and database administration privileges.'},
      {title:'What the pilot measured',body:'According to the author, 450 synthetic dossiers averaged 18 pages each. Asynchronous processing averaged 22 seconds, with a 95th percentile of 41 seconds. Of the cases identified as ambiguous, 19% went to human review.'},
      {title:'Limits and next step',body:'The internal pilot characterizes the synthetic collection used. A repeat evaluation varying scan quality and queue load could distinguish time spent on OCR from time waiting for a worker.'},
    ],
    metrics: [
      {value:'450',label:'Synthetic dossiers in the internal pilot, averaging 18 pages each'},
      {value:'22 s',label:'Mean asynchronous processing time during the pilot'},
      {value:'41 s',label:'95th percentile of processing time in the same pilot'},
      {value:'19%',label:'Share of ambiguous cases referred to human review'},
    ],
    flow: [
      {title:'Receive',body:'The API accepts the document and queues the processing work.'},
      {title:'Extract',body:'A worker reads each PDF page and applies OCR when native text is insufficient.'},
      {title:'Review',body:'Hybrid rules go through the Maker and Checker. Failed validations can require human review.'},
      {title:'Record',body:'The PostgreSQL audit trail preserves the records needed to trace the decision.'},
    ],
    sourceLabels:['My contribution in PR #197','Decision and review in Maker-Checker','Page-level extraction and OCR'],
    evidence:{resultsOrigin:authorStatementEn,scope:'Internal pilot using synthetic dossiers.',gap:'Latency by processing stage, queue load and PDF type.'},
  },
  edtech: {
    title:'EdTech',
    category:'Research · Software quality',
    context:'University labs and research groups',
    position:'Product Owner and Tech Lead',year:'2026',
    summary:'An academic repository follows articles and datasets from draft to review. Researchers, supervisors and auditors need the right level of access at each stage.',
    role:'I modeled the domain, structured the initial Terraform modules on Google Cloud and designed a testing strategy around the platform’s user journeys.',
    status:'The public website is available at edtechacademic.com.br. Usage figures refer to the academic pilot.',
    sections:[
      {title:'Before publication',body:'A submission needs to circulate within the research group while drafts are still private. The team organized roles and review stages so each change could be associated with a document and a responsible user.'},
      {title:'Domain, infrastructure and testing',body:'React and TypeScript support each role’s workflow. A Spring Boot API handles business rules and PostgreSQL persistence. Terraform modules describe the GCP infrastructure. The project uses CI/CD and end-to-end, load, mutation and security testing.'},
      {title:'Choosing which layer to test',body:'Domain tests give quick feedback on rules, while browser journeys cover interactions between components. Mutation testing asks a different question: which changes to the code can the tests actually detect?'},
      {title:'One semester of use',body:'According to the author, the one-semester pilot included two research groups at UnB, about 38 active users and roughly 620 documents and datasets cataloged.'},
      {title:'A quality snapshot',body:'In the October 2026 CI run reported by the author, 142 JUnit unit and integration tests and 18 Playwright end-to-end flows passed. Backend line coverage was 84%, and PITest reported a 71% mutation score for the core module.'},
      {title:'Limits and next step',body:'Usage figures describe the semester-long pilot. Quality figures describe a specific CI run. A future evaluation could repeat the protocol on the deployed version and link each figure to its run report.'},
    ],
    metrics:[
      {value:'≈ 38',label:'Active users during a one-semester pilot in two UnB research groups'},
      {value:'≈ 620',label:'Documents and datasets cataloged during the pilot'},
      {value:'18',label:'Playwright flows passed in the October 2026 CI run, as reported by the author'},
    ],
    flow:[
      {title:'Submit',body:'A researcher prepares an article or dataset through the web interface.'},
      {title:'Review',body:'A supervisor follows the submission under the permissions and rules for that role.'},
      {title:'Catalog',body:'The platform maintains catalog entries and the history used for lookup and auditing.'},
    ],
    sourceLabels:['Visit EdTech Academic','Academic platform architecture','Infrastructure as code','Test organization'],
    evidence:{resultsOrigin:authorStatementEn,scope:'Historical usage over one semester; quality results from the October 2026 CI run.',gap:'Permanent link to the CI run associated with the reported figures.'},
  },
  'ailab-facial': {
    title:'AILAB-FACIAL',
    category:'Biometrics · Applied security',
    context:'University makerspace · internal network',
    position:'Co-creator',year:'2026',
    summary:'A kiosk records attendance at a university makerspace. Device identity, dashboard authentication and the limits of biometric evaluation all influence how the system is used.',
    role:'As a co-creator, I worked on security hardening, continuous integration, mobile releases and production migrations. PR #113 documents my work on credential handling in the frontend. I also reviewed kiosk pairing and device identity.',
    status:'Closed pilot on the makerspace’s internal network. Access to the biometric experience is restricted.',
    sections:[
      {title:'Identifying the device and the person',body:'The kiosk captures the interaction at the entrance. Before comparing biometric records, the API verifies the kiosk’s identity and the session challenge. Tutors view attendance through a separately authenticated dashboard.'},
      {title:'Security and quality',body:'The team used pgvector for search, presentation-attack detection, role-based row-level security and workflows designed around Brazil’s LGPD. The project documents over 300 tests and a CI pipeline with CodeQL and gitleaks. PR #113 records changes to frontend authentication and credential handling.'},
      {title:'Choosing a threshold',body:'A similarity threshold sets the level of similarity needed to accept a comparison. Evaluating it requires measuring false acceptance and false rejection separately.'},
      {title:'Pilot conditions',body:'According to the author, 42 volunteers participated, with approximately 1,100 attendance records over six weeks. In the controlled evaluation at a cosine similarity threshold of 0.62, the false acceptance rate (FAR) was 0.4% and the false rejection rate (FRR) was 3.2%. End-to-end latency averaged 680 ms on the local network.'},
      {title:'Limits and next step',body:'The results characterize the conditions and threshold used. Comparing other thresholds would require reporting genuine and impostor attempt counts while protecting participants’ privacy.'},
    ],
    metrics:[
      {value:'0.4%',label:'False acceptance in a controlled evaluation at a cosine similarity threshold of 0.62'},
      {value:'3.2%',label:'False rejection in the same controlled evaluation at the same threshold'},
      {value:'680 ms',label:'Mean end-to-end latency on the local network'},
    ],
    flow:[
      {title:'Capture',body:'The Expo kiosk app starts a session and sends the captured frames.'},
      {title:'Identify',body:'The API validates the kiosk identity and challenge, then compares biometric vectors stored in the database.'},
      {title:'Monitor',body:'The attendance record becomes available in the tutor dashboard under the applicable permissions.'},
    ],
    sourceLabels:['My contribution in PR #113','Kiosk and dashboard architecture','Documented biometric pipeline'],
    evidence:{resultsOrigin:authorStatementEn,scope:'Controlled evaluation at a cosine threshold of 0.62; latency on the local network.',gap:'Number of genuine and impostor attempts used for the biometric rates.'},
  },
  evidencia: {
    title:'EvidencIA',
    category:'Information · Applied AI',
    context:'AI Technology Residency · source investigation',
    position:'Product Owner',team:'5 people',year:'2026',
    summary:'A YouTube extension extracts individual claims from captions and looks for published fact-checks. Readers can open the source and see what it says about each claim.',
    role:'I prioritized the backlog for a team of five. We opened and completed 20 issues, and I reviewed 10 PRs. I separated factual evidence retrieval from the linguistic classification experiment and reviewed its evaluation methods.',
    status:'Available for local installation in Chrome. A demonstration backend is available on request.',
    sections:[
      {title:'Investigating a statement',body:'Captions can mix opinions, questions and verifiable claims. The extension identifies claims and presents sources by passage, allowing readers to examine each match.'},
      {title:'Two research questions',body:'The evidence-first architecture uses RAG at inference time. Qwen via Ollama extracts claims, and the Google Fact Check Tools API retrieves published checks. In a separate experiment, a calibrated logistic regression learned linguistic patterns from news in the Fake.br corpus.'},
      {title:'Depending on published sources',body:'Displaying a fact-check preserves its context and makes the investigation open to scrutiny. Coverage depends on what has already been published: new or differently worded claims may lack a sufficiently relevant match.'},
      {title:'Retrieval in the closed test',body:'According to the author, 18 academic evaluators took part. Retrieving published checks took 2.4 seconds on average. The timing covers that retrieval stage.'},
      {title:'Classification on Fake.br',body:'The report records a macro-F1 of 0.9347 and 93.47% accuracy on the linguistic classification of 1,088 test news articles. The LinkedIn profile rounds these to 0.93 macro-F1 and 93.5% accuracy. Evaluating retrieval on videos would require annotated claims and relevant sources.'},
    ],
    metrics:[
      {value:'2.4 s',label:'Mean time to retrieve published checks in the closed test, as reported by the author'},
      {value:'18',label:'Academic evaluators who took part in the closed retrieval test'},
    ],
    flow:[
      {title:'Isolate',body:'The extension reads the available captions and identifies verifiable claims.'},
      {title:'Retrieve',body:'The backend looks for published fact-checks for the selected claim.'},
      {title:'Investigate',body:'The interface shows the match, its status and a link to the original source.'},
    ],
    sourceLabels:['Extension investigation workflow','Fake.br experiment report'],
    evidence:{resultsOrigin:authorStatementEn+' The separate Fake.br experiment has a public report.',scope:'Retrieval time in the closed test and linguistic classification metrics on a historical corpus.',gap:'Number of queries and the relevance protocol used in the retrieval test.'},
  },
  elevadores: {
    title:'Elevators',
    category:'Connected systems · Embedded systems',
    context:'Embedded systems · academic test bench',
    position:'Developer',team:'Pedro and Carlos',year:'2026',
    summary:'A central controller assigns calls to three elevator cars on an academic test bench. Each car controller must interpret commands and state again after a connection is lost and restored.',
    role:'I implemented the TCP/IP link between the central controller and the cars, the adapted protocol, reconnection, failure handling and automated tests. Carlos worked on PID control, interrupt-driven HAL/GPIO and test-bench calibration. We designed the distributed architecture and scheduling together.',
    status:'Academic Raspberry Pi test bench and local simulator.',
    sections:[
      {title:'One central controller, three cars',body:'To handle a call, the central controller coordinates the destination, car states and peripheral access. Each local controller handles its car and sends state changes over the network.'},
      {title:'Where the protocol fits',body:'The central controller and car controllers exchange JSON messages over TCP/IP. The serial bus uses an adaptation of MODBUS with CRC-16/ARC. Distinguishing these links makes it easier to identify where a message failed an integrity check.'},
      {title:'Concurrency on the bus',body:'The implementation puts UART access behind one manager with a queue. Serializing access prevents peripheral contention and makes command priority a factor in response time.'},
      {title:'What the bench can verify',body:'The repository includes a simulator, network protocol tests and central-controller integration tests. These let the team inspect message behavior before examining calibration and motion on the physical bench.'},
      {title:'Limits and next step',body:'The scope is academic. A future evaluation could time the interval from connection loss to the first accepted state update, reporting physical bench and simulator results separately.'},
    ],
    metrics:[],
    flow:[
      {title:'Dispatch',body:'The central controller receives the destination and assigns the call to a car.'},
      {title:'Communicate',body:'The TCP/IP link carries state and commands between controllers. The central controller manages access to the serial link.'},
      {title:'Control',body:'The car controller operates local peripherals and returns the state needed for subsequent decisions.'},
    ],
    sourceLabels:['Project authors','Final implementation architecture','Test-bench CRC-16/ARC','Network protocol tests'],
    evidence:{resultsOrigin:'Implementation and tests in the repository. Division of responsibilities reported by the author.',scope:'Physical academic test bench and simulator.',gap:'Comparative recovery timings on the bench and in the simulator.'},
  },
};

// One-line cards for the GitHub profile README (English). Each line restates facts already in this file.
const cards = {
  'fatura-aberta': { tagline: 'Auditable checker for residential electricity bills: OCR, RAG over sector regulations and a rules engine with versioned tariff tables.', highlight: '< 45 s average check in a local guided test (about 14 min before)' },
  'conform-ia': { tagline: 'Open-source document-compliance platform for BNDES Public Consultation 01/2025: async queues, Maker-Checker review and an append-only audit trail.', highlight: '450 synthetic dossiers in the internal pilot · p95 41 s' },
  edtech: { tagline: 'Academic research platform with Spring Boot, React and Terraform on GCP, tested end to end, under load, by mutation and for security.', highlight: '≈ 38 active users in a one-semester pilot' },
  'ailab-facial': { tagline: 'Face-recognition attendance kiosk for a university makerspace: pgvector, presentation-attack detection and role-based row-level security.', highlight: 'FAR 0.4% · FRR 3.2% at cosine 0.62 (controlled evaluation)' },
  evidencia: { tagline: 'Chrome extension (MV3) that splits YouTube captions into claims and retrieves published fact-checks, with a local LLM.', highlight: '93.5% accuracy · macro-F1 0.93 on Fake.br (linguistic classifier experiment)' },
  elevadores: { tagline: 'Distributed control of three elevator cars on Raspberry Pi and ESP32: TCP/IP, adapted MODBUS with CRC-16/ARC and reconnection.', highlight: 'Co-authored with Carlos on an academic test bench' },
};

// Same one-line cards in Portuguese, used by the Portuguese résumé.
const cardsPt = {
  'fatura-aberta': { tagline: 'Verificador auditável de contas de luz residenciais: OCR, RAG sobre normas do setor elétrico e motor de regras com tabelas tarifárias versionadas.', highlight: '< 45 s de conferência média em teste guiado local (cerca de 14 min antes)' },
  'conform-ia': { tagline: 'Plataforma open source de conformidade documental para a Consulta Pública BNDES nº 01/2025: filas assíncronas, revisão Maker-Checker e trilha de auditoria append-only.', highlight: '450 dossiês sintéticos no piloto interno · p95 de 41 s' },
  edtech: { tagline: 'Plataforma acadêmica de pesquisa com Spring Boot, React e Terraform na GCP, com testes E2E, de carga, de mutação e de segurança.', highlight: '≈ 38 usuários ativos em um semestre de piloto' },
  'ailab-facial': { tagline: 'Totem de presença por reconhecimento facial para um makerspace universitário: pgvector, detecção de ataque de apresentação e RLS por papel.', highlight: 'FAR 0,4% · FRR 3,2% no limiar cosseno de 0,62 (avaliação controlada)' },
  evidencia: { tagline: 'Extensão Chrome (MV3) que separa legendas do YouTube em alegações e busca checagens publicadas, com LLM local.', highlight: '93,5% de acurácia · macro-F1 0,93 no Fake.br (experimento de classificação linguística)' },
  elevadores: { tagline: 'Controle distribuído de três elevadores com Raspberry Pi e ESP32: TCP/IP, MODBUS adaptado com CRC-16/ARC e reconexão.', highlight: 'Coautoria com Carlos em bancada acadêmica' },
};

// Illustrations shown inside the evidence covers. A case without one keeps the data-only cover.
const art = {
  'fatura-aberta': '/art/receipt.svg',
  'conform-ia': '/art/conform.svg',
  edtech: '/art/edtech.svg',
  'ailab-facial': '/art/ailab-facial.svg',
  evidencia: '/art/evidencia.svg',
  elevadores: '/art/elevadores.svg',
};

// How each case can be seen today. It selects the call to action and never implies a public demo that does not exist.
// request: demo on request · local: reproducible locally · live: public site · closed: closed pilot · code: repository only.
const demos = {
  'fatura-aberta': { kind: 'request' },
  'conform-ia': { kind: 'local' },
  edtech: { kind: 'live', url: 'https://edtechacademic.com.br/' },
  'ailab-facial': { kind: 'closed' },
  evidencia: { kind: 'request' },
  elevadores: { kind: 'code' },
};

// Identity, source URLs and artwork are shared by both versions of a project.
export const cases = portuguese.map(({ slug, ...ptBase }) => {
  const pt = { ...ptBase, card: cardsPt[slug], art: art[slug] };
  const { sourceLabels, ...translation } = english[slug];
  const en = {
    ...translation,
    card: cards[slug],
    art: art[slug],
    stack: slug === 'elevadores' ? ['Python', 'TCP/IP', 'Adapted MODBUS RTU', 'Raspberry Pi', 'ESP32', 'PID'] : pt.stack,
    repo: pt.repo,
    sources: pt.sources.map(({ url }, index) => ({ label: sourceLabels[index], url })),
    evidence: { version: pt.evidence.version, ...translation.evidence },
    filters: pt.filters,
  };
  return { slug, demo: demos[slug], pt, en };
});

