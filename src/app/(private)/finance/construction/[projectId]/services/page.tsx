import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { PageHeader } from "@/components/shared/PageHeader/PageHeader";
import { buttonClassName } from "@/components/ui/Button/Button";
import { requireSession } from "@/lib/auth/session";
import { NotFoundError } from "@/lib/errors/app-error";
import { formatCents } from "@/lib/money/money";
import { createServiceAction } from "@/modules/construction/actions/service.actions";
import { ConstructionFormDialog } from "@/modules/construction/components/ConstructionFormDialog/ConstructionFormDialog";
import { ServiceForm } from "@/modules/construction/components/ConstructionForms/ConstructionForms";
import { ConstructionTabs } from "@/modules/construction/components/ConstructionTabs/ConstructionTabs";
import { DataTable } from "@/modules/construction/components/DataTable/DataTable";
import { StatusBadge } from "@/modules/construction/components/StatusBadge/StatusBadge";
import { getProject, listServices } from "@/modules/construction/server";
import { tradeLabel } from "@/modules/construction/types/construction.types";
import styles from "./page.module.scss";

export const metadata: Metadata = {
    title: "Serviços contratados",
};

export default async function ConstructionServicesPage({
    params,
}: PageProps<"/finance/construction/[projectId]/services">) {
    const session = await requireSession();
    const { projectId } = await params;

    const project = await getProject(session.user.id, projectId).catch((error) => {
        if (error instanceof NotFoundError) notFound();
        throw error;
    });

    const services = await listServices(session.user.id, project.id);
    const createService = createServiceAction.bind(null, project.id);

    return (
        <>
            <PageHeader title={project.name} />
            <ConstructionTabs projectId={project.id} active="services" />

            <section className={styles.section} aria-labelledby="services-heading">
                <div className={styles.sectionHeader}>
                    <div className={styles.sectionHeading}>
                        <span className={styles.stepBadge}>2</span>
                        <div>
                            <h2 id="services-heading" className={styles.sectionTitle}>
                                Serviços
                            </h2>
                            <p className={styles.sectionDescription}>
                                Registre os serviços contratados.
                            </p>
                        </div>
                    </div>
                    <ConstructionFormDialog
                        label="Novo serviço"
                        title="Novo serviço"
                        description="Registre o serviço contratado, profissional, fase e valor."
                        icon="BriefcasePlus"
                    >
                        <ServiceForm
                            action={createService}
                            projectId={project.id}
                            phases={project.phases}
                            areas={project.areas}
                            cancelHref={`/finance/construction/${project.id}/services`}
                            submitLabel="Salvar serviço"
                        />
                    </ConstructionFormDialog>
                </div>

                {services.length === 0 ? (
                    <p className={styles.empty}>Nenhum serviço contratado ainda.</p>
                ) : (
                    <DataTable
                        caption="Serviços contratados da obra"
                        regionLabel="Tabela de serviços contratados"
                        headers={["Serviço", "Profissão", "Fase", "Status", "Valor (R$)", "Ações"]}
                    >
                        {services.map((service) => (
                            <tr key={service.id}>
                                <td>
                                    {service.description}
                                    <span className={styles.sub}>
                                        {service.phaseLabel}
                                        {service.areaName ? ` · ${service.areaName}` : ""}
                                    </span>
                                </td>
                                <td>{service.phaseLabel}</td>
                                <td>
                                    {tradeLabel[service.trade]}
                                    {service.professionalName && (
                                        <span className={styles.sub}>
                                            {service.professionalName}
                                        </span>
                                    )}
                                </td>
                                <td>
                                    <StatusBadge status={service.status} />
                                </td>
                                <td className={styles.money}>
                                    {formatCents(service.contractedCents)}
                                </td>
                                <td className={styles.actions}>
                                    <Link
                                        href={`/finance/construction/${project.id}/services/${service.id}/edit`}
                                        className={buttonClassName("secondary")}
                                    >
                                        Editar
                                    </Link>
                                </td>
                            </tr>
                        ))}
                    </DataTable>
                )}
            </section>
        </>
    );
}
