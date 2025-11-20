import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import HeroSearchCard from "@/components/hero/HeroSearchCard";

describe("HeroSearchCard", () => {
  const mockOnQueryChange = jest.fn();
  const mockOnSubmit = jest.fn((e) => e.preventDefault());

  beforeEach(() => {
    mockOnQueryChange.mockClear();
    mockOnSubmit.mockClear();
  });

  it("debe renderizar el título principal", () => {
    render(
      <HeroSearchCard
        heroQuery=""
        onQueryChange={mockOnQueryChange}
        onSubmit={mockOnSubmit}
      />
    );
    expect(
      screen.getByText("Encuentra tu lugar ideal con TerraNovaMillion")
    ).toBeInTheDocument();
  });

  it("debe renderizar el badge 'Déjate inspirar'", () => {
    render(
      <HeroSearchCard
        heroQuery=""
        onQueryChange={mockOnQueryChange}
        onSubmit={mockOnSubmit}
      />
    );
    expect(screen.getByText("Déjate inspirar")).toBeInTheDocument();
  });

  it("debe renderizar el input de búsqueda", () => {
    render(
      <HeroSearchCard
        heroQuery=""
        onQueryChange={mockOnQueryChange}
        onSubmit={mockOnSubmit}
      />
    );
    const input = screen.getByPlaceholderText("Ej. Chicó Norte, Bogotá");
    expect(input).toBeInTheDocument();
  });

  it("debe mostrar el valor de heroQuery en el input", () => {
    render(
      <HeroSearchCard
        heroQuery="Bogotá"
        onQueryChange={mockOnQueryChange}
        onSubmit={mockOnSubmit}
      />
    );
    const input = screen.getByPlaceholderText(
      "Ej. Chicó Norte, Bogotá"
    ) as HTMLInputElement;
    expect(input.value).toBe("Bogotá");
  });

  it("debe llamar onQueryChange cuando el usuario escribe", async () => {
    const user = userEvent.setup();
    render(
      <HeroSearchCard
        heroQuery=""
        onQueryChange={mockOnQueryChange}
        onSubmit={mockOnSubmit}
      />
    );

    const input = screen.getByPlaceholderText("Ej. Chicó Norte, Bogotá");
    await user.type(input, "Chicó");

    expect(mockOnQueryChange).toHaveBeenCalledTimes(5); // Una vez por cada carácter
  });

  it("debe llamar onSubmit cuando se envía el formulario", async () => {
    const user = userEvent.setup();
    render(
      <HeroSearchCard
        heroQuery="Bogotá"
        onQueryChange={mockOnQueryChange}
        onSubmit={mockOnSubmit}
      />
    );

    const button = screen.getByRole("button", { name: /buscar/i });
    await user.click(button);

    expect(mockOnSubmit).toHaveBeenCalledTimes(1);
  });

  it("debe aplicar clases personalizadas", () => {
    const { container } = render(
      <HeroSearchCard
        heroQuery=""
        onQueryChange={mockOnQueryChange}
        onSubmit={mockOnSubmit}
        className="custom-class"
      />
    );
    const firstElement = container.firstElementChild as HTMLElement;
    expect(firstElement?.className).toContain("custom-class");
  });

  it("debe renderizar el botón de búsqueda", () => {
    render(
      <HeroSearchCard
        heroQuery=""
        onQueryChange={mockOnQueryChange}
        onSubmit={mockOnSubmit}
      />
    );
    expect(screen.getByRole("button", { name: /buscar/i })).toBeInTheDocument();
  });

  it("debe renderizar la descripción", () => {
    render(
      <HeroSearchCard
        heroQuery=""
        onQueryChange={mockOnQueryChange}
        onSubmit={mockOnSubmit}
      />
    );
    expect(
      screen.getByText(
        /Viviendas únicas en ubicaciones extraordinarias/
      )
    ).toBeInTheDocument();
  });
});

