import { formatCurrency, formatAddress, truncateText } from "@/lib/utils/formatters";

describe("formatters", () => {
  describe("formatCurrency", () => {
    it("debe formatear un número como moneda mexicana", () => {
      expect(formatCurrency(1234567.89)).toContain("$");
      expect(formatCurrency(1234567.89)).toContain("1,234,567");
    });

    it("debe manejar números enteros", () => {
      const result = formatCurrency(1000000);
      expect(result).toContain("$");
      expect(result).toContain("1,000,000");
    });

    it("debe manejar números decimales", () => {
      const result = formatCurrency(1234.56);
      expect(result).toContain("$");
    });

    it("debe manejar el número cero", () => {
      const result = formatCurrency(0);
      expect(result).toContain("$");
    });
  });

  describe("formatAddress", () => {
    it("debe retornar la dirección sin cambios si está bien formateada", () => {
      const address = "Calle Principal 123";
      expect(formatAddress(address)).toBe("Calle Principal 123");
    });

    it("debe eliminar espacios en blanco al inicio y final", () => {
      const address = "  Calle Principal 123  ";
      expect(formatAddress(address)).toBe("Calle Principal 123");
    });
  });

  describe("truncateText", () => {
    it("debe truncar un texto que excede la longitud máxima", () => {
      const text = "Este es un texto muy largo";
      const result = truncateText(text, 10);
      expect(result.length).toBeLessThanOrEqual(13); // 10 + "..."
      expect(result).toContain("...");
    });

    it("no debe truncar un texto que no excede la longitud máxima", () => {
      const text = "Texto corto";
      expect(truncateText(text, 20)).toBe("Texto corto");
    });

    it("debe manejar texto vacío", () => {
      expect(truncateText("", 10)).toBe("");
    });
  });
});

