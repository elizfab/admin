import { render, screen } from "@testing-library/react";

import { ProgressBar } from "@/modules/construction/components/ProgressBar/ProgressBar";

describe("ProgressBar", () => {
    it("renderiza o valor e os atributos acessíveis", () => {
        render(<ProgressBar value={42.4} label="Cronograma da obra" />);

        const progress = screen.getByRole("progressbar", { name: "Cronograma da obra" });
        expect(progress).toHaveAttribute("aria-valuenow", "42");
        expect(screen.getByText("42%")).toBeInTheDocument();
    });

    it("limita valores fora do intervalo de 0 a 100", () => {
        const { rerender } = render(<ProgressBar value={-10} />);
        expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "0");

        rerender(<ProgressBar value={120} />);
        expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "100");
    });
});
