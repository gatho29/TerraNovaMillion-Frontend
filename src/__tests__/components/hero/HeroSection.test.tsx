/**
 * Pruebas unitarias para el componente HeroSection
 */

import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { ReactNode, ImgHTMLAttributes } from "react";
import HeroSection from "@/components/hero/HeroSection";
import type { Property } from "@/types/property";

// Mock de Next.js Image
jest.mock("next/image", () => {
  return function MockImage(props: ImgHTMLAttributes<HTMLImageElement>) {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { fill, unoptimized, priority, ...imgProps } = props as ImgHTMLAttributes<HTMLImageElement> & {
      fill?: boolean;
      unoptimized?: boolean;
      priority?: boolean;
    };
    // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
    return <img {...imgProps} />;
  };
});

// Mock de useHeroCarousel
jest.mock("@/hooks/useHeroCarousel", () => ({
  useHeroCarousel: jest.fn(),
}));

// Mock de HeroSearchCard
jest.mock("@/components/hero/HeroSearchCard", () => {
  return function MockHeroSearchCard({
    heroQuery,
    onQueryChange,
    onSubmit,
  }: {
    heroQuery: string;
    onQueryChange: (value: string) => void;
    onSubmit: (event: React.FormEvent<HTMLFormElement>) => void;
  }) {
    return (
      <div data-testid="hero-search-card">
        <input
          data-testid="hero-search-input"
          value={heroQuery}
          onChange={(e) => onQueryChange(e.target.value)}
        />
        <button
          data-testid="hero-search-submit"
          onClick={(e) => {
            e.preventDefault();
            onSubmit(e as unknown as React.FormEvent<HTMLFormElement>);
          }}
        >
          Buscar
        </button>
      </div>
    );
  };
});

// Mock de HeroHighlight
jest.mock("@/components/hero/HeroHighlight", () => {
  return function MockHeroHighlight({
    description,
    price,
    href,
  }: {
    description: string;
    price: number | null;
    href?: string;
  }) {
    return (
      <div data-testid="hero-highlight">
        <p>{description}</p>
        {price && <p>{price}</p>}
        {href && <a href={href}>Ver propiedad</a>}
      </div>
    );
  };
});

import { useHeroCarousel } from "@/hooks/useHeroCarousel";

const mockUseHeroCarousel = useHeroCarousel as jest.MockedFunction<typeof useHeroCarousel>;

const mockProperties: Property[] = [
  {
    id: "prop-1",
    idOwner: "owner-1",
    name: "Casa Moderna",
    addressProperty: "Calle 123, Bogotá",
    priceProperty: 1500000000,
    imageUrl: "https://example.com/image1.jpg",
  },
  {
    id: "prop-2",
    idOwner: "owner-2",
    name: "Apartamento Chicó",
    addressProperty: "Carrera 15, Bogotá",
    priceProperty: 2000000000,
    imageUrl: "https://example.com/image2.jpg",
  },
];

describe("HeroSection", () => {
  const mockOnQueryChange = jest.fn();
  const mockOnSearchSubmit = jest.fn();
  const mockHandleHeroIndexChange = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    mockUseHeroCarousel.mockReturnValue({
      heroProperties: mockProperties,
      heroIndex: 0,
      prevHeroIndex: 0,
      isTransitioning: false,
      handleHeroIndexChange: mockHandleHeroIndexChange,
    });
  });

  it("debe renderizar la sección hero", () => {
    const { container } = render(
      <HeroSection
        properties={mockProperties}
        heroQuery=""
        onQueryChange={mockOnQueryChange}
        onSearchSubmit={mockOnSearchSubmit}
      />
    );
    const section = container.querySelector("section");
    expect(section).toBeInTheDocument();
  });

  it("debe renderizar HeroSearchCard", () => {
    render(
      <HeroSection
        properties={mockProperties}
        heroQuery="Bogotá"
        onQueryChange={mockOnQueryChange}
        onSearchSubmit={mockOnSearchSubmit}
      />
    );
    expect(screen.getByTestId("hero-search-card")).toBeInTheDocument();
  });

  it("debe renderizar HeroHighlight con la propiedad actual", () => {
    render(
      <HeroSection
        properties={mockProperties}
        heroQuery=""
        onQueryChange={mockOnQueryChange}
        onSearchSubmit={mockOnSearchSubmit}
      />
    );
    expect(screen.getByTestId("hero-highlight")).toBeInTheDocument();
    expect(screen.getByText("Calle 123, Bogotá")).toBeInTheDocument();
  });

  it("debe mostrar controles de navegación cuando hay más de una propiedad", () => {
    render(
      <HeroSection
        properties={mockProperties}
        heroQuery=""
        onQueryChange={mockOnQueryChange}
        onSearchSubmit={mockOnSearchSubmit}
      />
    );
    expect(screen.getByLabelText("Ver propiedad anterior")).toBeInTheDocument();
    expect(screen.getByLabelText("Ver propiedad siguiente")).toBeInTheDocument();
  });

  it("no debe mostrar controles de navegación cuando hay una sola propiedad", () => {
    mockUseHeroCarousel.mockReturnValue({
      heroProperties: [mockProperties[0]],
      heroIndex: 0,
      prevHeroIndex: 0,
      isTransitioning: false,
      handleHeroIndexChange: mockHandleHeroIndexChange,
    });

    render(
      <HeroSection
        properties={[mockProperties[0]]}
        heroQuery=""
        onQueryChange={mockOnQueryChange}
        onSearchSubmit={mockOnSearchSubmit}
      />
    );
    expect(screen.queryByLabelText("Ver propiedad anterior")).not.toBeInTheDocument();
    expect(screen.queryByLabelText("Ver propiedad siguiente")).not.toBeInTheDocument();
  });

  it("debe llamar handleHeroIndexChange al hacer clic en el botón anterior", async () => {
    const user = userEvent.setup();
    render(
      <HeroSection
        properties={mockProperties}
        heroQuery=""
        onQueryChange={mockOnQueryChange}
        onSearchSubmit={mockOnSearchSubmit}
      />
    );

    const prevButton = screen.getByLabelText("Ver propiedad anterior");
    await user.click(prevButton);

    expect(mockHandleHeroIndexChange).toHaveBeenCalledWith(1); // (0 - 1 + 2) % 2 = 1
  });

  it("debe llamar handleHeroIndexChange al hacer clic en el botón siguiente", async () => {
    const user = userEvent.setup();
    render(
      <HeroSection
        properties={mockProperties}
        heroQuery=""
        onQueryChange={mockOnQueryChange}
        onSearchSubmit={mockOnSearchSubmit}
      />
    );

    const nextButton = screen.getByLabelText("Ver propiedad siguiente");
    await user.click(nextButton);

    expect(mockHandleHeroIndexChange).toHaveBeenCalledWith(1); // (0 + 1) % 2 = 1
  });

  it("debe renderizar la imagen de la propiedad actual", () => {
    render(
      <HeroSection
        properties={mockProperties}
        heroQuery=""
        onQueryChange={mockOnQueryChange}
        onSearchSubmit={mockOnSearchSubmit}
      />
    );
    const image = screen.getByAltText("Casa Moderna");
    expect(image).toBeInTheDocument();
    expect(image).toHaveAttribute("src", "https://example.com/image1.jpg");
  });

  it("debe usar fallback image cuando no hay propiedad", () => {
    mockUseHeroCarousel.mockReturnValue({
      heroProperties: [],
      heroIndex: 0,
      prevHeroIndex: 0,
      isTransitioning: false,
      handleHeroIndexChange: mockHandleHeroIndexChange,
    });

    render(
      <HeroSection
        properties={[]}
        heroQuery=""
        onQueryChange={mockOnQueryChange}
        onSearchSubmit={mockOnSearchSubmit}
      />
    );
    const image = screen.getByAltText("Hero TerraNova");
    expect(image).toBeInTheDocument();
  });

  it("debe pasar heroQuery a HeroSearchCard", () => {
    render(
      <HeroSection
        properties={mockProperties}
        heroQuery="Bogotá"
        onQueryChange={mockOnQueryChange}
        onSearchSubmit={mockOnSearchSubmit}
      />
    );
    const input = screen.getByTestId("hero-search-input") as HTMLInputElement;
    expect(input.value).toBe("Bogotá");
  });

  it("debe llamar onQueryChange cuando se cambia el query en HeroSearchCard", async () => {
    const user = userEvent.setup();
    render(
      <HeroSection
        properties={mockProperties}
        heroQuery=""
        onQueryChange={mockOnQueryChange}
        onSearchSubmit={mockOnSearchSubmit}
      />
    );

    const input = screen.getByTestId("hero-search-input");
    await user.type(input, "Bogotá");

    expect(mockOnQueryChange).toHaveBeenCalled();
  });

  it("debe llamar onSearchSubmit cuando se envía el formulario", async () => {
    const user = userEvent.setup();
    render(
      <HeroSection
        properties={mockProperties}
        heroQuery="Bogotá"
        onQueryChange={mockOnQueryChange}
        onSearchSubmit={mockOnSearchSubmit}
      />
    );

    const submitButton = screen.getByTestId("hero-search-submit");
    await user.click(submitButton);

    expect(mockOnSearchSubmit).toHaveBeenCalled();
  });
});
