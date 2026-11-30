# Verificação

Última conferência: 29/11/2026, sobre o build estático (`npm run build`) servido por `npm run preview` em `127.0.0.1:4173`, ainda com `noindex`. Resultados individuais e medianas estão em [auditoria.json](auditoria.json). Tudo é **emulação ou automação em navegador**, não dispositivo real.

## Comandos

| Verificação | Resultado |
| --- | --- |
| `npm run lint` | Aprovado |
| `npm run typecheck` | Aprovado |
| `npm test` | Aprovado, 5 testes (conteúdo, README, PDFs, demonstrações e pilares) |
| `npm run build` | Aprovado, 24 páginas estáticas |
| `python scripts/export-cv.py --check` | Aprovado |

## Lighthouse 13.6.0 (Chromium 156, 3 execuções frias por rota e perfil, medianas)

Throttling simulado (padrão do Lighthouse):

| Rota e perfil | Performance | Acessibilidade | Boas práticas | SEO | LCP | CLS | TBT |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Home, desktop | 100 | 100 | 96 | 63* | 246 ms | 0 | 15 ms |
| Home, mobile | 94 | 100 | 100 | 63* | 2,41 s | 0 | 209 ms |
| Fatura Aberta, desktop | 100 | 100 | 100 | 63* | 225 ms | 0 | 49 ms |
| Fatura Aberta, mobile | 99 | 100 | 100 | 63* | 805 ms | 0 | 138 ms |

\* O único item reprovado em SEO é `is-crawlable`, causado pelo `noindex` da prévia. Num build com `PORTFOLIO_URL` definido (feito só para a auditoria), home, `/en/` e Conform.IA tiveram SEO 100.

Boas práticas 96 na home desktop (rodada anterior): `image-size-responsive`, porque o retrato tem 400 px de origem.

Throttling aplicado (`--throttling-method=devtools`, mobile): home 76 (LCP 1,76 s, TBT 1,1 s) e Fatura Aberta 70 (LCP 2,05 s, TBT 1,58 s). Nessa medição, outros programas mantinham a CPU em cerca de 46% de carga. Tarefas que não mudaram entre rodadas, como a hidratação do Next, levaram de 1,5 a 2 vezes mais tempo do que numa rodada anterior (Fatura Aberta 94, TBT 296 ms). Por isso, esses números refletem também a carga da máquina.

As capas dos cases passaram a ser geradas a partir dos dados de cada projeto (etapas, métrica, ano), sem imagens; as medianas mobile acima são posteriores a essa troca. A home mobile fica em 94, logo abaixo da meta de 95; o que sobra é sobretudo hidratação do framework e layout inicial. O INP de campo depende de tráfego real e está pendente.

## axe-core 4.14.1

22 rotas PT/EN em 1440×900 e 390×844, regras WCAG 2.0/2.1/2.2 A e AA e boas práticas: **0 violações**. Fica como "incompleto" o contraste de texto sobre o gradiente e a foto do hero, que o axe não calcula. Medido em pixels: 7,18:1 ou mais no header e 4,59:1 ou mais no texto do hero.

## Navegadores

| Verificação | Chromium 156 | Firefox 157 | WebKit 27.2 |
| --- | --- | --- | --- |
| Rotas sem overflow horizontal | 14 viewports (320×568 a 3840×2160) × 22 rotas | 390 e 1440 px × 22 rotas | 390 e 1440 px × 22 rotas |
| Erros de console | 0 | 0 | 0 |
| 404 real | Sim | Sim | Sim |
| Menu (abre, Esc fecha, foco volta) | Sim | Sim | Sim |
| Filtros de trabalhos e experimentos | Sim | Sim | Sim |
| Diagrama de arquitetura | Sim | Sim | Sim |
| Revelação de seções conclui | Sim | Sim | Sim |

Só no Chromium: 117 paradas de Tab, todas com foco visível. Sem JavaScript, H1, cases, filtros e etapas da arquitetura funcionam. Com `prefers-reduced-motion`, não há cortina, marquee, smooth scroll, revelação nem barra de progresso.

## Peso inicial (gzip, navegadores modernos)

JS 140,6 KiB; CSS 6,8 KiB (home) e 9,5 KiB (case); fonte 43,8 KiB. GSAP e Lenis (≈ 46 KiB) carregam depois do `load`, em tarefas curtas, acima da meta de 40 KiB para motion. Isso foi aceito como custo do estilo de referência.

## Animações e desempenho (30/11/2026)

Medido em Chromium 156 com a CPU 4× mais lenta e renderização por software, sobre o build com prefixo. Compare as linhas entre si; os valores absolutos num aparelho real são melhores. Mediana de 3 execuções. Scripts: `scripts/bench-scroll.py` e `scripts/bench-pointer.py`.

| Cenário | Quadro médio | p95 | Quadros > 50 ms | Rasterização | Quadros longos (LoAF) |
| --- | --- | --- | --- | --- | --- |
| Rolagem desktop, antes | 40,1 ms | 83,4 ms | 95 | 36,3 s | 77 |
| Rolagem desktop, depois | 16,7 ms | 16,8 ms | 0 | 1,0 s | 0 |
| Rolagem mobile, depois | 16,7 ms | 16,7 ms | 0 | 0,4 s | 0 |
| Mouse (lista, cards, botão), antes | 21,8 ms | 50,0 ms | 15 | – | – |
| Mouse (lista, cards, botão), depois | 16,8 ms | 16,8 ms | 0 | – | – |

Causas encontradas (cada uma isolada por variante): a galeria de capas, a faixa do nome e o globo repintavam o hero a cada quadro, porque o grão com `mix-blend-mode` e o filtro CSS obrigavam o navegador a recompor tudo; a prévia que segue o cursor montava uma capa nova a cada linha e reiniciava uma transição CSS a cada movimento. O JS de movimento (GSAP e Lenis) pesava pouco.

O que mudou: camadas próprias (`will-change`) para galeria, curva, palavras e botões magnéticos apenas enquanto o movimento está ativo; `contain` na galeria e nas capas; grão do hero sem blend e filtro assado na foto; faixa e globo pausados fora da tela; laço do Lenis que dorme parado; taxa da faixa atualizada só quando muda; prévia com todas as capas montadas e movimento por interpolação.

## Pendências aceitas

- Motion acima da meta de 40 KiB.
- Leitor de tela e dispositivo físico não testados.
- Retrato de 400 px: substitua por uma foto de pelo menos 1600 px com fundo removido em `public/portrait/`.
- Site não publicado; a prévia continua `noindex`.
