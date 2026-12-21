"use client";

import { motion } from "motion/react";
import { ArrowDown, ArrowUpRight } from "lucide-react";

export default function Hero() {
  return (
    <section id="inicio" className="hero">
      <div className="hero__noise" />

      <div className="hero__eyebrow">
        <span>Estudio creativo independiente</span>
        <span>Ciudad de México</span>
      </div>

      <div className="hero__grid">
        <div className="hero__content">
          <motion.p
            className="hero__kicker"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35 }}
          >
            Branding · Estrategia · Contenido
          </motion.p>

          <h1 className="hero__title">
            <span className="hero__title-mask">
              <motion.span
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{
                  duration: 0.9,
                  delay: 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                TU MARCA
              </motion.span>
            </span>

            <span className="hero__title-mask">
              <motion.span
                className="hero__title-serif"
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{
                  duration: 0.9,
                  delay: 0.22,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                sin estrategia
              </motion.span>
            </span>

            <span className="hero__title-mask">
              <motion.span
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{
                  duration: 0.9,
                  delay: 0.34,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                NI PICA.
              </motion.span>
            </span>
          </h1>

          <motion.div
            className="hero__bottom"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.75, duration: 0.7 }}
          >
            <p>
              Diseñamos identidades, campañas y sitios web para que tus clientes
              entiendan qué ofreces y cómo contratarte.
            </p>

            <div className="hero__buttons">
              <a href="#proyectos" className="button button--dark">
                Ver proyectos
                <ArrowDown size={17} />
              </a>

              <a href="#diagnostico" className="button button--ghost">
                ¿Qué necesita mi marca?
                <ArrowUpRight size={17} />
              </a>
            </div>
          </motion.div>
        </div>

        <img
          className="cover-mobile"
          src="/portada.webp"
          alt="Chile turquesa bajo una revista de arquitectura"
        />
      </div>
    </section>
  );
}
