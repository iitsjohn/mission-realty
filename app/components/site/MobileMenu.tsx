import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router";
import { ArrowUpRight, Menu, X } from "lucide-react";

const navItems = [
  { to: "/properties", label: "Homes" },
  { to: "/services", label: "Services" },
  { to: "/about", label: "About" },
  { to: "/faq", label: "FAQ" },
];

const MobileMenu = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setMenuOpen(false);
    }

    document.addEventListener("keydown", closeOnEscape);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <button
        className="icon-button md:hidden"
        type="button"
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        aria-expanded={menuOpen}
        aria-controls="mobile-navigation"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? <X size={21} /> : <Menu size={21} />}
      </button>

      <button
        type="button"
        aria-label="Close menu"
        // aria-hidden={!menuOpen}
        tabIndex={menuOpen ? 0 : -1}
        onClick={() => setMenuOpen(false)}
        className={`fixed inset-0 z-40 bg-black/40 transition-opacity duration-300 motion-reduce:transition-none md:hidden ${menuOpen ? "opacity-100" : "pointer-events-none opacity-0"}`}
      />

      <nav
        id="mobile-navigation"
        inert={!menuOpen}
        // aria-hidden={!menuOpen}
        aria-label="Mobile navigation"
        className={`fixed right-0 top-0 z-50 flex h-screen w-[min(88vw,360px)] flex-col bg-white px-6 py-5 shadow-2xl transition-transform duration-300 ease-out motion-reduce:transition-none md:hidden ${menuOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="mb-4 flex items-center justify-end">
          <button
            className="icon-button"
            type="button"
            aria-label="Close menu"
            onClick={() => setMenuOpen(false)}
          >
            <X size={20} />
          </button>
        </div>
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            onClick={() => setMenuOpen(false)}
            className="border-b border-neutral-100 py-3 text-sm font-medium text-ink"
          >
            {item.label}
          </NavLink>
        ))}
        <Link
          className="button button-dark mt-4"
          to="/contact"
          onClick={() => setMenuOpen(false)}
        >
          List your property <ArrowUpRight size={15} />
        </Link>
      </nav>
    </>
  );
};

export default MobileMenu;
