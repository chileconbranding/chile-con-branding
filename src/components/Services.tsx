"use client";

import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { Fragment, useState } from "react";
import Reveal from "./Reveal";

const visuals = [
  "branding.webp",
  "social.webp",
  "estrategia.webp",
  "grafico.jpg",
  "digital.webp",
  "campanas.jpg",
  "audiovisual.jpg",
  "automatizacion.webp",
  "eventos.webp",
];
const descriptions = [
  "Papelería en blanco y turquesa",
  "Sesión de fotografía de producto",
  "Materiales de planificación de campaña",
  "Diseño y composición de una revista",
  "Prototipo del sitio de Chile con Branding con el inspector de código",
  "Pasarela de moda bajo un foco de luz",
  "Cámara de cine en una grabación",
  "Impresora térmica con la secuencia de recepción, respuesta y confirmación",
  "Mesa con decoración floral",
];
export const services = [
  {
    number: "01",
    title: "Branding",
    description:
      "Identidades visuales construidas desde el concepto: estrategia, logotipo, paleta, tipografía y sistema gráfico.",
    tag: "IDENTIDAD",
  },
  {
    number: "02",
    title: "Social media",
    description:
      "Contenido pensado para construir comunidad, contar historias y hacer que tu marca deje de publicar por publicar.",
    tag: "CONTENIDO",
  },
  {
    number: "03",
    title: "Estrategia",
    description:
      "Definimos qué decir, a quién, cómo y por qué para que cada acción tenga una dirección clara.",
    tag: "DIRECCIÓN",
  },
  {
    number: "04",
    title: "Diseño gráfico",
    description:
      "Piezas visuales para campañas, presentaciones, publicidad, materiales corporativos y comunicación digital.",
    tag: "DISEÑO",
  },
  {
    number: "05",
    title: "Desarrollo web",
    description:
      "Sitios rápidos, estratégicos y visualmente memorables que presentan tu marca y convierten visitas en oportunidades.",
    tag: "DIGITAL",
  },
  {
    number: "06",
    title: "Campañas creativas",
    description:
      "Ideas y conceptos para lanzamientos, temporadas y momentos que necesitan captar la atención.",
    tag: "CAMPAÑAS",
  },
  {
    number: "07",
    title: "Audiovisual",
    tag: "PRODUCCIÓN",
    description:
      "Del guion a la edición, creamos videos de producto, campañas y piezas para redes.",
  },
  {
    number: "08",
    title: "IA y automatización",
    tag: "PROCESOS",
    description:
      "Diseñamos asistentes para atender preguntas frecuentes, organizar solicitudes y dar seguimiento a prospectos.",
  },
  {
    number: "09",
    title: "¿Qué Plan?",
    tag: "EVENTOS",
    description:
      "Nuestra marca de eventos, decoración y experiencias. Organizamos activaciones, encuentros corporativos y celebraciones.",
  },
];

export default function Services({ choose }: { choose: (id: number) => void }) {
  const [activeService, setActiveService] = useState(0);

  return (
    <section id="servicios" className="section services">
      <div className="section__label section__label--light">
        <span>03</span>
        <span>Lo que hacemos</span>
      </div>

      <div className="services__heading">
        <Reveal>
          <h2>
            Servicios <span>creativos.</span></h2>
        </Reveal>

        <Reveal delay={0.1}>
          <p>
            Elige un servicio para ver qué incluye y pedir una cotización.
          </p>
        </Reveal>
      </div>

      <div className="services__layout">
        <div className="services__list">
          {services.map((service, index) => (
            <Fragment key={service.title}>
              <button
                className={
                  "service-row " +
                  (index === activeService ? "service-row--active" : "")
                }
                type="button"
                aria-pressed={index === activeService}
                onMouseEnter={(e) => {
                  if (
                    matchMedia("(hover:hover) and (min-width:1051px)").matches
                  )
                    setActiveService(index);
                }}
                onClick={(e) => {
                  const target = e.currentTarget;
                  setActiveService(index);
                  if (window.innerWidth <= 1050)
                    requestAnimationFrame(() =>
                      target.scrollIntoView({ block: "start" }),
                    );
                }}
              >
                <span className="service-row__number">{service.number}</span>
                <span className="service-row__title">{service.title}</span>
                <ArrowUpRight size={24} />
              </button>
              {index === activeService && (
                <div className="mobile-detail">
                  <p>{service.description}</p>
                  <img
                    className="sample"
                    src={"/" + visuals[index]}
                    alt={descriptions[index]}
                  />
                  <a
                    className="phone-consult"
                    onClick={() => choose(index)}
                    href={index === 8 ? "/proyectos/que-plan" : "#contacto"}
                  >
                    {index === 8
                      ? "Conoce ¿Qué Plan?"
                      : "Cotizar " + service.title}{" "}
                    <ArrowUpRight size={16} style={{display:"inline",verticalAlign:"middle"}} aria-hidden="true"/>
                  </a>
                </div>
              )}
            </Fragment>
          ))}
        </div>
        <motion.div
          className="service-preview"
          key={services[activeService].title}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
        >
          <div className="service-preview__tag">
            {services[activeService].tag}
          </div>

          <img
            className="sample"
            src={"/" + visuals[activeService]}
            alt={descriptions[activeService]}
          />
          <p>{services[activeService].description}</p>
          <a
            onClick={() => choose(activeService)}
            className="case-link"
            href={activeService === 8 ? "/proyectos/que-plan" : "#contacto"}
          >
            {activeService === 8
              ? "Conoce ¿Qué Plan?"
              : "Consultar este servicio"}{" "}
            <ArrowUpRight size={16} style={{display:"inline",verticalAlign:"middle"}} aria-hidden="true"/>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
