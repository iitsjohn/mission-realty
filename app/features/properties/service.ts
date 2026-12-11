import { previewProperties } from "./data";
import type { PropertyFilters, PublicProperty } from "./types";

/** Replace this preview adapter with Supabase queries when the project is configured. */
export async function getPublicProperties(
  filters: PropertyFilters = {},
): Promise<PublicProperty[]> {
  const query = filters.query?.trim().toLowerCase();

  const matches = previewProperties.filter((property) => {
    const matchesQuery =
      !query ||
      `${property.name} ${property.neighborhood} ${property.kind}`
        .toLowerCase()
        .includes(query);
    const matchesKind = !filters.kind || property.kind === filters.kind;
    const matchesBedrooms =
      !filters.bedrooms || property.bedrooms >= Number(filters.bedrooms);
    return property.available && matchesQuery && matchesKind && matchesBedrooms;
  });

  if (filters.sort === "rent-low")
    return matches.sort((a, b) => a.monthlyRent - b.monthlyRent);
  if (filters.sort === "rent-high")
    return matches.sort((a, b) => b.monthlyRent - a.monthlyRent);
  return matches;
}

export async function getPublicProperty(slug: string) {
  return previewProperties.find((property) => property.slug === slug) ?? null;
}
