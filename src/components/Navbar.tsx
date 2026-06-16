import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import MaterialIcon from "./ui";

type NavLink = {
  label: string;
  to: string;
};

const links: NavLink[] = [
  { label: "Home", to: "/" },
  { label: "Projects", to: "/projects" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

type NavbarProps = {
  active?: "home" | "about" | "projects" | "contact";
  hideOnScroll?: boolean;
};

export default function Navbar({ active, hideOnScroll = false }: NavbarProps) {
  const location = useLocation();
  const navRef = useRef<HTMLElement>(null);
  const lastScroll = useRef(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!hideOnScroll) return;

    const nav = navRef.current;
    if (!nav) return;

    const onScroll = () => {
      const currentScroll = window.pageYOffset;

      if (currentScroll <= 0) {
        nav.classList.remove("-translate-y-full");
        lastScroll.current = currentScroll;
        return;
      }

      if (
        currentScroll > lastScroll.current &&
        !nav.classList.contains("-translate-y-full")
      ) {
        nav.classList.add("-translate-y-full");
      } else if (
        currentScroll < lastScroll.current &&
        nav.classList.contains("-translate-y-full")
      ) {
        nav.classList.remove("-translate-y-full");
      }

      lastScroll.current = currentScroll;
    };

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, [hideOnScroll]);

  const isActive = (link: NavLink) => {
    if (active) {
      if (active === "home" && link.to === "/") return true;
      if (active === "about" && link.to === "/about") return true;
      if (active === "projects" && link.to === "/projects") return true;
      if (active === "contact" && link.to === "/contact") return true;
      return false;
    }
    return location.pathname === link.to;
  };

  const handleNavLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <nav
      ref={navRef}
      className={`fixed top-0 z-50 w-full border-b border-stroke-subtle bg-surface/80 backdrop-blur-md transition-transform duration-300 ${
        hideOnScroll ? "" : ""
      }`}
    >
      <div className="mx-auto flex h-16 max-w-container-max items-center justify-between px-margin-mobile md:px-margin-desktop">
        <Link
          to="/"
          className="flex-shrink-0 font-headline-sm text-headline-sm font-bold text-primary text-sm md:text-base"
        >
          OLUTAYO AJAYI
        </Link>

        {/* Desktop Menu */}
        <div className="hidden items-center gap-8 md:flex md:gap-10">
          {links.map((link) => {
            const href = link.to;
            const activeLink = isActive(link);

            return (
              <Link
                key={link.label}
                to={href}
                className={`font-label-caps text-label-caps text-sm transition-colors ${
                  activeLink
                    ? "border-b-2 border-secondary pb-1 font-bold text-secondary"
                    : "text-on-surface-variant hover:text-primary"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-4 md:gap-6">
          <a
            href="/Olutayo_Ajayi_Flutter_Dev_Resume.pdf"
            download
            className="hidden scale-95 rounded-lg bg-primary px-6 py-2 font-label-caps text-label-caps text-xs sm:text-sm text-on-primary transition-all duration-300 hover:scale-100 hover:bg-secondary active:scale-90 md:inline-block"
          >
            Download Resume
          </a>

          {/* Mobile Menu Button */}
          <button
            type="button"
            className="md:hidden p-2 text-on-surface-variant hover:text-primary"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <MaterialIcon name={mobileMenuOpen ? "close" : "menu"} />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="border-t border-stroke-subtle bg-surface md:hidden">
          <div className="flex flex-col gap-0">
            {links.map((link) => {
              const activeLink = isActive(link);

              return (
                <Link
                  key={link.label}
                  to={link.to}
                  onClick={handleNavLinkClick}
                  className={`px-margin-mobile py-3 font-label-caps text-label-caps text-sm border-b border-stroke-subtle/50 transition-colors ${
                    activeLink
                      ? "bg-secondary/10 font-bold text-secondary"
                      : "text-on-surface-variant hover:bg-surface-container"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <a
              href="/Olutayo_Ajayi_Flutter_Dev_Resume.pdf"
              download
              className="w-full mx-margin-mobile my-3 scale-100 rounded-lg bg-primary px-6 py-2 font-label-caps text-label-caps text-xs text-on-primary transition-all duration-300 hover:bg-secondary"
            >
              Download Resume
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
