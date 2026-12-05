# T-0026 — Construção: grupos, modal e cards financeiros

| Campo | Valor |
|---|---|
| Tipo | feature de UI e leitura derivada |
| Módulos | Financeiro → Construção |
| Tier | @coding-2 |
| Estado | Implementado, sem commit a pedido da Liza |
| Criada em | 2026-11-20 |
| Branch | `feature/construcao-grupos-categorias` |

## Implementação

- Tabs principais: estado ativo com `--tab-active-background` e borda superior de accent; fundo removido das abas inativas.
- Grupos: Lavanderia e Residência viraram cards com contagem; o ativo fica roxo; card Nova categoria incluído como espaço visual futuro.
- Catálogo: categoria `residencia` adicionada a `OBRA_CATEGORIAS`; schema Zod, action e serviço continuam recebendo `categoryIds` da fonte única.
- Listagem: grupo ativo filtra as obras por `hasSome`; o filtro/ordenação da tela não foi alterado.
- Cards: thumbnail, nome, datas, configurações, progresso, investimento, pago, falta pagar e Abrir obra em largura total.
- Backend: `listProjectCards` busca serviços, pagamentos, compras e parcelas; totais são calculados no serviço, sem gravar derivados.
- Modal: botão na barra superior; Dialog Radix preservado; formulário/action existentes reutilizados; visual alinhado ao screenshot.
- Detalhe: botão Editar obra maior no canto superior direito, status derivado ao lado do título,
  ícones `Landmark`, `CircleCheck`, `CircleAlert` e `CalendarDays`, `ProgressBar` acessível e
  painéis Metas/Mão de obra/Materiais com tokens semânticos.
- Abas de detalhe: wrapper `ConstructionFormDialog` com Radix para Fases, Serviços, Pagamentos,
  Compras, Metas, Editar dados e Adicionar ambiente; os formulários/actions existentes foram mantidos.
- Fases: chips substituídos por `DataTable` com número, nome, status derivado dos serviços,
  ambientes e ação; Serviços recebeu cabeçalho numerado e colunas da imagem de referência.
- Modais de formulário centralizados em todos os tamanhos de tela (ajuste posterior da Liza: o alinhamento à direita foi revertido).

## Validação

- `npm run typecheck`: verde.
- `npm run lint`: verde.
- `npm run format:check`: verde.
- Construção: 10 suítes, 95 testes verdes.
- Cobertura: 48 suítes, 383 testes verdes; `coverage:check` verde, todos os arquivos alterados do escopo em ≥95%.
- Graphify atualizado para 1.658 nós e 4.481 arestas.
- `npm run dev` usa `next dev --port 3001`; acesso local: `http://localhost:3001`.
- Validação final: 52 suítes e 388 testes verdes; cobertura por arquivo ≥95%.

## Handoff

### Handoff: @coding-2 → Liza (2026-11-20)

- Feito: reestruturação visual e dados derivados dos cards, nova categoria Residência, modal e documentação.
- Preservado: filtro/ordenação, autenticação, transações e alterações pré-existentes do usuário.
- Sem commit e sem pull.
- Não executado: E2E visual/manual em navegador; recomenda-se conferir os screenshots em claro/escuro antes do commit.
