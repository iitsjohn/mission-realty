import { useEffect, useState } from "react";
import { ArrowUpDown, Search, SlidersHorizontal } from "lucide-react";
import { useSearchParams } from "react-router";
import { PropertyCard } from "../components/properties/property-card";
import { getPublicProperties } from "../features/properties/service";
import type { PublicProperty } from "../features/properties/types";

export function meta() {
  return [
    { title: "Homes for rent | Mission Realty" },
    {
      name: "description",
      content: "Browse welcoming homes managed with care by Mission Realty.",
    },
  ];
}

export default function Properties() {
  const [params, setParams] = useSearchParams();
  const [properties, setProperties] = useState<PublicProperty[]>([]);
  const [loading, setLoading] = useState(true);
  const query = params.get("q") ?? "";
  const kind = params.get("kind") ?? "";
  const bedrooms = params.get("beds") ?? "";
  const sort = params.get("sort") ?? "recommended";

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    getPublicProperties({ query, kind, bedrooms, sort }).then((results) => {
      if (mounted) {
        setProperties(results);
        setLoading(false);
      }
    });
    return () => {
      mounted = false;
    };
  }, [query, kind, bedrooms, sort]);

  function update(key: string, value: string) {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { preventScrollReset: true });
  }

  return (
    <div className="page-container">
      <section className="border-b border-neutral-200 pb-7">
        <p className="eyebrow">Mission Realty</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
          Find a home for your next chapter
        </h1>
        <p className="mt-2 text-sm text-muted">
          Explore considered spaces in neighborhoods you’ll love.
        </p>
      </section>

      <section className="py-7" aria-label="Find a home">
        <div className="flex flex-wrap gap-3">
          <label className="flex min-h-12 min-w-56 flex-1 items-center gap-3 rounded-lg border border-neutral-300 px-4 sm:max-w-sm">
            <Search size={17} className="shrink-0 text-muted" />
            <span className="sr-only">Search homes</span>
            <input
              value={query}
              onChange={(event) => update("q", event.target.value)}
              placeholder="Search by area or home"
              className="min-w-0 flex-1 border-0 bg-transparent text-sm outline-none placeholder:text-neutral-400"
            />
          </label>
          <label className="flex min-h-12 items-center gap-2 rounded-lg border border-neutral-300 px-3">
            <SlidersHorizontal size={15} className="text-muted" />
            <span className="sr-only">Property type</span>
            <select
              value={kind}
              onChange={(event) => update("kind", event.target.value)}
              className="max-w-40 bg-transparent text-sm outline-none"
            >
              <option value="">All home types</option>
              <option>Apartment</option>
              <option>House</option>
              <option>Townhouse</option>
            </select>
          </label>
          <label className="flex min-h-12 items-center rounded-lg border border-neutral-300 px-3">
            <span className="sr-only">Minimum bedrooms</span>
            <select
              value={bedrooms}
              onChange={(event) => update("beds", event.target.value)}
              className="max-w-40 bg-transparent text-sm outline-none"
            >
              <option value="">Any bedrooms</option>
              <option value="1">1+ bedroom</option>
              <option value="2">2+ bedrooms</option>
              <option value="3">3+ bedrooms</option>
              <option value="4">4+ bedrooms</option>
            </select>
          </label>
          <label className="flex min-h-12 items-center gap-2 rounded-lg border border-neutral-300 px-3">
            <ArrowUpDown size={15} className="text-muted" />
            <span className="sr-only">Sort homes</span>
            <select
              value={sort}
              onChange={(event) => update("sort", event.target.value)}
              className="max-w-44 bg-transparent text-sm outline-none"
            >
              <option value="recommended">Recommended</option>
              <option value="rent-low">Rent: low to high</option>
              <option value="rent-high">Rent: high to low</option>
            </select>
          </label>
        </div>
      </section>

      <section className="pb-16">
        <div className="mb-5 flex items-center justify-between gap-3">
          <h2 className="text-lg font-semibold">Places to explore</h2>
          <span className="text-sm text-muted">
            {properties.length} {properties.length === 1 ? "home" : "homes"}
          </span>
        </div>
        {loading ? (
          <div className="py-20 text-center text-sm text-muted" role="status">
            Finding places…
          </div>
        ) : properties.length ? (
          <div className="grid gap-x-6 gap-y-9 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {properties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl bg-soft px-6 py-16 text-center">
            <Search size={25} className="mx-auto text-muted" />
            <h3 className="mt-4 text-lg font-semibold">No homes found</h3>
            <p className="mt-1 text-sm text-muted">
              Try a different search or clear your filters.
            </p>
            <button
              className="button button-outline mt-5"
              type="button"
              onClick={() => setParams({})}
            >
              Clear filters
            </button>
          </div>
        )}
        <p className="mt-8 text-xs text-muted">
          These listings are sample preview content. Availability, pricing, and
          details will be confirmed when the live property service is connected.
        </p>
      </section>
    </div>
  );
}
