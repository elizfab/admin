/**
 * Baixa o pacote do Portal Dev (Docusaurus) e o extrai em .portal/.
 * Roda no `vercel-build`, ANTES do `next build`, e à mão no dev (`npm run portal:fetch`).
 *
 * De onde vem o pacote (o primeiro que existir):
 *   1. PORTAL_ARCHIVE     → caminho de um .tar.gz local (ex.: build do portal na sua máquina)
 *   2. PORTAL_DEV_TOKEN   → baixa o asset da release "portal-build" do repositório privado
 *   3. nenhum dos dois    → na Vercel, ERRO (deploy sem portal); fora dela, só avisa e segue
 *
 * Por que .portal/ e não public/? Tudo em public/ é servido SEM passar pela
 * validação de sessão. Em .portal/, só o Route Handler /portal entrega os
 * arquivos, e só depois de validar a sessão no banco.
 */
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { config } from "dotenv";

// No dev, lê PORTAL_ARCHIVE/PORTAL_DEV_TOKEN do .env.local (na Vercel o arquivo não existe).
config({ path: ".env.local", quiet: true });

const TARGET = ".portal";
const REPO = process.env.PORTAL_DEV_REPO ?? "elizfab/portal-dev";
const TAG = process.env.PORTAL_RELEASE_TAG ?? "portal-build";
const ASSET = "portal-build.tar.gz";
// Só muda nos testes (servidor falso); em produção é sempre a API do GitHub.
const API = process.env.PORTAL_GITHUB_API ?? "https://api.github.com";

function fail(message) {
    console.error(`✖ [portal] ${message}`);
    process.exit(1);
}

async function download(token) {
    const headers = {
        Authorization: `Bearer ${token}`,
        "X-GitHub-Api-Version": "2022-11-28",
    };

    const release = await fetch(`${API}/repos/${REPO}/releases/tags/${TAG}`, {
        headers: { ...headers, Accept: "application/vnd.github+json" },
    });

    if (!release.ok) {
        fail(
            `release "${TAG}" de ${REPO} respondeu ${release.status}. Token sem acesso ou release inexistente.`,
        );
    }

    const asset = (await release.json()).assets?.find((item) => item.name === ASSET);

    if (!asset) fail(`a release "${TAG}" não tem o arquivo ${ASSET}.`);

    // Accept octet-stream = o arquivo em si. O GitHub redireciona para um link
    // temporário; o fetch segue o redirecionamento e NÃO reenvia o token para outro domínio.
    const file = await fetch(asset.url, {
        headers: { ...headers, Accept: "application/octet-stream" },
    });

    if (!file.ok) fail(`download do pacote respondeu ${file.status}.`);

    const archive = join(tmpdir(), `${ASSET}-${Date.now()}`);
    writeFileSync(archive, Buffer.from(await file.arrayBuffer()));

    return archive;
}

async function main() {
    const token = process.env.PORTAL_DEV_TOKEN;
    let archive = process.env.PORTAL_ARCHIVE;

    if (!archive && !token) {
        if (process.env.VERCEL) {
            fail("PORTAL_DEV_TOKEN não definida na Vercel. Cadastre-a (Fase 08, passo 06).");
        }

        console.warn(
            "⚠ [portal] sem PORTAL_ARCHIVE nem PORTAL_DEV_TOKEN: o portal não será publicado neste ambiente.",
        );
        return;
    }

    if (!archive) archive = await download(token);
    if (!existsSync(archive)) fail(`arquivo não encontrado: ${archive}`);

    rmSync(TARGET, { recursive: true, force: true });
    mkdirSync(TARGET, { recursive: true });
    // execFile (sem shell): o caminho é passado como argumento, nunca interpretado.
    execFileSync("tar", ["-xzf", archive, "-C", TARGET], { stdio: "inherit" });

    if (!existsSync(join(TARGET, "index.html"))) {
        fail("o pacote não tem index.html na raiz. Ele foi gerado com `npm run build:admin`?");
    }

    console.log(`✔ [portal] publicado em ${TARGET}/`);
}

await main();
