import { useState } from "react";
import { Link } from "react-router";
import { Menu, X } from "lucide-react";

const links = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/#faqs", label: "FAQs" },
  { to: "/blog", label: "Stories" },
  { to: "/contact", label: "Contact" },
];

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#2D0050]/10 bg-[#FFF9ED]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-5 px-4 py-3 sm:px-6 lg:px-8">
        <Link to="/" aria-label="ChopASAP home" onClick={() => setIsMenuOpen(false)}>
          <img
            src="/chopasap-logo.png"
            alt="ChopASAP"
            className="h-14 w-32 object-contain object-left sm:h-16 sm:w-40"
          />
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Main navigation">
          {links.map(({ to, label }) => (
            <Link
              key={label}
              to={to}
              className="text-sm font-semibold text-[#2D0050]/75 transition-colors hover:text-[#F06000]"
            >
              {label}
            </Link>
          ))}
        </nav>

        <a
          href="https://www.app.chopasap.com"
          className="hidden rounded-full bg-[#2D0050] px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#F06000] sm:inline-flex"
        >
          Order online
        </a>

        <button
          type="button"
          className="inline-flex rounded-full border border-[#2D0050]/15 p-2 text-[#2D0050] md:hidden"
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>

      {isMenuOpen && (
        <nav className="border-t border-[#2D0050]/10 bg-[#FFF9ED] px-5 pb-5 pt-2 md:hidden" aria-label="Mobile navigation">
          {links.map(({ to, label }) => (
            <Link
              key={label}
              to={to}
              onClick={() => setIsMenuOpen(false)}
              className="block border-b border-[#2D0050]/10 py-3 font-semibold text-[#2D0050]"
            >
              {label}
            </Link>
          ))}
          <a
            href="https://www.app.chopasap.com"
            className="mt-4 inline-flex rounded-full bg-[#2D0050] px-5 py-3 font-bold text-white"
          >
            Order online
          </a>
        </nav>
      )}
    </header>
  );
};

export default Header;
