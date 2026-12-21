"use client";
import { useState } from "react";
const options = [
  [
    "Identidad",
    "Branding",
    "Si tapas tu logo, ¿te reconocen? Revisamos tus piezas y definimos qué colores, tipografías y tono mantener desde la primera publicación hasta el empaque.",
    "identidad",
    0,
  ],
  [
    "Estrategia",
    "Estrategia de marca",
    "Si cada semana empiezas de cero, el primer paso es elegir a quién hablarle, qué ofrecer y qué respuesta esperas. Con eso armamos el calendario de tu próximo mes.",
    "direccion",
    2,
  ],
  [
    "Visibilidad",
    "Social media",
    "Si tus clientes todavía no te descubren, probamos distintos formatos y mensajes para llegar a quienes podrían comprarte. Revisamos qué contenido lleva visitas a tu perfil.",
    "visibilidad",
    1,
  ],
  [
    "Ventas",
    "Desarrollo web",
    "Si recibes visitas y pocas solicitudes, revisamos el camino desde el anuncio hasta la cotización. Diseñamos una página con una oferta clara y un paso sencillo para contactarte.",
    "ventas",
    4,
  ],
] as const;
export default function Diagnosis({
  choose,
}: {
  choose: (service: number, goal: string) => void;
}) {
  const [idx, set] = useState(0);
  const [goal, title, body, picture, id] = options[idx];
  return (
    <section id="diagnostico" className="diagnosis">
      <div>
        <small>Punto de partida</small>
        <h2>
          ¿Qué le falta
          <br />
          <em>a tu marca?</em>
        </h2>
        <div className="choices">
          {options.map(([name], i) => (
            <button key={name} aria-pressed={idx === i} onClick={() => set(i)}>
              {name}
            </button>
          ))}
        </div>
        <div aria-live="polite" className="answer">
          <h3>{title}</h3>
          <p>{body}</p>
        </div>
        <a
          className="button button--dark"
          href="#contacto"
          onClick={() => choose(id, goal)}
        >
          Cotizar {title.toLowerCase()} ↗
        </a>
      </div>
      <img
        key={picture}
        src={"/" + picture + (idx===0 || idx===2 ? ".webp" : ".jpg")}
        alt={
          [
            "Etiqueta tejida turquesa en una camiseta blanca",
            "Revisión de piezas en equipo",
            "Bandera de Chile con Branding en una fachada",
            "Compra en línea con tarjeta",
          ][idx]
        }
        className={"diagnostic-" + idx}
      />
    </section>
  );
}
