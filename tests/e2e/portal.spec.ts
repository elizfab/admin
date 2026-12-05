import { expect, test } from "@playwright/test";

/**
 * Portal Dev protegido (/portal/*): usa o portal FALSO de
 * tests/e2e/fixtures/portal (PORTAL_DIR em e2e-env.ts).
 */

test.describe("sem login", () => {
    test.use({ storageState: { cookies: [], origins: [] } });

    test("página e arquivo do portal levam ao /login", async ({ page, request }) => {
        await page.goto("/portal/docs/intro");
        await expect(page).toHaveURL(/\/login$/);

        // Mesmo com um cookie de sessão FALSO, o Route Handler valida no banco.
        const response = await request.get("/portal/assets/js/app.abc123.js", {
            headers: { Cookie: "better-auth.session_token=falso.falso" },
            maxRedirects: 0,
        });
        expect(response.status()).toBe(307);
        expect(response.headers()["location"]).toMatch(/\/login$/);
    });
});

test("com login, entrega HTML e assets com cache privado", async ({ request }) => {
    const page = await request.get("/portal/docs/intro");
    expect(page.status()).toBe(200);
    expect(page.headers()["content-type"]).toBe("text/html; charset=utf-8");
    expect(page.headers()["cache-control"]).toBe("private, no-cache");
    expect(page.headers()["x-robots-tag"]).toBe("noindex, nofollow");
    expect(await page.text()).toContain("Introdução (fixture)");

    const asset = await request.get("/portal/assets/js/app.abc123.js");
    expect(asset.headers()["content-type"]).toBe("text/javascript; charset=utf-8");
    expect(asset.headers()["cache-control"]).toBe("private, max-age=31536000, immutable");
});

test("o HTML do portal carrega os próprios scripts no navegador", async ({ page }) => {
    await page.goto("/portal/docs/intro");

    await expect(page.getByRole("heading", { name: "Introdução (fixture)" })).toBeVisible();
    await expect(page.locator("html")).toHaveAttribute("data-portal-fixture", "ok");
});

test("caminho inexistente ou fora da pasta responde 404", async ({ request }) => {
    const missing = await request.get("/portal/docs/nao-existe");
    expect(missing.status()).toBe(404);
    expect(await missing.text()).toContain("Página do portal não encontrada (fixture)");

    for (const attempt of [
        "/portal/..%2F..%2Fpackage.json",
        "/portal/%2e%2e/%2e%2e/.env.example",
    ]) {
        const response = await request.get(attempt);
        expect(response.status(), attempt).toBe(404);
        expect(await response.text()).not.toContain("DATABASE_URL");
    }
});

test("/documentation lista as seções e abre o portal", async ({ page }) => {
    await page.goto("/documentation");

    await expect(page.getByRole("link", { name: "Frontend" })).toHaveAttribute(
        "href",
        "/portal/docs/frontend",
    );
    await expect(page.getByText("e2e0001")).toBeVisible();

    await page.getByRole("link", { name: "Abrir o Portal Dev" }).click();
    await expect(page.getByRole("heading", { name: "Portal Dev (fixture)" })).toBeVisible();
});
