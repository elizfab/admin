import { readFile, stat } from "node:fs/promises";
import path from "node:path";

/**
 * Arquivos do Portal Dev (build do Docusaurus) guardados em .portal/.
 * Este arquivo só decide QUAL arquivo entregar e COMO (tipo e cache);
 * QUEM pode receber é decidido no Route Handler (sessão).
 */

/** Pasta do build. PORTAL_DIR existe para os testes E2E usarem um portal falso. */
export function portalRoot() {
    return path.resolve(process.cwd(), process.env.PORTAL_DIR ?? ".portal");
}

const CONTENT_TYPES: Record<string, string> = {
    ".html": "text/html; charset=utf-8",
    ".js": "text/javascript; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".json": "application/json; charset=utf-8",
    ".xml": "application/xml; charset=utf-8",
    ".txt": "text/plain; charset=utf-8",
    ".svg": "image/svg+xml",
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".gif": "image/gif",
    ".webp": "image/webp",
    ".ico": "image/x-icon",
    ".woff": "font/woff",
    ".woff2": "font/woff2",
    ".map": "application/json; charset=utf-8",
};

export function contentTypeFor(filePath: string) {
    return CONTENT_TYPES[path.extname(filePath).toLowerCase()] ?? "application/octet-stream";
}

/**
 * "private" em TODOS os casos: a CDN da Vercel nunca guarda uma cópia
 * (senão ela entregaria o conteúdo protegido sem perguntar pela sessão).
 * - assets/ do Docusaurus têm hash no nome → o navegador guarda por 1 ano.
 * - HTML e JSON mudam a cada publicação → o navegador sempre revalida.
 */
export function cacheControlFor(relativePath: string) {
    if (relativePath.startsWith("assets/")) return "private, max-age=31536000, immutable";
    if (/\.(html|json)$/.test(relativePath)) return "private, no-cache";
    return "private, max-age=3600";
}

/** Segmentos da URL seguros: nada de "..", "." , vazio, barra invertida ou byte nulo. */
export function isSafeSegments(segments: string[]) {
    return segments.every(
        (segment) =>
            segment !== "" &&
            segment !== "." &&
            segment !== ".." &&
            !segment.includes("\\") &&
            !segment.includes("/") &&
            !segment.includes("\0"),
    );
}

async function isFile(filePath: string) {
    try {
        return (await stat(filePath)).isFile();
    } catch {
        return false;
    }
}

export type PortalFile = { relativePath: string; absolutePath: string };

/**
 * /portal/docs/intro → docs/intro, docs/intro.html ou docs/intro/index.html
 * (o Docusaurus gera "docs/intro.html" com trailingSlash: false).
 */
export async function resolvePortalFile(segments: string[]): Promise<PortalFile | null> {
    if (!isSafeSegments(segments)) return null;

    const root = portalRoot();
    const requested = segments.join("/");
    const candidates = requested
        ? [requested, `${requested}.html`, `${requested}/index.html`]
        : ["index.html"];

    for (const relativePath of candidates) {
        const absolutePath = path.resolve(root, relativePath);

        // Segunda trava: o caminho final PRECISA estar dentro da pasta do portal.
        if (!absolutePath.startsWith(root + path.sep)) return null;

        if (await isFile(absolutePath)) return { relativePath, absolutePath };
    }

    return null;
}

export type PortalBuildInfo = {
    commit: string;
    builtAt: string;
    sections: { label: string; href: string }[];
};

/** Lê o portal-build.json gerado pelo CI do portal-dev; null se não houver portal. */
export async function readPortalBuildInfo(): Promise<PortalBuildInfo | null> {
    try {
        const raw = await readFile(path.join(portalRoot(), "portal-build.json"), "utf8");
        return JSON.parse(raw) as PortalBuildInfo;
    } catch {
        return null;
    }
}
