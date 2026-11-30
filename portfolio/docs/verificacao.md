# Verificação

Registro da última conferência da versão bilíngue (29/11/2026), feita sobre o build estático servido por `npm run preview`.

| Verificação | Resultado |
| --- | --- |
| `npm run lint` | Aprovado |
| `npm run typecheck` | Aprovado |
| `npm test` | Aprovado (README, PDFs PT/EN e conteúdo conferidos contra `content/`) |
| `npm run build` | Aprovado, 24 páginas estáticas |
| `npm run gen:cv` | Aprovado, texto, páginas e links dos PDFs conferidos |
| Home PT em 1440 px e EN em 375 px | Sem rolagem horizontal; hero, lista, faixas, borda curva e rodapé renderizados |
| Menu | `<dialog>` modal; Esc fecha e devolve o foco ao botão |
| Lighthouse | Não executado nesta versão |

## Limitações conhecidas

- O retrato tem 400 px de origem e fica ampliado no hero. Substitua por uma foto de pelo menos 1600 px com fundo removido em `public/portrait/`.
- [navegador.json](navegador.json) registra a auditoria automatizada da primeira versão em português, anterior à revisão bilíngue, e não cobre as rotas atuais.
