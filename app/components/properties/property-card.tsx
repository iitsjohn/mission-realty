import { ArrowUpRight, BedDouble, MapPin, Ruler, Star } from "lucide-react";
import { Link } from "react-router";
import type { PublicProperty } from "../../features/properties/types";

const peso = new Intl.NumberFormat("en-PH", { maximumFractionDigits: 0 });

export function PropertyCard({ property }: { property: PublicProperty }) {
  return (
    <article className="property-card group">
      <Link
        to={`/properties/${property.slug}`}
        className="relative block overflow-hidden rounded-xl bg-soft"
        aria-label={`View ${property.name}`}
      >
        <img
          src="/images/property-placeholder.svg"
          alt={property.imageAlt}
          loading="lazy"
          className="aspect-[1.08/1] w-full object-cover transition duration-300 group-hover:scale-[1.03]"
        />
        <span className="absolute left-3 top-3 rounded-md bg-white/95 px-3 py-1.5 text-xs font-semibold shadow-sm">
          {property.kind}
        </span>
        <span className="absolute right-3 top-3 grid size-9 place-items-center rounded-full bg-white/90 text-ink">
          <ArrowUpRight size={17} />
        </span>
      </Link>
      <div className="pt-3">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="flex items-center gap-1 text-sm font-semibold">
              <MapPin size={14} className="text-muted" />
              {property.neighborhood}
            </p>
            <Link
              to={`/properties/${property.slug}`}
              className="mt-1 block text-sm text-muted hover:text-ink"
            >
              <h3 className="font-normal">{property.name}</h3>
            </Link>
          </div>
          <span className="flex shrink-0 items-center gap-1 text-sm">
            <Star size={14} fill="currentColor" className="text-ink" /> 4.9
          </span>
        </div>
        <div className="mt-2 flex flex-wrap items-center gap-x-3 text-xs text-muted">
          <span className="inline-flex items-center gap-1">
            <BedDouble size={14} />
            {property.bedrooms === 0 ? "Studio" : `${property.bedrooms} beds`}
          </span>
          <span>{property.bathrooms} bath</span>
          <span className="inline-flex items-center gap-1">
            <Ruler size={13} />
            {property.areaSqm} m²
          </span>
        </div>
        <p className="mt-3 text-sm">
          <strong className="font-semibold">
            ₱{peso.format(property.monthlyRent)}
          </strong>
          <span className="text-muted"> / month</span>
        </p>
      </div>
    </article>
  );
}

export { peso };
