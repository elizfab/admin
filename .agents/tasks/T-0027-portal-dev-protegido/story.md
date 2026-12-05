# T-0027 — Portal Dev protegido em /portal (Fase 08 / ADR-013)

| Campo | Valor |
|---|---|
| Tipo | feature de plataforma (servir conteúdo protegido) |
| Módulos | Documentação (`/documentation`, `/portal/*`) + portal-dev (repo parceiro) |
| Tier | @coding-3 (auth/sessão, route handler, deploy) |
| Estado | Implementado (Admin passos 01–05 + portal-dev passos 01–02); passos 06–07 manuais pendentes |
| Criada em | 2026-12-05 |
| Branch | `feature/construcao-grupos-categorias` |

## Pedido

Implementar `docs/setup/07-novos-modulos/7.2-admin-portal-dev` (passos 01–05,
Admin: backend e frontend) e `7.3-portal-dev-docs/setup/04-integracao-admin`
(repo `011.dev-portal`: build para o Admin, CI/release e docs).

Passos 06–07 (token, deploy hook, deploy e desligar Pages) são manuais/de
configuração e ficam para a Liza.

## Escopo

- `scripts/fetch-portal.mjs`, `package.json` (`portal:fetch`, `vercel-build`),
  `.gitignore`, `eslint.config.mjs`, `.env.example`
- `src/lib/portal/portal-files.ts`, `src/app/portal/[[...path]]/route.ts`,
  `next.config.ts` (`outputFileTracingIncludes`), `src/proxy.ts` (matcher)
- `src/app/(private)/documentation/page.tsx` + `page.module.scss`,
  `src/modules/dashboard/defaults.ts` (card Documentação "Disponível")
- `tests/unit/lib/portal/portal-files.test.ts`, `tests/e2e/portal.spec.ts`,
  `tests/e2e/fixtures/portal/*`, `tests/e2e/support/e2e-env.ts` (`PORTAL_DIR`)
- portal-dev (`011.dev-portal`): `docusaurus.config.ts`, `package.json`,
  `scripts/write-build-info.mjs`, READMEs, `.github/workflows/deploy.yml`

## Notas

- A ADR já existe como **ADR-013** (a doc cita "ADR-007"; a numeração foi
  corrigida em T-0005). Passo 01 considerado cumprido.
- Cards do dashboard vivem no banco (T-0007): `defaults.ts` cobre contas novas;
  migration atualiza o status do card `documentation` das contas existentes.
