import { memo, useCallback, useEffect, useMemo, useState } from "react";
import type { NavLinkItem } from "../../types/ui";

const NAV_LINKS: ReadonlyArray<NavLinkItem> = [
  { href: "#inicio", label: "Inicio" },
  { href: "#mision", label: "Misión y Visión" },
  { href: "#nosotros", label: "Nosotros" },
  { href: "#servicios", label: "Servicios" },
  { href: "#respaldo", label: "Resultados" },
  { href: "#contacto", label: "Contacto" }
];

function HeaderComponent() {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [isMobile, setIsMobile] = useState<boolean>(() => window.innerWidth < 768);
  const links = useMemo(() => NAV_LINKS, []);

  const closeMenu = useCallback(() => {
    setIsOpen(false);
  }, []);

  const toggleMenu = useCallback(() => {
    setIsOpen((prev) => !prev);
  }, []);

  useEffect(() => {
    const onResize = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      if (!mobile) {
        setIsOpen(false);
      }
    };

    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("nav-open", isMobile && isOpen);
    return () => document.body.classList.remove("nav-open");
  }, [isMobile, isOpen]);

  return (
    <header className="main-header">
      <nav className="navbar" aria-label="Navegación principal">
        <div className="navbar-left">
          <a href="index.html" className="logo-link" aria-label="Inicio - CHH Penalistas">
            <img
              src="/1logo chh web 001.svg"
              alt="CHH Penalistas"
              width={176}
              height={60}
              decoding="async"
              fetchPriority="high"
              style={{ height: "60px", width: "auto" }}
            />
          </a>
        </div>

        <ul className={`nav-menu${isOpen ? " active" : ""}`} id="primary-menu" aria-hidden={isMobile && !isOpen}>
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} onClick={closeMenu}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <button
          className={`menu-toggle${isOpen ? " active" : ""}`}
          id="mobile-menu"
          type="button"
          aria-label="Abrir menú de navegación"
          aria-controls="primary-menu"
          aria-expanded={isOpen}
          onClick={toggleMenu}
        >
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </button>
      </nav>
    </header>
  );
}

export const Header = memo(HeaderComponent);

