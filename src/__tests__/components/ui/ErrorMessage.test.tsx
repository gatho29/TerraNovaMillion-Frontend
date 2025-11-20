/**
 * Pruebas unitarias para el componente ErrorMessage
 */

import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ErrorMessage from "@/components/ui/ErrorMessage";

describe("ErrorMessage", () => {
  it("debe renderizar el mensaje de error", () => {
    render(<ErrorMessage message="Error de prueba" />);
    expect(screen.getByText("Error de prueba")).toBeInTheDocument();
  });

  it("debe tener el rol alert para accesibilidad", () => {
    const { container } = render(<ErrorMessage message="Error" />);
    const alert = container.querySelector('[role="alert"]');
    expect(alert).toBeInTheDocument();
  });

  it("debe mostrar el título 'Error'", () => {
    render(<ErrorMessage message="Mensaje de error" />);
    expect(screen.getByText("Error")).toBeInTheDocument();
  });

  it("debe mostrar el botón de reintentar cuando se proporciona onRetry", () => {
    const handleRetry = jest.fn();
    render(<ErrorMessage message="Error" onRetry={handleRetry} />);
    const retryButton = screen.getByText("Intentar de nuevo");
    expect(retryButton).toBeInTheDocument();
  });

  it("no debe mostrar el botón de reintentar cuando no se proporciona onRetry", () => {
    render(<ErrorMessage message="Error" />);
    expect(screen.queryByText("Intentar de nuevo")).not.toBeInTheDocument();
  });

  it("debe llamar onRetry cuando se hace clic en el botón", async () => {
    const handleRetry = jest.fn();
    const user = userEvent.setup();
    render(<ErrorMessage message="Error" onRetry={handleRetry} />);

    const retryButton = screen.getByText("Intentar de nuevo");
    await user.click(retryButton);

    expect(handleRetry).toHaveBeenCalledTimes(1);
  });

  it("debe aplicar clases personalizadas", () => {
    const { container } = render(
      <ErrorMessage message="Error" className="custom-class" />
    );
    const alert = container.querySelector('[role="alert"]');
    expect(alert?.className).toContain("custom-class");
  });

  it("debe tener un ícono de error", () => {
    const { container } = render(<ErrorMessage message="Error" />);
    const svg = container.querySelector("svg");
    expect(svg).toBeInTheDocument();
  });
});

