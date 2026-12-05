import { ArrowRight, BookOpen } from "lucide-react";
import type { Metadata } from "next";

import { EmptyState } from "@/components/shared/EmptyState/EmptyState";
import { PageHeader } from "@/components/shared/PageHeader/PageHeader";
import { buttonClassName } from "@/components/ui/Button/Button";
import { readPortalBuildInfo } from "@/lib/portal/portal-files";

import styles from "./page.module.scss";

export const metadata: Metadata = {
    title: "Documentação",
};

const builtAtFormatter = new Intl.DateTimeFormat("pt-BR", {
    dateStyle: "short",
    timeStyle: "short",
    timeZone: "America/Sao_Paulo",
});

/*
 * Links para /portal usam <a> e NÃO <Link>: /portal é um Route Handler que
 * devolve o HTML do Docusaurus. O <Link> tentaria uma navegação interna do
 * Next.js (buscando um "RSC payload") e não encontraria uma página.
 */
export default async function DocumentationPage() {
    const info = await readPortalBuildInfo();

    if (!info) {
        return (
            <EmptyState
                icon={<BookOpen size={32} aria-hidden="true" />}
                headingLevel="h1"
                title="Documentação"
                description="O Portal Dev não foi publicado neste ambiente. Localmente, rode npm run portal:fetch."
            />
        );
    }

    return (
        <div className={styles.page}>
            <PageHeader
                title="Documentação"
                description="Portal Dev: caderno de estudos com documentação técnica. Acesso só com login."
                action={
                    // eslint-disable-next-line @next/next/no-html-link-for-pages -- /portal é Route Handler (ver comentário acima)
                    <a href="/portal/" className={buttonClassName("primary")}>
                        <BookOpen size={16} aria-hidden="true" />
                        Abrir o Portal Dev
                    </a>
                }
            />

            <section aria-labelledby="sections-title">
                <h2 id="sections-title" className={styles.sectionsTitle}>
                    Seções
                </h2>
                <ul className={styles.sections}>
                    {info.sections.map((section) => (
                        <li key={section.href}>
                            <a href={section.href} className={styles.section}>
                                {section.label}
                                <ArrowRight size={14} aria-hidden="true" />
                            </a>
                        </li>
                    ))}
                </ul>
            </section>

            <p className={styles.meta}>
                Versão publicada: commit <code>{info.commit}</code>, gerada em{" "}
                {builtAtFormatter.format(new Date(info.builtAt))}.
            </p>
        </div>
    );
}
