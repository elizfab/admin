import { fireEvent, render, screen } from "@testing-library/react";

import { Sidebar } from "@/components/layout/Sidebar/Sidebar";

// A Sidebar usa usePathname(), que só existe dentro do Next.js.
// No teste, simulamos (mock) o hook para controlar a rota atual.
jest.mock("next/navigation", () => ({
    usePathname: () => "/finance",
}));

describe("Sidebar", () => {
    it("exibe a navegação principal com todos os módulos", () => {
        render(<Sidebar />);

        const nav = screen.getByRole("navigation", { name: "Navegação principal" });
        expect(nav).toBeInTheDocument();

        for (const label of ["Dashboard", "Portal Dev", "Financeiro"]) {
            expect(screen.getByRole("link", { name: label })).toBeInTheDocument();
        }

        for (const label of ["Ajuda", "Configurações"]) {
            expect(screen.getByRole("link", { name: label })).toBeInTheDocument();
        }
    });

    it("marca apenas o link da rota atual como página ativa", () => {
        render(<Sidebar />);

        expect(screen.getByRole("link", { name: "Financeiro" })).toHaveAttribute(
            "aria-current",
            "page",
        );
        expect(screen.getByRole("link", { name: "Dashboard" })).not.toHaveAttribute("aria-current");
    });

    it("permite recolher e expandir o menu lateral", () => {
        render(<Sidebar />);

        const toggle = screen.getByRole("button", { name: "Recolher menu lateral" });
        expect(toggle).toHaveAttribute("aria-expanded", "true");

        fireEvent.click(toggle);

        expect(screen.getByRole("button", { name: "Expandir menu lateral" })).toHaveAttribute(
            "aria-expanded",
            "false",
        );
    });
});
