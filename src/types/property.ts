/**
 * Tipos TypeScript para las propiedades inmobiliarias
 * Estos tipos corresponden con los DTOs del backend
 */

export interface PropertyOwner {
  idOwner: string;
  name: string;
  address?: string | null;
  photo?: string | null;
  birthday?: string | null;
}

export interface PropertyImage {
  id: string;
  idProperty: string;
  file: string | null;
  enabled: boolean;
}

export interface PropertyTrace {
  id: string;
  idProperty: string;
  dateSale: string | null;
  name: string;
  value: number;
  tax: number;
}

export interface Property {
  id: string;
  idOwner: string;
  name: string;
  addressProperty: string;
  priceProperty: number;
  codeInternal?: string | null;
  year?: number | null;
  imageUrl?: string | null;
  owner?: PropertyOwner | null;
  images?: PropertyImage[];
  traces?: PropertyTrace[];
}


export interface PropertyOwnerDTO {
  idOwner?: string | number;
  ownerId?: string | number;
  name?: string;
  address?: string | null;
  photo?: string | null;
  birthday?: string | null;
}

export interface PropertyImageDTO {
  idPropertyImage?: string | number;
  id?: string | number;
  idProperty?: string | number;
  propertyId?: string | number;
  file?: string | null;
  url?: string | null;
  imageUrl?: string | null;
  enabled?: boolean | number | null;
}

export interface PropertyTraceDTO {
  idPropertyTrace?: string | number;
  id?: string | number;
  idProperty?: string | number;
  propertyId?: string | number;
  dateSale?: string | null;
  date?: string | null;
  name?: string;
  value?: number | string;
  tax?: number | string;
}

export interface PropertyApiDTO {
  id?: string | number;
  idProperty?: string | number;
  propertyId?: string | number;
  name?: string;
  address?: string;
  addressProperty?: string;
  price?: number | string;
  priceProperty?: number | string;
  codeInternal?: string | null;
  year?: number | string | null;
  idOwner?: string | number;
  ownerId?: string | number;
  owner?: PropertyOwnerDTO | null;
  ownerNavigation?: PropertyOwnerDTO | null;
  propertyImages?: PropertyImageDTO[] | null;
  images?: PropertyImageDTO[] | null;
  propertyTraces?: PropertyTraceDTO[] | null;
  traces?: PropertyTraceDTO[] | null;
  imageUrl?: string | null;
}


export interface PropertyFilters {
  name?: string;
  addressProperty?: string;
  minPrice?: number;
  maxPrice?: number;
}


export type PropertiesResponse = Property[];


export type PropertyResponse = Property;

