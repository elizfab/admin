import { render, screen } from "@testing-library/react";

import { PageHeader } from "@/components/shared/PageHeader/PageHeader";

describe("PageHeader", () => {
    it("renderiza título, badge, descrição e ação", () => {
        render(
            <PageHeader
                title="Construção do eitão"
                badge={<span>Em andamento</span>}
                description="Início 01/10/2025"
                action={<button type="button">Editar obra</button>}
            />,
        );

        expect(
            screen.getByRole("heading", { name: /Construção do eitão Em andamento/ }),
        ).toBeInTheDocument();
        expect(screen.getByText("Início 01/10/2025")).toBeInTheDocument();
        expect(screen.getByRole("button", { name: "Editar obra" })).toBeInTheDocument();
    });
});
