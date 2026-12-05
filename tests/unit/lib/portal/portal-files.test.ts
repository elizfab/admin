/**
 * @jest-environment node
 */
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";

import {
    cacheControlFor,
    contentTypeFor,
    isSafeSegments,
    portalRoot,
    readPortalBuildInfo,
    resolvePortalFile,
} from "@/lib/portal/portal-files";

// Um "portal" de mentira numa pasta temporária, com a mesma forma do build do Docusaurus.
let root: string;

beforeAll(() => {
    root = mkdtempSync(path.join(tmpdir(), "portal-"));
    const files: Record<string, string> = {
        "index.html": "home",
        "docs/intro.html": "intro",
        "docs/backend/index.html": "backend",
        "assets/js/main.abc123.js": "js",
        "portal-build.json": JSON.stringify({
            commit: "abc1234",
            builtAt: "2026-11-17T20:00:00.000Z",
            sections: [],
        }),
    };

    for (const [file, content] of Object.entries(files)) {
        mkdirSync(path.dirname(path.join(root, file)), { recursive: true });
        writeFileSync(path.join(root, file), content);
    }

    // Arquivo FORA do portal: nenhum caminho pode chegar até ele.
    writeFileSync(path.join(root, "..", "segredo.txt"), "não pode vazar");
    process.env.PORTAL_DIR = root;
});

afterAll(() => {
    rmSync(root, { recursive: true, force: true });
    rmSync(path.join(root, "..", "segredo.txt"), { force: true });
    delete process.env.PORTAL_DIR;
});

describe("resolvePortalFile", () => {
    it.each([
        [[], "index.html"],
        [["docs", "intro"], "docs/intro.html"],
        [["docs", "backend"], "docs/backend/index.html"],
        [["assets", "js", "main.abc123.js"], "assets/js/main.abc123.js"],
    ])("%p → %s", async (segments, expected) => {
        await expect(resolvePortalFile(segments)).resolves.toMatchObject({
            relativePath: expected,
        });
    });

    it("devolve null para o que não existe", async () => {
        await expect(resolvePortalFile(["docs", "nao-existe"])).resolves.toBeNull();
    });

    it("não serve nada se PORTAL_DIR apontar para a raiz do sistema", async () => {
        // A trava `startsWith(root + sep)` impede que um caminho resolvido "suba"
        // para fora da pasta configurada (defesa em profundidade além dos segmentos).
        process.env.PORTAL_DIR = path.parse(root).root;
        await expect(resolvePortalFile([])).resolves.toBeNull();
        process.env.PORTAL_DIR = root;
    });

    it.each([
        [[".."]],
        [["..", "segredo.txt"]],
        [["docs", "..", "..", "segredo.txt"]],
        [["..%2f"]],
        [["a\\b"]],
    ])("bloqueia tentativa de sair da pasta: %p", async (segments) => {
        await expect(resolvePortalFile(segments)).resolves.toBeNull();
    });
});

describe("portalRoot", () => {
    it("usa .portal na raiz do projeto quando PORTAL_DIR não existe", () => {
        delete process.env.PORTAL_DIR;
        expect(portalRoot()).toBe(path.resolve(process.cwd(), ".portal"));
        process.env.PORTAL_DIR = root;
    });
});

describe("regras de segmento, tipo e cache", () => {
    it("isSafeSegments recusa '..', '.', vazio, barra invertida e byte nulo", () => {
        expect(isSafeSegments(["docs", "intro"])).toBe(true);
        for (const bad of ["..", ".", "", "a\\b", "a\0b", "a/b"]) {
            expect(isSafeSegments([bad])).toBe(false);
        }
    });

    it("contentTypeFor usa a extensão", () => {
        expect(contentTypeFor("docs/intro.html")).toBe("text/html; charset=utf-8");
        expect(contentTypeFor("assets/js/a.js")).toBe("text/javascript; charset=utf-8");
        expect(contentTypeFor("arquivo.desconhecido")).toBe("application/octet-stream");
    });

    it("cacheControlFor é sempre private (a CDN nunca guarda cópia)", () => {
        expect(cacheControlFor("assets/js/a.123.js")).toBe("private, max-age=31536000, immutable");
        expect(cacheControlFor("docs/intro.html")).toBe("private, no-cache");
        expect(cacheControlFor("img/logo.png")).toBe("private, max-age=3600");
    });
});

describe("readPortalBuildInfo", () => {
    it("lê o portal-build.json", async () => {
        await expect(readPortalBuildInfo()).resolves.toMatchObject({ commit: "abc1234" });
    });

    it("devolve null quando não há portal", async () => {
        process.env.PORTAL_DIR = path.join(root, "nao-existe");
        await expect(readPortalBuildInfo()).resolves.toBeNull();
        process.env.PORTAL_DIR = root;
    });
});
