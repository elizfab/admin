import { CircleQuestionMark } from "lucide-react";
import type { Metadata } from "next";

import { BackLink } from "@/components/shared/BackLink/BackLink";
import { EmptyState } from "@/components/shared/EmptyState/EmptyState";

export const metadata: Metadata = {
    title: "Ajuda",
};

export default function HelpPage() {
    return (
        <>
            <BackLink />
            <EmptyState
                icon={<CircleQuestionMark size={32} aria-hidden="true" />}
                headingLevel="h1"
                title="Ajuda"
                description="Em breve: respostas e orientações para usar o Admin."
            />
        </>
    );
}
