import { readFile } from "node:fs/promises";

import { getSession } from "@/lib/auth/session";
import {
    cacheControlFor,
    contentTypeFor,
    resolvePortalFile,
    type PortalFile,
} from "@/lib/portal/portal-files";

/**
 * Portal Dev protegido: entrega os arquivos do build do Docusaurus
 * SOMENTE depois de validar a sessão no banco (o proxy só olha se o
 * cookie existe). Sem sessão → /login. Arquivo inexistente → 404 do portal.
 */
export async function GET(request: Request, ctx: RouteContext<"/portal/[[...path]]">) {
    const session = await getSession();

    if (!session) {
        return Response.redirect(new URL("/login", request.url), 307);
    }

    const { path = [] } = await ctx.params;
    const file = await resolvePortalFile(path);

    if (file) return serve(file, 200);

    const notFound = await resolvePortalFile(["404.html"]);

    if (notFound) return serve(notFound, 404);

    return new Response("Portal não publicado neste ambiente.", {
        status: 404,
        headers: {
            "Content-Type": "text/plain; charset=utf-8",
            "Cache-Control": "private, no-store",
        },
    });
}

async function serve(file: PortalFile, status: number) {
    const body = await readFile(file.absolutePath);

    return new Response(body, {
        status,
        headers: {
            "Content-Type": contentTypeFor(file.relativePath),
            "Cache-Control": cacheControlFor(file.relativePath),
            // Conteúdo privado: buscadores não devem indexar.
            "X-Robots-Tag": "noindex, nofollow",
        },
    });
}
