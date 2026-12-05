import { render, screen } from "@testing-library/react";

import { Button } from "@/components/ui/Button/Button";

describe("Button", () => {
    it("aceita size 3 e variant soft no contrato local", () => {
        render(
            <Button size="3" variant="soft">
                Nova obra
            </Button>,
        );

        expect(screen.getByRole("button", { name: "Nova obra" })).toHaveClass("soft", "size3");
    });

    it("mantém o tipo padrão button e aceita disabled", () => {
        render(<Button disabled>Salvar</Button>);

        expect(screen.getByRole("button", { name: "Salvar" })).toHaveAttribute("type", "button");
        expect(screen.getByRole("button", { name: "Salvar" })).toBeDisabled();
    });
});
