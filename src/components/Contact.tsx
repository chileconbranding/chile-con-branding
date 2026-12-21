"use client";

import { ArrowRight, ArrowUpRight } from "lucide-react";
import { track } from "./events";
import { FormEvent } from "react";
import { AvisoBreve } from "./Legal";
import Reveal from "./Reveal";

import { services } from "./Services";
const options = [...services, { title: "Marketing integral" }];
export default function Contact({
  service,
  goal,
  choose,
}: {
  service: number;
  goal: string;
  choose: (id: number) => void;
}) {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const message = [
      "Hola, soy " + data.get("name"),
      data.get("brand") && "Marca: " + data.get("brand"),
      "Me interesa " + data.get("service"),
      goal && "Objetivo: " + goal,
      data.get("budget") && "Presupuesto: " + data.get("budget"),
      data.get("start") && "Inicio: " + data.get("start"),
      data.get("message"),
      data.get("email") && "Correo: " + data.get("email"),
    ]
      .filter(Boolean)
      .join(String.fromCharCode(10));
    track("whatsapp_click", "cotizacion");
    window.location.assign(
      "https://wa.me/" +
        data.get("person") +
        "?text=" +
        encodeURIComponent(message),
    );
  };
  return (
    <section id="contacto" className="section contact">
      <div className="section__label">
        <span>06</span>
        <span>Contacto</span>
      </div>

      <div className="contact__grid">
        <div className="contact__intro">
          <Reveal>
            <h2>
              ¿Qué tienes
              <br />
              <span>en mente?</span>
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <p>Elige cómo empezar.</p>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="contact__links">
              <a href="https://wa.me/525543867399">
                Hablar por WhatsApp <ArrowUpRight size={18} />
              </a>
              <a href="#diagnostico">
                Hacer el diagnóstico <ArrowUpRight size={18} />
              </a>
              <a href="#cotiza">
                Pedir cotización <ArrowRight size={18} />
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal className="contact__form-wrapper" delay={0.15}>
          <form id="cotiza" className="contact-form" onSubmit={handleSubmit}>
            {goal && <strong>Objetivo seleccionado · {goal}</strong>}
            <div className="contact-form__row">
              <label>
                <span>Nombre</span>
                <input
                  type="text"
                  name="name"
                  maxLength={60}
                  pattern=".*\S.*"
                  placeholder="¿Cómo te llamas?"
                  required
                />
              </label>

              <label>
                <span>¿Qué necesitas?</span>
                <select
                  name="service"
                  required
                  value={options[service]?.title || ""}
                  onChange={(e) =>
                    choose(options.findIndex((v) => v.title === e.target.value))
                  }
                >
                  <option value="" disabled>
                    Selecciona un servicio
                  </option>
                  {options.map((v) => (
                    <option key={v.title}>{v.title}</option>
                  ))}
                </select>
              </label>
            </div>
            <label>
              <span>¿Con quién quieres hablar?</span>
              <select name="person">
                <option value="525543867399">
                  Luis Ángel Morales González
                </option>
                <option value="525549296453">
                  Aylin Alejandra Morales González
                </option>
              </select>
            </label>

            <details className="extra">
              <summary>Agregar detalles opcionales</summary>
              <div className="contact-form__row">
                <label>
                  <span>Marca</span>
                  <input
                    type="text"
                    name="brand"
                    maxLength={100}
                    placeholder="Nombre de tu marca"
                  />
                </label>
              </div>

              <label>
                <span>Correo electrónico (opcional)</span>
                <input
                  type="email"
                  name="email"
                  placeholder="hola@tumarca.com"
                />
              </label>

              <div className="contact-form__row">
                <label>
                  <span>Presupuesto en MXN</span>
                  <select name="budget">
                    <option value="">Por definir</option>
                    <option>Menos de $5,000</option>
                    <option>$5,000 a $10,000</option>
                    <option>$10,001 a $25,000</option>
                    <option>Más de $25,000</option>
                  </select>
                </label>
                <label>
                  <span>¿Cuándo empezamos?</span>
                  <select name="start">
                    <option value="">Por definir</option>
                    <option>Lo antes posible</option>
                    <option>Este mes</option>
                    <option>El próximo mes</option>
                    <option>En los próximos 3 meses</option>
                  </select>
                </label>
              </div>
              <label>
                <span>Cuéntanos sobre el proyecto (opcional)</span>
                <textarea
                  name="message"
                  placeholder="La idea, el problema y lo que te gustaría lograr..."
                  rows={3}
                  maxLength={500}
                />
              </label>
            </details>
            <AvisoBreve />
            <p>
              WhatsApp abrirá el mensaje para que lo revises antes de enviarlo.
            </p>
            <button type="submit" className="button button--dark">
              Continuar en WhatsApp
              <ArrowRight size={18} />
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
