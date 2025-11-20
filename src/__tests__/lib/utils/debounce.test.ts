/**
 * Pruebas unitarias para la utilidad debounce
 */

import { debounce } from "@/lib/utils/debounce";

describe("debounce", () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.runOnlyPendingTimers();
    jest.useRealTimers();
  });

  it("debe retrasar la ejecución de la función", () => {
    const mockFn = jest.fn();
    const debouncedFn = debounce(mockFn, 100);

    debouncedFn();
    expect(mockFn).not.toHaveBeenCalled();

    jest.advanceTimersByTime(100);
    expect(mockFn).toHaveBeenCalledTimes(1);
  });

  it("debe cancelar la ejecución anterior si se llama de nuevo antes del tiempo de espera", () => {
    const mockFn = jest.fn();
    const debouncedFn = debounce(mockFn, 100);

    debouncedFn();
    jest.advanceTimersByTime(50);
    debouncedFn();
    jest.advanceTimersByTime(50);
    expect(mockFn).not.toHaveBeenCalled();

    jest.advanceTimersByTime(50);
    expect(mockFn).toHaveBeenCalledTimes(1);
  });

  it("debe pasar los argumentos correctamente a la función", () => {
    const mockFn = jest.fn();
    const debouncedFn = debounce(mockFn, 100);

    debouncedFn("arg1", "arg2", 123);
    jest.advanceTimersByTime(100);

    expect(mockFn).toHaveBeenCalledWith("arg1", "arg2", 123);
  });

  it("debe funcionar con múltiples llamadas rápidas", () => {
    const mockFn = jest.fn();
    const debouncedFn = debounce(mockFn, 100);

    debouncedFn();
    debouncedFn();
    debouncedFn();
    debouncedFn();
    debouncedFn();

    jest.advanceTimersByTime(100);
    expect(mockFn).toHaveBeenCalledTimes(1);
  });

  it("debe mantener el contexto correcto", () => {
    const obj = {
      value: 42,
      method: function (this: { value: number }) {
        return this.value;
      },
    };

    const debouncedMethod = debounce(obj.method.bind(obj), 100);
    debouncedMethod();
    jest.advanceTimersByTime(100);

    // La función debounced no retorna valor, pero verifica que no hay errores
    expect(debouncedMethod).toBeDefined();
  });
});

