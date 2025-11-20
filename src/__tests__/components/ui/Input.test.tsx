/**
 * Pruebas unitarias para el componente Input
 */

import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Input from "@/components/ui/Input";

describe("Input", () => {
  it("debe renderizar un input básico", () => {
    render(<Input />);
    const input = screen.getByRole("textbox");
    expect(input).toBeInTheDocument();
  });

  it("debe renderizar el label cuando se proporciona", () => {
    render(<Input label="Nombre" />);
    expect(screen.getByText("Nombre")).toBeInTheDocument();
    expect(screen.getByLabelText("Nombre")).toBeInTheDocument();
  });

  it("debe mostrar el mensaje de error cuando se proporciona", () => {
    render(<Input error="Este campo es requerido" />);
    expect(screen.getByText("Este campo es requerido")).toBeInTheDocument();
    const input = screen.getByRole("textbox");
    expect(input).toHaveAttribute("aria-invalid", "true");
  });

  it("debe mostrar el texto de ayuda cuando se proporciona", () => {
    render(<Input helperText="Ingresa tu nombre completo" />);
    expect(screen.getByText("Ingresa tu nombre completo")).toBeInTheDocument();
  });

  it("no debe mostrar helperText cuando hay un error", () => {
    render(
      <Input
        error="Error"
        helperText="Este texto no debería aparecer"
      />
    );
    expect(screen.getByText("Error")).toBeInTheDocument();
    expect(
      screen.queryByText("Este texto no debería aparecer")
    ).not.toBeInTheDocument();
  });

  it("debe permitir escribir texto", async () => {
    const user = userEvent.setup();
    render(<Input />);
    const input = screen.getByRole("textbox") as HTMLInputElement;

    await user.type(input, "Texto de prueba");
    expect(input.value).toBe("Texto de prueba");
  });

  it("debe aceptar un id personalizado", () => {
    render(<Input id="custom-id" />);
    const input = screen.getByRole("textbox");
    expect(input).toHaveAttribute("id", "custom-id");
  });

  it("debe asociar el label con el input usando htmlFor", () => {
    render(<Input label="Email" id="email-input" />);
    const label = screen.getByText("Email");
    const input = screen.getByLabelText("Email");
    expect(label).toHaveAttribute("for", "email-input");
    expect(input).toHaveAttribute("id", "email-input");
  });

  it("debe aplicar clases personalizadas", () => {
    render(<Input className="custom-class" />);
    const input = screen.getByRole("textbox");
    expect(input.className).toContain("custom-class");
  });

  it("debe manejar diferentes tipos de input", () => {
    const { rerender, container } = render(<Input type="email" />);
    let input = screen.getByRole("textbox");
    expect(input).toHaveAttribute("type", "email");

    rerender(<Input type="password" />);
    // Los inputs de tipo password no tienen rol textbox, usamos querySelector
    input = container.querySelector('input[type="password"]') as HTMLInputElement;
    expect(input).toBeInTheDocument();
    expect(input).toHaveAttribute("type", "password");
  });
});

