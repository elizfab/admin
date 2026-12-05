import { fireEvent, render, screen } from "@testing-library/react";

import { ConstructionFormDialog } from "@/modules/construction/components/ConstructionFormDialog/ConstructionFormDialog";

describe("ConstructionFormDialog", () => {
    it("abre o formulário no Dialog Radix pelo botão da ação", () => {
        render(
            <ConstructionFormDialog
                label="Novo serviço"
                title="Novo serviço"
                description="Descrição do serviço"
            >
                <label htmlFor="service-name">Serviço</label>
                <input id="service-name" />
            </ConstructionFormDialog>,
        );

        fireEvent.click(screen.getByRole("button", { name: "Novo serviço" }));

        expect(screen.getByRole("dialog", { name: "Novo serviço" })).toHaveTextContent(
            "Descrição do serviço",
        );
        expect(screen.getByLabelText("Serviço")).toBeInTheDocument();
    });

    it.each(["file-plus", "BriefcasePlus", "layers"] as const)(
        "renderiza o ícone %s no cabeçalho do diálogo",
        (icon) => {
            const { container } = render(
                <ConstructionFormDialog
                    label="Nova fase"
                    title="Nova fase"
                    description="Descrição"
                    icon={icon}
                >
                    <span>conteúdo</span>
                </ConstructionFormDialog>,
            );

            fireEvent.click(screen.getByRole("button", { name: "Nova fase" }));

            expect(container.querySelector("svg")).toBeInTheDocument();
        },
    );
});
