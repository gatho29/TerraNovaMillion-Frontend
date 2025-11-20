/**
 * Utilidad para cache simple en memoria
 * Útil para almacenar resultados de API y evitar peticiones redundantes
 */

interface CacheEntry<T> {
  data: T;
  timestamp: number;
  expiresAt: number;
}

class SimpleCache {
  private cache: Map<string, CacheEntry<unknown>> = new Map();
  private defaultTTL: number = 5 * 60 * 1000; // 5 minutos por defecto

  /**
   * Obtiene un valor del cache si existe y no ha expirado
   * @param key - Clave del cache
   * @returns Valor cacheado o null si no existe o expiró
   */
  get<T>(key: string): T | null {
    const entry = this.cache.get(key);
    if (!entry) return null;

    const now = Date.now();
    if (now > entry.expiresAt) {
      this.cache.delete(key);
      return null;
    }

    return entry.data as T;
  }

  /**
   * Almacena un valor en el cache
   * @param key - Clave del cache
   * @param data - Datos a almacenar
   * @param ttl - Tiempo de vida en milisegundos (opcional)
   */
  set<T>(key: string, data: T, ttl?: number): void {
    const now = Date.now();
    const expiresAt = now + (ttl || this.defaultTTL);

    this.cache.set(key, {
      data,
      timestamp: now,
      expiresAt,
    });
  }

  /**
   * Elimina una entrada del cache
   * @param key - Clave a eliminar
   */
  delete(key: string): void {
    this.cache.delete(key);
  }

  /**
   * Limpia todo el cache
   */
  clear(): void {
    this.cache.clear();
  }

  /**
   * Limpia entradas expiradas del cache
   */
  cleanExpired(): void {
    const now = Date.now();
    for (const [key, entry] of this.cache.entries()) {
      if (now > entry.expiresAt) {
        this.cache.delete(key);
      }
    }
  }
}

// Instancia singleton del cache
export const cache = new SimpleCache();

// Limpiar cache expirado cada minuto
if (typeof window !== "undefined") {
  setInterval(() => {
    cache.cleanExpired();
  }, 60 * 1000);
}

