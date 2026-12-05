import { render, screen } from "@testing-library/react";
import { Check } from "lucide-react";

import { StatCard } from "@/modules/construction/components/StatCard/StatCard";

describe("StatCard", () => {
    it("renderiza indicador, valor, rodapé e ícone", () => {
        render(
            <StatCard
                label="Total pago"
                value="R$ 3.600,00"
                footer="100% pago"
                icon={<Check aria-label="Pago" />}
                tone="ok"
            />,
        );

        expect(screen.getByText("Total pago")).toBeInTheDocument();
        expect(screen.getByText("R$ 3.600,00")).toBeInTheDocument();
        expect(screen.getByText("100% pago")).toBeInTheDocument();
        expect(screen.getByLabelText("Pago")).toBeInTheDocument();
    });
});
