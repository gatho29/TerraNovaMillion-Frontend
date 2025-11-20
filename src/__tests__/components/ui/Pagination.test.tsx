import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Pagination from "@/components/ui/Pagination";

describe("Pagination", () => {
  const mockOnPageChange = jest.fn();

  beforeEach(() => {
    mockOnPageChange.mockClear();
  });

  it("no debe renderizar nada si totalPages es 1 o menos", () => {
    const { container } = render(
      <Pagination
        currentPage={1}
        totalPages={1}
        onPageChange={mockOnPageChange}
      />
    );
    expect(container.firstChild).toBeNull();
  });

  it("debe renderizar los controles de paginación", () => {
    render(
      <Pagination
        currentPage={1}
        totalPages={5}
        onPageChange={mockOnPageChange}
      />
    );
    expect(screen.getByLabelText("Página anterior")).toBeInTheDocument();
    expect(screen.getByLabelText("Página siguiente")).toBeInTheDocument();
  });

  it("debe mostrar el número de página actual", () => {
    render(
      <Pagination
        currentPage={3}
        totalPages={5}
        onPageChange={mockOnPageChange}
      />
    );
    expect(screen.getByText("3")).toBeInTheDocument();
    expect(screen.getByLabelText("Ir a página 3")).toHaveAttribute(
      "aria-current",
      "page"
    );
  });

  it("debe deshabilitar el botón anterior en la primera página", () => {
    render(
      <Pagination
        currentPage={1}
        totalPages={5}
        onPageChange={mockOnPageChange}
      />
    );
    const prevButton = screen.getByLabelText("Página anterior");
    expect(prevButton).toBeDisabled();
  });

  it("debe deshabilitar el botón siguiente en la última página", () => {
    render(
      <Pagination
        currentPage={5}
        totalPages={5}
        onPageChange={mockOnPageChange}
      />
    );
    const nextButton = screen.getByLabelText("Página siguiente");
    expect(nextButton).toBeDisabled();
  });

  it("debe llamar onPageChange cuando se hace clic en siguiente", async () => {
    const user = userEvent.setup();
    render(
      <Pagination
        currentPage={2}
        totalPages={5}
        onPageChange={mockOnPageChange}
      />
    );

    const nextButton = screen.getByLabelText("Página siguiente");
    await user.click(nextButton);

    expect(mockOnPageChange).toHaveBeenCalledWith(3);
  });

  it("debe llamar onPageChange cuando se hace clic en anterior", async () => {
    const user = userEvent.setup();
    render(
      <Pagination
        currentPage={3}
        totalPages={5}
        onPageChange={mockOnPageChange}
      />
    );

    const prevButton = screen.getByLabelText("Página anterior");
    await user.click(prevButton);

    expect(mockOnPageChange).toHaveBeenCalledWith(2);
  });

  it("debe llamar onPageChange cuando se hace clic en un número de página", async () => {
    const user = userEvent.setup();
    render(
      <Pagination
        currentPage={1}
        totalPages={5}
        onPageChange={mockOnPageChange}
      />
    );

    const pageButton = screen.getByLabelText("Ir a página 3");
    await user.click(pageButton);

    expect(mockOnPageChange).toHaveBeenCalledWith(3);
  });

  it("debe mostrar elipsis cuando hay muchas páginas", () => {
    render(
      <Pagination
        currentPage={5}
        totalPages={10}
        onPageChange={mockOnPageChange}
      />
    );
    const ellipsis = screen.getAllByText("...");
    expect(ellipsis.length).toBeGreaterThan(0);
  });

  it("debe aplicar clases personalizadas", () => {
    const { container } = render(
      <Pagination
        currentPage={2}
        totalPages={5}
        onPageChange={mockOnPageChange}
        className="custom-class"
      />
    );
    const firstElement = container.firstElementChild as HTMLElement;
    expect(firstElement?.className).toContain("custom-class");
  });
});

