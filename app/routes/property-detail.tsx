import {
  ArrowLeft,
  ArrowUpRight,
  Bath,
  BedDouble,
  Check,
  MapPin,
  Ruler,
  ShieldCheck,
} from "lucide-react";
import { Link, useParams } from "react-router";
import { InquiryForm } from "../components/inquiries/inquiry-form";
import { previewProperties } from "../features/properties/data";
import { peso } from "../components/properties/property-card";

export function meta({ params }: { params: { slug?: string } }) {
  const property = previewProperties.find((item) => item.slug === params.slug);
  return [
    {
      title: property
        ? `${property.name} | Mission Realty`
        : "Home details | Mission Realty",
    },
    {
      name: "description",
      content: property?.description ?? "Explore a home with Mission Realty.",
    },
  ];
}

export default function PropertyDetail() {
  const { slug = "" } = useParams();
  const property = previewProperties.find((item) => item.slug === slug);

  if (!property)
    return (
      <section className="mx-auto flex min-h-[60vh] max-w-7xl flex-col items-start justify-center px-5 py-16 sm:px-8 lg:px-12">
        <p className="eyebrow">Home not found</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight">
          This place isn’t here yet.
        </h1>
        <p className="mt-3 text-muted">
          It may have moved, or this link needs another look.
        </p>
        <Link className="button button-dark mt-6" to="/properties">
          <ArrowLeft size={16} /> Back to all homes
        </Link>
      </section>
    );

  return (
    <article className="page-container">
      <Link
        className="inline-flex items-center gap-2 text-sm font-medium underline underline-offset-4"
        to="/properties"
      >
        <ArrowLeft size={16} /> Homes
      </Link>
      <div className="mt-5 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">
            {property.kind} · {property.neighborhood}
          </p>
          <h1 className="mt-1 text-3xl font-semibold tracking-tight sm:text-4xl">
            {property.name}
          </h1>
          <p className="mt-2 flex items-center gap-1.5 text-sm text-muted">
            <MapPin size={16} />
            {property.address}
          </p>
        </div>
        <span className="rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-800">
          Available to rent
        </span>
      </div>

      <div className="mt-6 overflow-hidden rounded-2xl bg-soft">
        <img
          className="aspect-[1.8/1] max-h-[560px] w-full object-cover"
          src="/images/property-placeholder.svg"
          alt={property.imageAlt}
        />
      </div>

      <div className="grid gap-10 py-8 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-16">
        <div>
          <div className="flex flex-wrap gap-x-7 gap-y-3 border-b border-neutral-200 pb-6 text-sm">
            <span className="inline-flex items-center gap-2">
              <BedDouble size={18} />
              {property.bedrooms ? `${property.bedrooms} bedrooms` : "Studio"}
            </span>
            <span className="inline-flex items-center gap-2">
              <Bath size={18} />
              {property.bathrooms} bathrooms
            </span>
            <span className="inline-flex items-center gap-2">
              <Ruler size={17} />
              {property.areaSqm} m²
            </span>
            <span className="inline-flex items-center gap-2">
              <ShieldCheck size={18} />
              Managed with care
            </span>
          </div>
          <section className="border-b border-neutral-200 py-7">
            <h2 className="text-xl font-semibold">About this home</h2>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">
              {property.description}
            </p>
          </section>
          <section className="py-7">
            <h2 className="text-xl font-semibold">What this place offers</h2>
            <ul className="mt-5 grid gap-4 sm:grid-cols-2">
              {property.amenities.map((amenity) => (
                <li key={amenity} className="flex items-center gap-3 text-sm">
                  <Check size={17} className="text-forest" />
                  {amenity}
                </li>
              ))}
            </ul>
          </section>
          <p className="rounded-xl bg-soft p-4 text-xs leading-5 text-muted">
            Listing content is sample preview data. Confirm availability,
            pricing, and property details when the backend is connected.
          </p>
        </div>
        <aside className="h-fit rounded-2xl border border-neutral-200 p-6 shadow-[0_4px_18px_rgba(0,0,0,0.08)] lg:sticky lg:top-6">
          <p>
            <strong className="text-2xl font-semibold">
              ₱{peso.format(property.monthlyRent)}
            </strong>
            <span className="text-sm text-muted"> / month</span>
          </p>
          <p className="mt-2 text-sm leading-6 text-muted">
            Interested in this home? Send a note to ask about next steps.
          </p>
          <InquiryForm
            propertySlug={property.slug}
            compact
            buttonLabel="Ask about this home"
          />
          <Link
            className="mt-4 inline-flex items-center gap-1 text-sm font-medium underline underline-offset-4"
            to="/contact"
          >
            Another question? <ArrowUpRight size={15} />
          </Link>
        </aside>
      </div>
    </article>
  );
}
