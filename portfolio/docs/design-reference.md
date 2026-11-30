# Referência visual e de interação

**Fato.** Inspeção de 29/11/2026 no Chromium 156.0.8078.4, com viewports de 1440 × 900 e 390 × 844 CSS px, escala de dispositivo 1 e esquema claro. A página respondeu HTTP 200 nas duas visitas. As medidas abaixo vêm de `getComputedStyle`, dos retângulos de layout e do domínio CSS do Chrome DevTools Protocol após o carregamento das fontes. [Site inspecionado](https://dennissnellenberg.com/)

## Composição e escala

| Elemento | 1440 × 900 | 390 × 844 |
| --- | --- | --- |
| Corpo, tamanho / entrelinha | 17,28 / 27,65 px | 16 / 25,6 px |
| Nome em movimento, tamanho / entrelinha | 216 / 216 px | 144 / 144 px |
| Ocupação visível da camada de texto do hero | 1440 × 900 px | 390 × 844 px |
| Descrição da ocupação, tamanho / entrelinha | 33,12 / 46,37 px | 24,8 / 34,72 px |
| Frase editorial após o hero, largura | 642 px | 350 px |
| Saudação do preloader, tamanho / entrelinha | 54 / 57,51 px | 39 / 41,54 px |
| Barra de navegação, altura | 91 px | 92 px |
| CTA circular da apresentação, diâmetro | 173 px | 144 px |
| Painel lateral de navegação | 540 × 900 px | 390 × 844 px |

**Fato.** A família computada foi Dennis Sans com fallback sans-serif e peso 450. No desktop, o retrato ocupa o centro, a localização fica à esquerda e a ocupação à direita. O nome atravessa a parte inferior da imagem. No mobile, o retrato ganha altura relativa, o texto de ocupação desce e o globo aparece perto da base. O cabeçalho troca os três links pelo controle de menu.

## Cor e movimento

| Uso observado | Valor computado ou declarado |
| --- | --- |
| Fundo do hero | `#999D9E` |
| Painel e rodapé | `#1C1D20` |
| Tela do preloader | `#141517` |
| Texto claro | `#FFFFFF` |
| Azul e azul escuro | `#455CE9` e `#334BD3` |
| Cinza claro | `#E9EAEB` |
| Escala de durações CSS | 300, 500, 700 e 900 ms |
| Curva associada a essa escala | `cubic-bezier(.7,0,.3,1)` |
| Transição do painel lateral e do fundo | 800 ms, `cubic-bezier(.7,0,.2,1)` |
| Burger em repouso | 400 ms, `cubic-bezier(.36,0,.66,0)` |
| Burger após rolar 900 px no viewport móvel | Diâmetro de 64 px, transição de transform em 400 ms, `cubic-bezier(.34,1.5,.64,1)` |

**Fato.** O tom mais escuro medido foi `#141517`. O handoff indicava `#141516` como valor a confirmar. As durações da tabela são propriedades CSS. A duração das sequências de JavaScript do preloader e a velocidade do marquee não foram aferidas.

## Aplicação ao portfólio de Pedro

**Inferência.** As proporções distintas entre desktop e mobile pedem enquadramentos próprios do retrato. Uma fonte aberta precisa ser ajustada nas duas larguras para que “Pedro Santos” tenha a escala visual pretendida. A remoção do fundo deve preservar os contornos do cabelo, dos óculos e do paletó.

**Fato.** O arquivo entregue é um JPEG RGB de 400 × 400 px, com fundo. Em `public/art/` existem as capas de Fatura Aberta e Conform.IA. Os quatro cases restantes são representados por ícones e elementos CSS no componente de arte da implementação anterior.

| Dependência proposta | Versão estável consultada em 29/11/2026 | Finalidade |
| --- | --- | --- |
| GSAP | [3.15.1](https://www.npmjs.com/package/gsap/v/3.15.1) | Coreografia e ScrollTrigger, incluído no pacote |
| Lenis | [1.3.29](https://www.npmjs.com/package/lenis/v/1.3.29) | Rolagem suave quando a preferência de movimento permitir |

A aplicação das novas interações depende da confirmação das dependências e dos materiais visuais prevista na primeira etapa do handoff.
