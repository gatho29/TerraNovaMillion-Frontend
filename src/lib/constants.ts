export const ITEMS_PER_PAGE = 6;

export const COLLECTIONS = [
  { id: "destacados", label: "Destacados" },
  { id: "coleccion", label: "TerraNova Collection" },
  { id: "penthouse", label: "Penthouse" },
  { id: "terrazas", label: "Terrazas" },
  { id: "jardines", label: "Jardines" },
] as const;

export type CollectionId = (typeof COLLECTIONS)[number]["id"];

