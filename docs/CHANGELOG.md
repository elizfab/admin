# Changelog

Mudanças relevantes do Admin (Personal Platform). Formato próximo do
[Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/): cada entrada cita a
tarefa (`T-NNNN`) quando houver. No deploy, a seção `[Não publicado]` vira a data.

## [Não publicado]

### Adicionado

- ETAPA 02/03 (`todo.md`): Financeiro em abas **Dashboard | Transações | Construção**;
  Dashboard de Construção com as categorias (Lavanderia, Banheiro, Escritório);
  aba Construção com sub-grupos (Lavanderia, Residência, Sem categoria), cards de
  categoria com breadcrumb, grade de obras paginada de 12 com "Ver mais" e modal
  "Nova obra" com categorias; obra ganha `categoryIds` (catálogo único
  `OBRA_CATEGORIAS`/`OBRA_GRUPOS`); abas da obra: Dashboard · Fases · Serviços ·
  Pagamentos · Compras · Metas · Dados da obra.
- Time de agentes BMAD (`.agents/`, `.claude/agents/`, `AGENTS.md`, `CLAUDE.md`,
  `WIP.md`), registro de regras validadas por módulo (`docs/implementations/`) e
  economia de tokens com o Graphify (`docs/agents/`, `.graphifyignore`).
- T-0006: Danger em todo PR (`dangerfile.ts`, `.github/workflows/danger.yml`) e
  **PR automático** para a `develop` a cada push em `feature/*`
  (`.github/workflows/auto-pr.yml`); regra de branches única em `scripts/branch-rules.ts`.
- T-0005: `docs/CHANGELOG.md` (este arquivo) com o histórico das fases.
- T-0007: cards do Dashboard no banco (tabela `dashboard_module`), com botão "Novo card"
  e modal para cadastrar, editar e excluir; API `/api/v1/dashboard/modules`; os 3 cards
  atuais viram dados iniciais (migration para contas existentes, seed para contas novas).
- T-0008: Financeiro em abas **Transações | Obra** (FIN-R11).
- T-0009: "Voltar ao início" em `/finance`, `/finance/construction`, `/projects` e `/studies` (PLAT-R16).
- T-0010: cobertura de testes na CI: unitários + integração somados, ≥ 95% em todo arquivo
  novo/alterado e total sem queda (`npm run test:coverage`, `coverage:check`; PLAT-R17).
- T-0011: Prettier com formatação no pre-commit e conferência na CI (PLAT-R18).
- T-0016: **PR de release automático**: cada merge na `develop` abre (ou atualiza) o PR
  `develop → main` com a lista do que entra e o checklist de deploy (`release-pr.yml`).
- T-0018: `npm test` mostra a tabela de cobertura dos unitários (escopo em `jest.coverage-scope.mjs`).
- T-0023: **Nova obra** em modal, ao lado do Voltar, reutilizando o formulário e a action de
  obra (OBRA-R19).
- T-0022: obras da Construção em **grid** (1 / 2 / 3 / 6 por linha conforme a tela; OBRA-R18).
- T-0021: `FinanceLayout`, topo único das abas do Financeiro (FIN-R12); breakpoint `xl` (1280 px).
- T-0021/T-0022: testes de `TransactionForm` e `TransactionList` (de 0% para 100%) e dos ramos
  que faltavam em `transaction.service.ts`; cobertura total 46,52% → 55,55%.
- T-0019: testes do Header (`Header`, `ThemeToggle`, `useTheme`, `theme.utils`, `UserMenu`, `useSignOut`):
  de 0% para 100% de cobertura em `Header.tsx` e `UserMenu.tsx`.
- T-0025: Header com área reservada para filtro/logotipo, tema, notificações e menu de usuário
  com iniciais; Sidebar com recolhimento, links inferiores e páginas privadas de Ajuda e Configurações.
- T-0026: Construção com cards de grupo ativos, categoria Residência no catálogo, botão Nova obra
  na barra superior, modal remodelado com Dialog Radix e cards de obras com progresso e valores derivados.
- T-0026: detalhe da obra com botão Editar obra ampliado, status ao lado do título, ícones nos
  indicadores, barra de progresso do cronograma e cores semânticas em Metas, Mão de obra e Materiais.
- T-0026: abas do detalhe da obra com ações em modais Radix para Fases, Serviços, Pagamentos,
  Compras, Metas, edição dos dados e novos ambientes; rotas `/new` e Server Actions preservadas.
- T-0026: Fases passou de chips para tabela com status/ambientes vindos dos serviços; Serviços
  recebeu cabeçalho numerado, descrição e tabela alinhados ao layout de referência.
- T-0027: **Portal Dev protegido** (Fase 08 / ADR-013): Route Handler `/portal/[[...path]]`
  entrega o build do Docusaurus de `.portal/` só depois de validar a sessão no banco;
  `scripts/fetch-portal.mjs` baixa a release `portal-build` no `vercel-build`
  (`PORTAL_DEV_TOKEN`) ou extrai `PORTAL_ARCHIVE` local; `/documentation` lista as seções
  e a versão publicada a partir do `portal-build.json`; proxy ganhou `/portal/:path*`;
  card Documentação do Dashboard passa a "Disponível" (migration + seed).
- Testes do `LoginForm` cobrindo alternância de senha e estado "Entrando…" (cobertura 100%).

### Alterado

- T-0007: os rótulos de status do card ("Disponível", "Aplicação externa", "Em breve") saem
  do `ModuleCard` e vão para `dashboardModuleStatusLabel` (tipos do módulo).
- T-0008: "Obra" e "Nova transação" saem do cabeçalho do Financeiro.
- T-0022: a área **"Obra" passa a se chamar "Construção"** (aba, título, categoria dos
  lançamentos, selo na lista, opção em Nova transação, mensagem de 409, ícone dos cards);
  cada item continua sendo uma **obra** ("Nova obra", "Ver na obra"). FIN-R08, FIN-R09,
  FIN-R11 e R12 alteradas. Rotas e código (`/finance/construction`, `CONSTRUCTION`) não mudam.
- T-0021: "Voltar" em `/finance/construction` leva ao Financeiro (`/finance`), não ao início
  (PLAT-R16 alterada).
- T-0020: GitHub Actions: os workflows que abrem PR não rodam mais Danger e CI (cada PR
  era validado duas vezes); o Danger não roda em edição de título/descrição; `workflow_call`
  removido da CI.
- T-0024: contexto dos agentes alinhado com a `develop` (regras R1–R17, área Construção,
  quadro `WIP.md`) e `.agents/tasks/` fora do grafo do Graphify.
- ETAPA 02/03: Transações saem de `/finance` para `/finance/transactions`
  (o `/finance` vira o Dashboard); "Configuração" da obra passa a "Dados da obra"
  e as Fases ganham aba própria; OBRA-R18 e OBRA-R19 alteradas (ver
  `docs/implementations/construction.md`).
- T-0019: Header reorganizado, um componente por pasta e cada responsabilidade num arquivo:
  `ThemeToggle/` (`theme.constants.ts`, `theme.types.ts`, `theme.utils.ts`, `useTheme.ts`,
  `ThemeToggle.tsx`) e `UserMenu/` (`UserMenu.tsx`, `UserMenu.types.ts`, `useSignOut.ts`), cada um
  com o seu SCSS; o `Header.module.scss` fica só com os estilos do Header. Sem mudança visual.
- T-0019: arquivos só de tipos (`*.types.ts`) saem da meta de cobertura, como as pastas `types/`.
- T-0025: o título "Painel administrativo" sai do Header; o avatar usa o token `--user-avatar-background`
  nos dois temas, e os links Ajuda/Configurações ficam no rodapé da Sidebar.
- T-0017: `ALTERACOES-2026-11-15.md` sai da raiz para
  `docs/setup/06-setup-deploy/registros/2026-11-15-identidade-visual-e-vercel.md`.
- T-0011: código inteiro formatado uma vez com o Prettier (commit `5ba40ff`, ignorado no blame).
- T-0006: fluxo de branches passa a aceitar **só** `feature/<slug>` → `develop` → `main`
  (`.agents/project-context.md`, seção 9). A CI ganhou o gatilho `workflow_call`.
- T-0005: a decisão do Portal Dev passa a ser a **ADR-013** (era "ADR-007", número já
  usado por "PostgreSQL + Prisma" no `ARCHITECTURE.md`).

### Removido

- T-0007: `src/modules/dashboard/data/modules.mock.ts` (os cards agora vêm do banco).

### Corrigido

- T-0021: trocar entre as abas do Financeiro deslocava o topo em 48 px (Voltar acima do título
  numa aba e abaixo na outra, containers diferentes); agora as duas usam o mesmo topo e a barra
  de rolagem tem espaço reservado.
- T-0020: validação duplicada nos PRs (3 execuções por push e 2 pedidos de aprovação).
- T-0005: `docs/decisions/ADR-006-autenticacao-better-auth.md` volta a conter o ADR-006
  (Better Auth), sobrescrito por engano em 18/11/2026.
- T-0005: URL de produção em `VERCEL-ENV.md` (`admin-elizabetefabri.vercel.app`).
- T-0005: exemplo de `graphify path` e nome de branch em `docs/agents/`.

## [2026-11-18] Financeiro → Obra (Fase 09)

### Adicionado

- Obras com fases, ambientes, serviços contratados, pagamentos, compras parceladas e
  metas; dashboard e evolução por fase; API REST e telas.
- Pagamento e parcela paga geram o lançamento "Obra" no Financeiro no mesmo
  `$transaction` (regras `OBRA-R01` a `OBRA-R17`).
- Importação da planilha da obra, E2E e acessibilidade.
- Guias do Portal Dev (Fase 07) e a decisão do Portal Dev protegido (hoje ADR-013).

## [2026-11-17] Financeiro (Fase 07)

### Adicionado

- Modelo `Transaction`, utilitários de dinheiro (centavos) e de mês, schemas, repositório,
  serviço, API REST, Server Actions e telas (regras `FIN-R01` a `FIN-R10`).
- Financeiro e Projetos na navegação e no dashboard.

## [2026-11-15] Identidade visual e guias da Vercel

### Adicionado

- Identidade visual na tela de login e favicon; README com status, stack e comandos; guias Vercel.

### Corrigido

- Domínio de preview para `admin-elizabetefabri.vercel.app`.

## [2026-11-14] Testes E2E, integração e deploy (Fases 05 e 06)

### Adicionado

- Playwright (autenticação, navegação, CRUD de projetos, isolamento entre usuárias, axe nos
  dois temas) e testes de integração contra o PostgreSQL real.
- Headers de segurança, validação de variáveis no build, preparo para a Vercel e CI no GitHub Actions.

### Corrigido

- Contraste de texto selecionado nos dois temas; `/projects` no `matcher` do proxy;
  detecção do erro P2002 em `isUniqueConstraintError`.

## [2026-11-13] Backend e Projetos (Fase 04)

### Adicionado

- Padrão de erros e respostas da API, repositório com isolamento por dona, serviço,
  endpoints REST, Server Actions e telas de Projetos; componentes `Button`, `AlertDialog`, `PageHeader`.

## [2026-11-12] Autenticação (Fase 03)

### Adicionado

- Better Auth (ADR-006): tabelas, rotas, seed da administradora, layout privado com sessão
  validada no servidor, login, logout, proxy e `/api/v1/me`.
- Paleta Dracula com temas claro/escuro e `ThemeToggle`.

## [2026-11-11] Fundação (Fases 00 a 02)

### Adicionado

- Next.js com TypeScript, ESLint e App Router; Sass com tokens; Radix UI e Lucide; layout
  privado; dashboard mockado; Jest.
- PostgreSQL local com Docker, Prisma 7, migration inicial, Prisma Client e health check.
