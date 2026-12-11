import { Link } from "react-router";

const Logo = () => {
  return (
    <Link
      className="group flex shrink-0 items-center gap-1"
      to="/"
      aria-label="Mission Realty home"
    >
      <img
        src="/images/logo.webp"
        alt=""
        className="size-11"
        fetchPriority="high"
      />
      <span className="whitespace-nowrap font-logo text-base font-bold leading-[0.9] tracking-[0.015em] text-ink sm:text-lg">
        Mission
        <br /> Realty
      </span>
    </Link>
  );
};

export default Logo;
