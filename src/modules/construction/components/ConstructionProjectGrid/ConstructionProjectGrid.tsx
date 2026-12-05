import { EllipsisVertical } from "lucide-react";
import Link from "next/link";

import { buttonClassName } from "@/components/ui/Button/Button";
import { formatDay } from "@/lib/dates/month";
import { formatCents } from "@/lib/money/money";
import { categoriaLabel } from "../../constants/categories";

import styles from "./ConstructionProjectGrid.module.scss";
import type { ConstructionProjectGridProps } from "./ConstructionProjectGrid.types";

/**
 * Grade de obras: painel de altura fixa, até 12 cards por página
 * (OBRA-R18). O 12º card mostra "Ver mais" no canto inferior direito
 * quando hasMore — sem rolagem interna e sem botão quando não há mais.
 */
export function ConstructionProjectGrid({
    projects,
    hasMore = false,
    moreHref,
}: ConstructionProjectGridProps) {
    if (projects.length === 0) {
        return (
            <p className={styles.empty}>
                Nenhuma obra nesta categoria ainda. Use “Nova obra” para criar a primeira — ela já
                nasce com o ambiente &quot;Geral&quot; e a &quot;Fase 01&quot;.
            </p>
        );
    }

    return (
        <ul className={styles.gridCard} aria-label="Obras">
            {projects.map((project, index) => {
                const isLast = index === projects.length - 1;
                const showMore = hasMore && isLast && moreHref;
                const investmentCents = project.investmentCents ?? 0;
                const paidCents = project.paidCents ?? 0;
                const remainingCents =
                    project.remainingCents ?? Math.max(0, investmentCents - paidCents);
                const progress =
                    investmentCents > 0
                        ? Math.min(100, Math.round((paidCents / investmentCents) * 100))
                        : 0;
                const category = project.categoryIds?.[0] ?? "obra";

                return (
                    <li key={project.id} className={styles.card}>
                        <div className={styles.cardHeader}>
                            <div className={styles.thumbnail} aria-hidden="true">
                                {category.slice(0, 1).toUpperCase()}
                            </div>
                            <div className={styles.cardIdentity}>
                                <Link
                                    href={`/finance/construction/${project.id}`}
                                    className={styles.name}
                                >
                                    {project.name}
                                </Link>
                                <span className={styles.dates}>
                                    {project.startDate
                                        ? formatDay(project.startDate)
                                        : "Sem datas definidas"}
                                    {project.plannedEndDate &&
                                        ` · ${formatDay(project.plannedEndDate)}`}
                                </span>
                            </div>
                            <button
                                type="button"
                                className={styles.moreButton}
                                aria-label={`Configurações da obra ${project.name}`}
                            >
                                <EllipsisVertical size={18} aria-hidden="true" />
                            </button>
                        </div>
                        {project.categoryIds && project.categoryIds.length > 0 && (
                            <span className={styles.categories}>
                                {project.categoryIds.map(categoriaLabel).join(" · ")}
                            </span>
                        )}
                        <div className={styles.progressRow}>
                            <div
                                className={styles.progressTrack}
                                aria-label={`Progresso: ${progress}%`}
                            >
                                <span style={{ width: `${progress}%` }} />
                            </div>
                            <strong>{progress}%</strong>
                        </div>
                        <dl className={styles.values}>
                            <div>
                                <dt>Investimento</dt>
                                <dd>{formatCents(investmentCents)}</dd>
                            </div>
                            <div>
                                <dt>Pago</dt>
                                <dd className={styles.paid}>{formatCents(paidCents)}</dd>
                            </div>
                            <div>
                                <dt>Falta pagar</dt>
                                <dd className={styles.remaining}>{formatCents(remainingCents)}</dd>
                            </div>
                        </dl>
                        <Link
                            href={`/finance/construction/${project.id}`}
                            className={buttonClassName("primary", styles.open)}
                            aria-label={`Abrir a obra ${project.name}`}
                        >
                            Abrir obra <span aria-hidden="true">→</span>
                        </Link>
                        {showMore && (
                            <Link href={moreHref} className={styles.more}>
                                Ver mais
                            </Link>
                        )}
                    </li>
                );
            })}
        </ul>
    );
}
