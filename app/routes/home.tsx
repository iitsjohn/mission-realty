import { useEffect, useState, type FormEvent } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  MapPin,
  Search,
  ShieldCheck,
  Star,
} from "lucide-react";
import { Link, useNavigate } from "react-router";
import { PropertyCard } from "../components/properties/property-card";
import { getPublicProperties } from "../features/properties/service";
import type { PublicProperty } from "../features/properties/types";

export function meta() {
  return [
    { title: "Mission Realty | Find a place that feels like yours" },
    {
      name: "description",
      content:
        "Explore welcoming homes and thoughtful property care with Mission Realty.",
    },
  ];
}

export default function Home() {
  const navigate = useNavigate();
  const [featured, setFeatured] = useState<PublicProperty[]>([]);
  const [query, setQuery] = useState("");

  useEffect(() => {
    getPublicProperties().then((properties) =>
      setFeatured(
        properties.filter((property) => property.featured).slice(0, 3),
      ),
    );
  }, []);

  function searchHomes(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    navigate(
      `/properties${query.trim() ? `?q=${encodeURIComponent(query.trim())}` : ""}`,
    );
  }

  return (
    <>
      <section className="page-container grid lg:gap-16 lg:grid-cols-[1fr_1.05fr] items-center gap-12">
        <div className="max-w-xl">
          <span className="eyebrow">
            <span className="size-2 rounded-full bg-accent" /> Find a place to
            belong
          </span>
          <h1 className="mt-5 max-w-lg text-5xl font-semibold leading-[1.04] tracking-[-0.055em] sm:text-6xl lg:text-7xl">
            Find your place in the <span className="text-accent">world.</span>
          </h1>
          <p className="mt-5 max-w-md text-base leading-7 text-muted sm:text-lg">
            Discover homes that make everyday living feel a little more like
            you.
          </p>
          <form
            onSubmit={searchHomes}
            className="mt-8 flex flex-col gap-3 rounded-2xl border border-neutral-200 bg-white p-3 shadow-[0_8px_30px_rgba(0,0,0,0.08)] sm:flex-row sm:items-center sm:rounded-full sm:py-2 sm:pl-5"
          >
            <label className="flex min-h-12 flex-1 items-center gap-3 px-2">
              <MapPin size={19} className="shrink-0 text-muted" />
              <span className="sr-only">Search by area or home name</span>
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Where do you want to live?"
                className="min-w-0 flex-1 border-0 bg-transparent text-sm outline-none placeholder:text-neutral-400"
              />
            </label>
            <button
              className="button button-accent w-full sm:w-auto sm:rounded-full"
              type="submit"
            >
              <Search size={17} /> Search
            </button>
          </form>
          <div className="mt-7 flex items-center gap-3 text-sm text-muted">
            <span className="grid size-10 place-items-center rounded-full bg-accent-soft text-accent">
              <ShieldCheck size={19} />
            </span>
            <span>
              <strong className="block font-semibold text-ink">
                A more personal way to find home
              </strong>
              <span>Thoughtful homes, cared for by real people.</span>
            </span>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-2xl">
          <div className="overflow-hidden rounded-3xl bg-soft">
            <img
              src="/images/property-placeholder.svg"
              alt="Illustration of a welcoming modern home"
              className="aspect-[1.2/1] w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-5 left-4 rounded-2xl bg-white px-5 py-4 shadow-lg sm:left-8 sm:px-6">
            <div className="flex items-center gap-2 text-sm font-semibold">
              <Star size={16} fill="currentColor" className="text-amber-500" />{" "}
              Thoughtful stays start here
            </div>
            <p className="mt-1 text-xs text-muted">
              A home that feels like yours
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-20 pt-16 sm:px-8 lg:px-12 lg:pb-24">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="eyebrow">A few good places</span>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
              Homes guests love
            </h2>
          </div>
          <Link
            to="/properties"
            className="inline-flex items-center gap-2 text-sm font-semibold underline underline-offset-4 hover:text-accent"
          >
            Explore all homes <ArrowUpRight size={16} />
          </Link>
        </div>
        <div className="grid gap-x-6 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
        <div className="mt-12 flex justify-center">
          <Link
            className="button button-outline rounded-lg px-7"
            to="/properties"
          >
            Show all homes <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}
