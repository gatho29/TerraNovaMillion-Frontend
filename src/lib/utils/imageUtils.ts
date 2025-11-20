export const FALLBACK_IMAGE = "/image/imgagen-defaul.png";

function isValidUrl(url: string): boolean {
  try {
    if (url.startsWith("/")) {
      return true;
    }
    new URL(url);
    return true;
  } catch {
    return false;
  }
}

/**
 * Detecta si una URL es externa (no es una ruta relativa)
 * @param url - URL a verificar
 * @returns true si es una URL externa
 */
export function isExternalUrl(url: string): boolean {
  if (!url || url.startsWith("/")) {
    return false;
  }
  try {
    const urlObj = new URL(url);
    if (urlObj.hostname === "localhost" || urlObj.hostname === "127.0.0.1") {
      return false;
    }
    if (typeof window !== "undefined") {
      return urlObj.hostname !== window.location.hostname;
    }
    return true;
  } catch {
    return false;
  }
}

export function getImageUrl(imageUrl: string | null | undefined): string {
  if (!imageUrl || imageUrl.trim() === "") {
    return FALLBACK_IMAGE;
  }
  
  const trimmedUrl = imageUrl.trim();
  

  if (!isValidUrl(trimmedUrl)) {
    return FALLBACK_IMAGE;
  }
  
  return trimmedUrl;
}

export function handleImageError(
  event: React.SyntheticEvent<HTMLImageElement, Event>,
  fallbackSrc: string = FALLBACK_IMAGE
): void {
  const target = event.currentTarget;
  if (target.src !== fallbackSrc) {
    target.src = fallbackSrc;
  }
}

