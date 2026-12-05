"use client";

import { BriefcasePlus, FilePlus2, Layers3, Plus } from "lucide-react";
import type { ReactNode } from "react";

import { Button, type ButtonVariant } from "@/components/ui/Button/Button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/Dialog/Dialog";

import styles from "./ConstructionFormDialog.module.scss";

type ConstructionFormDialogProps = {
    label: string;
    title: string;
    description: string;
    children: ReactNode;
    variant?: ButtonVariant;
    /**
     * Ícone do cabeçalho do diálogo. Aceita apenas chaves — nunca o componente
     * Lucide — porque este é um Client Component e funções não podem cruzar a
     * fronteira Server → Client (erro de serialização RSC).
     */
    icon?: "file-plus" | "BriefcasePlus" | "layers";
};

const ICONS = {
    "file-plus": FilePlus2,
    BriefcasePlus: BriefcasePlus,
    layers: Layers3,
} as const;

export function ConstructionFormDialog({
    label,
    title,
    description,
    children,
    variant = "primary",
    icon = "file-plus",
}: ConstructionFormDialogProps) {
    const Icon = ICONS[icon];
    return (
        <Dialog>
            <DialogTrigger asChild>
                <Button variant={variant}>
                    <Plus size={16} aria-hidden="true" />
                    {label}
                </Button>
            </DialogTrigger>
            <DialogContent className={styles.content}>
                <div className={styles.icon} aria-hidden="true">
                    <Icon size={28} />
                </div>
                <DialogTitle>{title}</DialogTitle>
                <DialogDescription>{description}</DialogDescription>
                {children}
            </DialogContent>
        </Dialog>
    );
}
