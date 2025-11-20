/**
 * Pruebas unitarias para el componente PropertyDetailHeader
 */

import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import PropertyDetailHeader from "@/components/properties/detail/PropertyDetailHeader";
import type { Property } from "@/types/property";

// Mock de next/navigation
const mockPush = jest.fn();
jest.mock("next/navigation", () => ({
  useRouter: () => ({
    push: mockPush,
  }),
}));

const mockProperty: Property = {
  id: "prop-123",
  idOwner: "owner-456",
  name: "Casa Moderna en Chicó",
  addressProperty: "Calle 123, Chicó Norte, Bogotá",
  priceProperty: 1500000000,
  imageUrl: "https://example.com/image.jpg",
};

describe("PropertyDetailHeader", () => {
  beforeEach(() => {
    mockPush.mockClear();
  });

  it("debe renderizar el nombre de la propiedad", () => {
    render(<PropertyDetailHeader property={mockProperty} />);
    expect(screen.getByText("Casa Moderna en Chicó")).toBeInTheDocument();
  });

  it("debe renderizar el precio formateado", () => {
    render(<PropertyDetailHeader property={mockProperty} />);
    expect(screen.getByText(/\$1,500,000,000/)).toBeInTheDocument();
  });

  it("debe renderizar el botón de volver", () => {
    render(<PropertyDetailHeader property={mockProperty} />);
    expect(screen.getByText("← Volver a la lista")).toBeInTheDocument();
  });

  it("debe navegar a la página principal cuando se hace clic en el botón de volver", async () => {
    const user = userEvent.setup();
    render(<PropertyDetailHeader property={mockProperty} />);
    
    const backButton = screen.getByText("← Volver a la lista");
    await user.click(backButton);
    
    expect(mockPush).toHaveBeenCalledWith("/");
  });

  it("debe renderizar el título como h1", () => {
    render(<PropertyDetailHeader property={mockProperty} />);
    const heading = screen.getByRole("heading", { level: 1 });
    expect(heading).toBeInTheDocument();
    expect(heading).toHaveTextContent("Casa Moderna en Chicó");
  });
});

