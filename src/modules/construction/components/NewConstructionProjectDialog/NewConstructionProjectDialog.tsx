"use client";

import { FilePlus2, Plus } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/Button/Button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/Dialog/Dialog";

import { ProjectSettingsForm } from "../ConstructionForms/SettingsForms";
import styles from "./NewConstructionProjectDialog.module.scss";
import type { NewConstructionProjectDialogProps } from "./NewConstructionProjectDialog.types";

const EMPTY_PROJECT = {
    name: "",
    startDate: null,
    plannedEndDate: null,
    categoryIds: [] as string[],
};

/**
 * Botão "Nova obra" + modal com o MESMO formulário de obra da configuração
 * (ProjectSettingsForm) e a mesma action. Ao salvar, a action leva para a
 * configuração da obra nova (o modal some com a navegação).
 */
export function NewConstructionProjectDialog({ action }: NewConstructionProjectDialogProps) {
    const [open, setOpen] = useState(false);
    // Muda a cada abertura: o formulário nasce limpo (sem o erro da vez anterior).
    const [formKey, setFormKey] = useState(0);

    function handleOpenChange(next: boolean) {
        if (next) setFormKey((key) => key + 1);
        setOpen(next);
    }

    return (
        <Dialog open={open} onOpenChange={handleOpenChange}>
            <DialogTrigger asChild>
                <Button size="3" variant="soft">
                    <Plus size={16} aria-hidden="true" />
                    Nova obra
                </Button>
            </DialogTrigger>

            <DialogContent className={styles.content}>
                <div className={styles.icon} aria-hidden="true">
                    <FilePlus2 size={30} />
                </div>
                <DialogTitle className={styles.title}>Nova obra</DialogTitle>
                <DialogDescription className={styles.description}>
                    A obra já nasce com o ambiente “Geral” e a “Fase 01”. Campos com * são
                    obrigatórios; categorias organizam a obra nos grupos da aba Construção.
                </DialogDescription>
                <ProjectSettingsForm
                    key={formKey}
                    action={action}
                    project={EMPTY_PROJECT}
                    className={styles.form}
                />
            </DialogContent>
        </Dialog>
    );
}
