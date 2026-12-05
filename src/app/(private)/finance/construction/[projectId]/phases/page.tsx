import { MoreHorizontal } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { PageHeader } from "@/components/shared/PageHeader/PageHeader";
import { buttonClassName } from "@/components/ui/Button/Button";
import { requireSession } from "@/lib/auth/session";
import { NotFoundError } from "@/lib/errors/app-error";
import { addPhaseAction } from "@/modules/construction/actions/project.actions";
import { ConstructionFormDialog } from "@/modules/construction/components/ConstructionFormDialog/ConstructionFormDialog";
import { AddPhaseForm } from "@/modules/construction/components/ConstructionForms/SettingsForms";
import { ConstructionTabs } from "@/modules/construction/components/ConstructionTabs/ConstructionTabs";
import { DataTable } from "@/modules/construction/components/DataTable/DataTable";
import { StatusBadge } from "@/modules/construction/components/StatusBadge/StatusBadge";
import { getProject, listServices } from "@/modules/construction/server";

import styles from "../settings/page.module.scss";

export const metadata: Metadata = {
    title: "Fases da obra",
};

/** Aba Fases: lista das fases da obra + cadastro (veio da antiga Configuração). */
export default async function ConstructionPhasesPage({
    params,
}: PageProps<"/finance/construction/[projectId]/phases">) {
    const session = await requireSession();
    const { projectId } = await params;

    const project = await getProject(session.user.id, projectId).catch((error) => {
        if (error instanceof NotFoundError) notFound();
        throw error;
    });

    const addPhase = addPhaseAction.bind(null, project.id);
    const suggestedPhase = Math.max(0, ...project.phases.map((p) => p.number)) + 1;
    const services = await listServices(session.user.id, project.id);
    const phaseRows = project.phases.map((phase) => {
        const phaseServices = services.filter((service) => service.phaseId === phase.id);
        const status: "PAID" | "PARTIAL" | "PENDING" =
            phaseServices.length > 0 && phaseServices.every((service) => service.status === "PAID")
                ? "PAID"
                : phaseServices.some(
                        (service) => service.status === "PARTIAL" || service.status === "PAID",
                    )
                  ? "PARTIAL"
                  : "PENDING";
        return { phase, status };
    });

    return (
        <>
            <PageHeader title={`${project.name} — Fases`} />
            <ConstructionTabs projectId={project.id} active="phases" />

            <section className={styles.section} aria-labelledby="phases">
                <div className={styles.sectionHeader}>
                    <div className={styles.sectionHeading}>
                        <span className={styles.stepBadge}>1</span>
                        <div>
                            <h2 id="phases" className={styles.sectionTitle}>
                                Fases
                            </h2>
                            <p className={styles.sectionDescription}>Organize as etapas da obra.</p>
                        </div>
                    </div>
                    <ConstructionFormDialog
                        label="Adicionar fase"
                        title="Nova fase"
                        description="Organize as etapas da obra por número, nome e ambiente."
                        icon="layers"
                    >
                        <AddPhaseForm
                            action={addPhase}
                            suggestedNumber={suggestedPhase}
                            areas={project.areas}
                        />
                    </ConstructionFormDialog>
                </div>
                <DataTable
                    caption="Fases da obra"
                    regionLabel="Tabela de fases"
                    headers={["#", "Nome da fase", "Status", "Ambientes", "Ações"]}
                >
                    {phaseRows.map(({ phase, status }) => (
                        <tr key={phase.id}>
                            <td>{String(phase.number).padStart(2, "0")}</td>
                            <td>{phase.name ?? "Sem nome"}</td>
                            <td>
                                <StatusBadge status={status} />
                            </td>
                            <td>{phase.area?.name ?? "Geral"}</td>
                            <td className={styles.actions}>
                                <Link
                                    href={`/finance/construction/${project.id}/phases/${phase.number}`}
                                    className={buttonClassName("secondary", styles.iconAction)}
                                    aria-label={`Abrir ações da fase ${String(phase.number).padStart(2, "0")}`}
                                >
                                    <MoreHorizontal size={18} aria-hidden="true" />
                                </Link>
                            </td>
                        </tr>
                    ))}
                </DataTable>
            </section>
        </>
    );
}
