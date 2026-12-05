import { Settings } from "lucide-react";
import type { Metadata } from "next";

import { BackLink } from "@/components/shared/BackLink/BackLink";
import { EmptyState } from "@/components/shared/EmptyState/EmptyState";

export const metadata: Metadata = {
    title: "Configurações",
};

export default function SettingsPage() {
    return (
        <>
            <BackLink />
            <EmptyState
                icon={<Settings size={32} aria-hidden="true" />}
                headingLevel="h1"
                title="Configurações"
                description="Em breve: preferências e configurações da conta."
            />
        </>
    );
}
