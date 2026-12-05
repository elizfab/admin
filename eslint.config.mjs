import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import { defineConfig, globalIgnores } from "eslint/config";

const eslintConfig = defineConfig([
    ...nextVitals,
    ...nextTs,
    // Override default ignores of eslint-config-next.
    globalIgnores([
        // Default ignores of eslint-config-next:
        ".next/**",
        "out/**",
        "build/**",
        "next-env.d.ts",
        // Relatório de cobertura (npm run test:coverage):
        "coverage/**",
        // Relatórios e artefatos gerados pelo Playwright:
        "playwright-report/**",
        "test-results/**",
        "blob-report/**",
        "playwright/.cache/**",
        // Build do Portal Dev baixado no deploy (código gerado pelo Docusaurus):
        ".portal/**",
    ]),
]);

export default eslintConfig;
