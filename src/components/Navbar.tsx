"use client";

import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";

import { useEffect, useState } from "react";

const links = [
  { label: "Diagnóstico", href: "#diagnostico" },
  { label: "Nosotros", href: "#nosotros" },
  { label: "Servicios", href: "#servicios" },
  { label: "Proyectos", href: "#proyectos" },
  { label: "¿Qué Plan?", href: "/proyectos/que-plan" },
  { label: "Proceso", href: "#proceso" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const escape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", escape);
    const updateNavbar = () => setScrolled(window.scrollY > 40);

    updateNavbar();
    window.addEventListener("scroll", updateNavbar);

    return () => { window.removeEventListener("keydown", escape);
    window.removeEventListener("scroll", updateNavbar); };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <motion.header
        className={`navbar ${scrolled ? "navbar--scrolled" : ""}`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <a href="#inicio" className="navbar__logo" aria-label="Ir al inicio">
          <img
            src="/logo.png"
            alt="Chile con Branding"
            className="navbar__logo-image"
          ></img>
        </a>

        <nav className="navbar__desktop" aria-label="Navegación principal">
          {links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <a href="#contacto" className="button button--small navbar__cta">
          Hablemos
          <ArrowUpRight size={16} />
        </a>

        <button
          type="button"
          className="navbar__menu-button"
          onClick={() => setOpen(true)}
          aria-label="Abrir menú"
          aria-expanded={open}
        >
          <Menu size={24} />
        </button>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="mobile-menu"
            initial={{ opacity: 0, y: "-100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "-100%" }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="mobile-menu__top">
              <span>Chile con Branding</span>

              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Cerrar menú"
              >
                <X size={28} />
              </button>
            </div>

            <nav aria-label="Navegación móvil">
              {links.map((link, index) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.12 + index * 0.06 }}
                >
                  <a href={link.href} onClick={() => setOpen(false)}>
                    <span>0{index + 1}</span>
                    {link.label}
                  </a>
                </motion.div>
              ))}
            </nav>

            <div className="mobile-menu__footer">
              <p>Branding, estrategia y contenido con sabor.</p>
              <span>Ciudad de México</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
