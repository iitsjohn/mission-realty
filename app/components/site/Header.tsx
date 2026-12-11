import { Link, NavLink } from "react-router";
import { ArrowUpRight } from "lucide-react";
import Logo from "./Logo";
import MobileMenu from "./MobileMenu";

export default function Header() {
  const navItems = [
    { to: "/properties", label: "Homes" },
    { to: "/services", label: "Services" },
    { to: "/about", label: "About" },
    { to: "/faq", label: "FAQ" },
  ];

  return (
    <header className="fixed w-full top-0 z-30 border-b border-neutral-200 bg-white/95">
      <nav className="mx-auto flex py-3 max-w-7xl items-center justify-between gap-4 px-5 ">
        <Logo />

        <div
          className="hidden items-center gap-7 md:flex"
          aria-label="Main navigation"
        >
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `text-sm font-medium transition hover:text-ink ${isActive ? "text-ink" : "text-muted"}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <Link
            className="button button-dark hidden min-h-11 rounded-lg px-4 text-xs sm:inline-flex"
            to="/contact"
          >
            List your property <ArrowUpRight size={15} />
          </Link>
          <MobileMenu />
        </div>
      </nav>
    </header>
  );
}
