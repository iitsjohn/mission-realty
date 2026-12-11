export type PropertyKind = "Apartment" | "House" | "Townhouse";

export type PublicProperty = {
  id: string;
  slug: string;
  name: string;
  neighborhood: string;
  address: string;
  kind: PropertyKind;
  monthlyRent: number;
  bedrooms: number;
  bathrooms: number;
  areaSqm: number;
  available: boolean;
  featured: boolean;
  description: string;
  amenities: string[];
  imageAlt: string;
};

export type PropertyFilters = {
  query?: string;
  kind?: string;
  bedrooms?: string;
  sort?: string;
};
