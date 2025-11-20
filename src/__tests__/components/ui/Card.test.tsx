/**
 * Pruebas unitarias para el componente Card
 */

import { render, screen } from "@testing-library/react";
import Card from "@/components/ui/Card";

describe("Card", () => {
  it("debe renderizar el contenido de la card", () => {
    render(<Card>Contenido de prueba</Card>);
    expect(screen.getByText("Contenido de prueba")).toBeInTheDocument();
  });

  it("debe aplicar padding por defecto (md)", () => {
    const { container } = render(<Card>Contenido</Card>);
    const card = container.firstChild as HTMLElement;
    expect(card.className).toContain("p-4");
  });

  it("debe aplicar padding sm cuando se especifica", () => {
    const { container } = render(<Card padding="sm">Contenido</Card>);
    const card = container.firstChild as HTMLElement;
    expect(card.className).toContain("p-3");
  });

  it("debe aplicar padding lg cuando se especifica", () => {
    const { container } = render(<Card padding="lg">Contenido</Card>);
    const card = container.firstChild as HTMLElement;
    expect(card.className).toContain("p-6");
  });

  it("debe aplicar padding none cuando se especifica", () => {
    const { container } = render(<Card padding="none">Contenido</Card>);
    const card = container.firstChild as HTMLElement;
    expect(card.className).not.toContain("p-3");
    expect(card.className).not.toContain("p-4");
    expect(card.className).not.toContain("p-6");
  });

  it("debe aplicar estilos de hover cuando hover es true", () => {
    const { container } = render(<Card hover>Contenido</Card>);
    const card = container.firstChild as HTMLElement;
    expect(card.className).toContain("transition-transform");
    expect(card.className).toContain("hover:-translate-y-1");
  });

  it("no debe aplicar estilos de hover cuando hover es false", () => {
    const { container } = render(<Card hover={false}>Contenido</Card>);
    const card = container.firstChild as HTMLElement;
    expect(card.className).not.toContain("hover:-translate-y-1");
  });

  it("debe aplicar clases personalizadas", () => {
    const { container } = render(<Card className="custom-class">Contenido</Card>);
    const card = container.firstChild as HTMLElement;
    expect(card.className).toContain("custom-class");
  });

  it("debe pasar props HTML adicionales", () => {
    const { container } = render(
      <Card data-testid="card-test" aria-label="Card de prueba">
        Contenido
      </Card>
    );
    const card = container.firstChild as HTMLElement;
    expect(card).toHaveAttribute("data-testid", "card-test");
    expect(card).toHaveAttribute("aria-label", "Card de prueba");
  });
});

