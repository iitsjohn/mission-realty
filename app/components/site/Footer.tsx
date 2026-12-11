import { Link } from "react-router";
import Logo from "./Logo";

const footer = () => {
  return (
    <footer className="border-t border-neutral-200 bg-soft">
      <div className="mx-auto flex max-w-7xl flex-col gap-7 p-5 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
        <div className="flex items-center gap-2">
          <Logo />
          <p className="text-xs text-muted">Good places. Good people.</p>
        </div>

        <span className="text-xs text-muted">
          © {new Date().getFullYear()} 804 Property &amp; Living
        </span>
      </div>
    </footer>
  );
};

export default footer;
