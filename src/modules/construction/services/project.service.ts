import { isUniqueConstraintError } from "@/lib/db/errors";
import { prisma } from "@/lib/db/prisma";
import { ConflictError, NotFoundError, ValidationError } from "@/lib/errors/app-error";

import { constructionRepository } from "../repositories/construction.repository";
import type {
    CreateAreaInput,
    CreatePhaseInput,
    CreateProjectInput,
    UpdateProjectInput,
} from "../schemas/construction.schema";

export async function listProjects(ownerId: string) {
    return constructionRepository.listProjects(ownerId);
}

export const PROJECT_CARDS_PAGE_SIZE = 12;

/**
 * Uma página de cards da grade (OBRA-R18): busca limite + 1 para saber se há
 * "Ver mais". `hasMore` diz se existe próxima página.
 */
export async function listProjectCards(
    ownerId: string,
    filter: { categoryId?: string; categoryIds?: string[]; uncategorized?: boolean },
    offset = 0,
) {
    const rows = await constructionRepository.listProjectCards(ownerId, filter, {
        offset,
        limit: PROJECT_CARDS_PAGE_SIZE,
    });
    const hasMore = rows.length > PROJECT_CARDS_PAGE_SIZE;

    const items = hasMore ? rows.slice(0, PROJECT_CARDS_PAGE_SIZE) : rows;

    return {
        items: items.map((project) => {
            const services = project.services ?? [];
            const purchases = project.purchases ?? [];
            const investmentCents =
                services.reduce((total, service) => total + service.contractedCents, 0) +
                purchases.reduce((total, purchase) => total + purchase.totalCents, 0);
            const paidCents =
                services.reduce(
                    (total, service) =>
                        total +
                        service.payments.reduce((paid, payment) => paid + payment.amountCents, 0),
                    0,
                ) +
                purchases.reduce(
                    (total, purchase) =>
                        total +
                        purchase.installments
                            .filter((installment) => installment.paidOn)
                            .reduce((paid, installment) => paid + installment.amountCents, 0),
                    0,
                );

            return {
                id: project.id,
                name: project.name,
                startDate: project.startDate,
                plannedEndDate: project.plannedEndDate,
                categoryIds: project.categoryIds,
                investmentCents,
                paidCents,
                remainingCents: Math.max(0, investmentCents - paidCents),
            };
        }),
        hasMore,
    };
}

/** Quantas obras cada categoria/grupo tem (para os cards de categoria). */
export async function countProjectsByCategory(ownerId: string) {
    const rows = await constructionRepository.listProjectCategoryIds(ownerId);
    const counts = new Map<string, number>();
    let uncategorized = 0;

    for (const row of rows) {
        if (row.categoryIds.length === 0) {
            uncategorized += 1;
            continue;
        }
        for (const id of row.categoryIds) {
            counts.set(id, (counts.get(id) ?? 0) + 1);
        }
    }

    return { counts, uncategorized };
}

export async function getProject(ownerId: string, projectId: string) {
    const project = await constructionRepository.findProject(ownerId, projectId);

    if (!project) throw new NotFoundError("Obra não encontrada.");

    return project;
}

/** Cria a obra já com o ambiente "Geral" e a "Fase 01" (o mínimo para lançar serviços). */
export async function createProject(ownerId: string, input: CreateProjectInput) {
    if (input.startDate && input.plannedEndDate && input.plannedEndDate < input.startDate) {
        throw new ValidationError({
            plannedEndDate: ["O fim previsto precisa ser depois do início."],
        });
    }

    try {
        return await prisma.constructionProject.create({
            data: {
                ...input,
                ownerId,
                areas: { create: { name: "Geral" } },
                phases: { create: { number: 1 } },
            },
        });
    } catch (error) {
        if (isUniqueConstraintError(error)) {
            throw new ConflictError("Já existe uma obra com esse nome.");
        }
        throw error;
    }
}

export async function updateProject(ownerId: string, projectId: string, input: UpdateProjectInput) {
    const project = await getProject(ownerId, projectId);

    const startDate = input.startDate ?? project.startDate;
    const plannedEndDate = input.plannedEndDate ?? project.plannedEndDate;

    if (startDate && plannedEndDate && plannedEndDate < startDate) {
        throw new ValidationError({
            plannedEndDate: ["O fim previsto precisa ser depois do início."],
        });
    }

    try {
        return await prisma.constructionProject.update({
            where: { id: project.id },
            data: input,
        });
    } catch (error) {
        if (isUniqueConstraintError(error)) {
            throw new ConflictError("Já existe uma obra com esse nome.");
        }
        throw error;
    }
}

export async function addArea(ownerId: string, projectId: string, input: CreateAreaInput) {
    await getProject(ownerId, projectId);

    try {
        return await prisma.constructionArea.create({ data: { ...input, projectId } });
    } catch (error) {
        if (isUniqueConstraintError(error)) {
            throw new ConflictError("Esse ambiente já existe nesta obra.");
        }
        throw error;
    }
}

export async function addPhase(ownerId: string, projectId: string, input: CreatePhaseInput) {
    await getProject(ownerId, projectId);

    if (input.areaId) {
        const area = await prisma.constructionArea.findFirst({
            where: { id: input.areaId, projectId },
        });
        if (!area) throw new ValidationError({ areaId: ["Ambiente inválido para esta obra."] });
    }

    try {
        return await prisma.constructionPhase.create({
            data: { ...input, projectId },
            include: { area: true },
        });
    } catch (error) {
        if (isUniqueConstraintError(error)) {
            throw new ConflictError("Essa fase já existe nesta obra.");
        }
        throw error;
    }
}
