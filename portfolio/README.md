# Portfólio de Pedro Henrique

Portfólio em português de Pedro Henrique Pereira Santos, estudante de Engenharia de Software na Universidade de Brasília. A home apresenta seis estudos de caso. Cada projeto tem uma página com decisões técnicas, contribuição individual, limites da avaliação e links para a implementação.

![Portfólio em uma tela de 1440 por 900 pixels](docs/home-desktop.png)

## Executar

Use Node.js 22.13 ou superior e npm. A partir da raiz do repositório:

```sh
cd portfolio
npm ci
npm run dev
```

O servidor de desenvolvimento abre em [localhost:3000](http://localhost:3000). Para conferir a exportação estática com a mesma navegação, compressão e página 404 usadas na auditoria:

```sh
npm run build
npm run preview
```

A prévia fica em [127.0.0.1:4173](http://127.0.0.1:4173/). Para escolher outra porta, execute `npm run preview -- 4180`.

## Estudos de caso

| Página | Questão de engenharia |
| --- | --- |
| `/projetos/fatura-aberta/` | Como explicar uma cobrança de energia e preservar a norma que sustenta a decisão? |
| `/projetos/conform-ia/` | Como processar dossiês em fila e reconstruir o histórico de uma revisão? |
| `/projetos/edtech/` | Como representar o ciclo de pesquisa e testar o que cada perfil pode fazer? |
| `/projetos/ailab-facial/` | Onde entram a autenticação e o pareamento dos dispositivos num piloto de presença? |
| `/projetos/evidencia/` | Como distinguir encontrar uma checagem publicada de classificar a linguagem de uma notícia? |
| `/projetos/elevadores/` | Como manter a comunicação entre central e cabines quando o enlace é interrompido? |

## Atualizar o conteúdo

- [cases.mjs](content/cases.mjs) reúne textos, etapas de arquitetura, resultados, contexto da medição, disponibilidade e fontes fixadas em commits. O campo interno `evidence.gap` registra a lacuna específica de cada projeto. Os dados históricos declarados pelo autor em 29 de novembro de 2026 têm essa atribuição junto aos resultados.
- [profile.mjs](content/profile.mjs) reúne formação, experiência e canais de contato. O [currículo público](public/Curriculo_Pedro_Henrique_Pereira_Santos.pdf) é uma edição de uma página baseada nos documentos fornecidos pelo autor.
- [page.tsx](app/page.tsx) contém a seleção editorial e os resumos curtos dos dois destaques. [Experiments.tsx](components/Experiments.tsx) define os experimentos e deriva os filtros das categorias cadastradas.
- A [página de case](app/projetos/%5Bslug%5D/page.tsx) gera HTML para cada slug. Em uma mudança de slug, revise também os links de competências e os links do README de perfil.
- A composição interativa da home usa o [desenho das três camadas](assets/hero.svg). As [capas](public/art/) são ilustrações vetoriais originais. O repositório inclui as licenças das [fontes locais](public/fonts/).

## Implementação

Next.js App Router, React, TypeScript estrito, Tailwind CSS, Lucide e Motion for React. O build gera a home, as seis rotas e a página 404 em `out/`. A navegação entre documentos usa links HTML. Imagens, fontes, currículo e conteúdo estão no próprio site.

O diagrama da home destaca a camada correspondente ao texto selecionado. Motion anima a troca de legenda. Nos cases, controles de rádio permitem explorar cada etapa com teclado, toque ou mouse. A transcrição permite ler o fluxo inteiro. A preferência de movimento reduzido é respeitada também durante a interação.

O CSS das rotas é incorporado ao HTML com a opção experimental `inlineCss` do Next.js. Se atualizar a versão do framework, repita as medições de transferência e de LCP. As imagens dos cards na home usam carregamento preguiçoso.

## Verificar e publicar

```sh
npm run lint
npm run typecheck
npm test
npm run build
```

O [relatório de verificação](docs/verificacao.md) registra medições individuais, medianas, matriz de telas e limites da auditoria. Consulte também a [captura móvel](docs/home-mobile.png) e o [exemplo de página de projeto](docs/fatura-aberta-desktop.png).

O site é publicado em [pedrohpsantos.github.io/pedrohpsantos](https://pedrohpsantos.github.io/pedrohpsantos/) pelo workflow [pages.yml](../.github/workflows/pages.yml) deste mesmo repositório: a cada push em `portfolio/` na `main` (ou manualmente, em Actions → Deploy portfolio), ele roda lint, typecheck e `npm run build` com `PORTFOLIO_URL=https://pedrohpsantos.github.io/pedrohpsantos` e publica `out/` no GitHub Pages. O caminho dessa URL vira o prefixo do site (`basePath`): links, imagens, fontes e metadados passam por `withBase` em [base.ts](lib/base.ts). Sem `PORTFOLIO_URL`, o build local fica na raiz e com `noindex`. Para conferir localmente o site com prefixo, faça o build com `PORTFOLIO_URL` e sirva com `PORTFOLIO_BASE_PATH=/pedrohpsantos npm run preview`. Currículos e README são gerados antes do commit (`npm run gen:docs` e `npm run gen:cv`), pois o CI não os recria.


## Desempenho das animações

`python scripts/bench-scroll.py desktop 3 base` e `python scripts/bench-pointer.py 3` (Playwright, Chromium) rolam a página e varrem a lista de projetos, os cards e os botões com a CPU 4× mais lenta, medindo o ritmo de quadros e o trace do Chromium. O primeiro argumento do scroll aceita `desktop` ou `mobile`; os testes de hipótese ficam no dicionário `CSS` do script. As camadas (`will-change`) só existem enquanto o movimento está ativo; o laço do Lenis dorme quando a página está parada; a faixa do nome e o globo pausam fora da tela. Resultados em [verificacao.md](docs/verificacao.md).
