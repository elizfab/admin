import { render, screen, within } from "@testing-library/react";

import { Header } from "@/components/layout/Header/Header";

jest.mock("next/navigation", () => ({
    useRouter: () => ({ push: jest.fn(), refresh: jest.fn() }),
}));
jest.mock("@/lib/auth/auth-client", () => ({ authClient: { signOut: jest.fn() } }));

describe("Header", () => {
    it("é o banner da página, com área reservada e as ações", () => {
        render(<Header userName="Liza" />);

        const banner = screen.getByRole("banner");
        expect(
            within(banner).getByLabelText("Área reservada para filtro ou logotipo"),
        ).toBeInTheDocument();
        expect(
            within(banner).getByRole("button", { name: "Ativar tema escuro" }),
        ).toBeInTheDocument();
        expect(within(banner).getByRole("button", { name: "Notificações" })).toBeInTheDocument();
        expect(within(banner).getByRole("button", { name: /Liza/ })).toBeInTheDocument();
    });
});
