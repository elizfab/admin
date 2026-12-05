# T-0025 — Header e Sidebar

| Campo | Valor |
|---|---|
| Tipo | feature de layout |
| Módulos | plataforma (Header, Sidebar, navegação privada) |
| Tier | @coding-2 |
| Estado | Implementado, sem commit a pedido da Liza |
| Criada em | 2026-11-20 |
| Branch | `feature/construcao-grupos-categorias` |

## Pedido

- Remover o título "Painel administrativo" do Header, mantendo uma área reservada.
- Manter o tema e adicionar o sino de notificações simuladas.
- Mostrar iniciais, nome e tipo de usuário no menu da conta, sem borda nem ícone de usuário.
- Criar as páginas privadas de Ajuda e Configurações no rodapé da Sidebar.
- Permitir recolher e expandir a Sidebar com comportamento responsivo.
- Preservar as cores existentes e registrar os tokens/documentação.

## Implementação

- Header: área reservada, `Bell` com `aria-label`, tema preservado e UserMenu com avatar de duas iniciais.
- Tema: `--user-avatar-background` e `--user-avatar-text` adicionados aos dois temas; o valor do avatar segue `#6e5bef` por token.
- Sidebar: navegação principal e secundária separadas; links inferiores usam `SidebarNavItem`; toggle com estado local e `aria-expanded`.
- Rotas: `/help` e `/settings` criadas como estados vazios usando `BackLink` e `EmptyState`.
- Documentação: `docs/CHANGELOG.md`, `docs/implementations/platform.md` e `WIP.md` atualizados.

## Testes

- Baseline antes da mudança: 7 suítes, 25 testes verdes.
- Após a mudança: 7 suítes, 27 testes verdes.
- `npm run typecheck`: verde.

## Handoff

### Handoff: @coding-2 → Liza (2026-11-20)

- Feito: Header, UserMenu, Sidebar, rotas `/help` e `/settings`, testes e documentação.
- Preservado: alterações existentes em `navigation.ts`, `_dark.scss` e a imagem não relacionada.
- Sem commit e sem push, conforme solicitado.
- Próximo passo: revisar o diff visualmente e executar o gate completo antes de comitar.
