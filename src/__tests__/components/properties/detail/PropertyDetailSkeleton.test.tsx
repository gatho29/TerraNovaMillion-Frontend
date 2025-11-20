/**
 * Pruebas unitarias para el componente PropertyDetailSkeleton
 */

import { render } from "@testing-library/react";
import PropertyDetailSkeleton from "@/components/properties/detail/PropertyDetailSkeleton";

describe("PropertyDetailSkeleton", () => {
  it("debe renderizar el skeleton", () => {
    const { container } = render(<PropertyDetailSkeleton />);
    expect(container.firstChild).toBeInTheDocument();
  });

  it("debe tener la clase animate-pulse en los elementos skeleton", () => {
    const { container } = render(<PropertyDetailSkeleton />);
    const pulseElements = container.querySelectorAll(".animate-pulse");
    expect(pulseElements.length).toBeGreaterThan(0);
  });

  it("debe renderizar el skeleton de la imagen principal", () => {
    const { container } = render(<PropertyDetailSkeleton />);
    const imageSkeleton = container.querySelector(".h-64.md\\:h-96");
    expect(imageSkeleton).toBeInTheDocument();
  });

  it("debe renderizar el skeleton del contenido", () => {
    const { container } = render(<PropertyDetailSkeleton />);
    const contentSkeleton = container.querySelector(".p-6");
    expect(contentSkeleton).toBeInTheDocument();
  });

  it("debe tener la estructura correcta del contenedor", () => {
    const { container } = render(<PropertyDetailSkeleton />);
    const mainContainer = container.querySelector(".container");
    expect(mainContainer).toBeInTheDocument();
    expect(mainContainer?.className).toContain("max-w-4xl");
  });
});

