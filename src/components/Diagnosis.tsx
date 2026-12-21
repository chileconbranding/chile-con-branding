"use client";
import {ArrowUpRight} from "lucide-react";
import { useRef, useState } from "react";
import { services } from "./Services";
import { track } from "./events";

const goals = [
  {
    name: "Identidad",
    img: "identidad.webp",
    alt: "Etiqueta de marca sobre algodón blanco",
    question: "¿Qué te gustaría resolver primero?",
    paths: [
      [
        "Voy a lanzar mi marca",
        0,
        "Empezaría por el nombre, la personalidad y una identidad que funcione desde el primer empaque.",
      ],
      [
        "Mi imagen ya no me representa",
        0,
        "Revisaría qué reconocen tus clientes antes de cambiar el logo, los colores o la tipografía.",
      ],
      [
        "Cada pieza se ve distinta",
        3,
        "Crearía una guía de diseño y plantillas para que el equipo pueda repetir el estilo en cada pieza.",
      ],
    ],
  },
  {
    name: "Estrategia",
    img: "direccion.jpg",
    alt: "Revisión de propuestas creativas",
    question: "¿Dónde se traba tu estrategia?",
    paths: [
      [
        "No sé a quién dirigirme",
        2,
        "Entrevistaría a clientes actuales para detectar quién compra, por qué y qué objeciones se repiten.",
      ],
      [
        "Me cuesta explicar lo que vendo",
        2,
        "Probaría una frase de venta con clientes potenciales para comprobar si entienden la oferta.",
      ],
      [
        "Improviso lo que publico",
        1,
        "Organizaría un calendario mensual con ejemplos de producto, respuestas a dudas y llamadas a cotizar.",
      ],
    ],
  },
  {
    name: "Visibilidad",
    img: "visibilidad.webp",
    alt: "Bandera turquesa en una fachada",
    question: "¿Dónde necesitas que te descubran?",
    paths: [
      [
        "En redes sociales",
        1,
        "Probaría dos series de contenido y mediría cuáles generan visitas y conversaciones.",
      ],
      [
        "En un lanzamiento",
        5,
        "Diseñaría una idea de campaña y una secuencia de piezas para generar interés antes del lanzamiento.",
      ],
      [
        "En video",
        6,
        "Empezaría por una serie de videos cortos que muestren el producto en uso y respondan dudas reales.",
      ],
    ],
  },
  {
    name: "Ventas",
    img: "ventas.jpg",
    alt: "Compra en línea",
    question: "¿Dónde pierdes oportunidades?",
    paths: [
      [
        "Visitan mi web y no cotizan",
        4,
        "Simplificaría la ruta desde la oferta hasta la solicitud de cotización y mediría los clics.",
      ],
      [
        "No llegan suficientes consultas",
        5,
        "Probaría una campaña dirigida a un público concreto con una oferta clara y un único paso para pedir información.",
      ],
      [
        "Tardo en responder mensajes",
        7,
        "Automatizaría la primera respuesta y el registro de solicitudes, dejando las decisiones comerciales a tu equipo.",
      ],
    ],
  },
] as const;
const timing = [
  [
    "En dos semanas",
    "Primero haríamos una prueba pequeña con una pieza clave.",
  ],
  [
    "Este mes",
    "Podemos organizar una primera entrega y revisar la respuesta del público.",
  ],
  [
    "Sin fecha definida",
    "Empezaríamos por una revisión y un plan de prioridades.",
  ],
];
export default function Diagnosis({
  choose,
}: {
  choose: (id: number, goal: string) => void;
}) {
  const [answers, update] = useState<number[]>([]);
  const panel = useRef<HTMLDivElement>(null);
  const step = answers.length,
    goal = goals[answers[0] ?? 0],
    path = goal.paths[answers[1] ?? 0],
    service = services[path[1]].title,
    time = timing[answers[2] ?? 0];
  const choices =
    step === 0
      ? goals.map((g) => g.name)
      : step === 1
        ? goal.paths.map((p) => p[0])
        : timing.map((t) => t[0]);
  const summary = [goal.name, path[0], time[0]].join(" · ");
  const msg = [
    "Hola, hice el diagnóstico de Chile con Branding.",
    summary,
    "Me recomendaron " + service + ".",
    path[2],
    time[1],
    "¿Podemos hablar del proyecto?",
  ].join("\n");
  function move(next: number[]) {
    update(next);
    if (next.length === 1) track("diagnostico_inicio", goals[next[0]].name);
    if (next.length === 3) track("diagnostico_completo", service);
    requestAnimationFrame(() => {
      const el = panel.current;
      el?.focus({ preventScroll: true });
      if (
        el &&
        (el.getBoundingClientRect().top < 80 ||
          el.getBoundingClientRect().bottom > innerHeight)
      )
        el.scrollIntoView({ block: "nearest" });
    });
  }
  return (
    <section id="diagnostico" className="quiz22">
      <div className="question22">
        <small>Diagnóstico de marca</small>
        <h2>
          ¿Qué le falta
          <br />
          <em>a tu marca?</em>
        </h2>
        <img src={"/" + goal.img} alt={goal.alt} loading="lazy" />
        <div className="quizBody" ref={panel} tabIndex={-1} aria-live="polite">
          <div className="progress22">
            <span>
              {step === 3
                ? "Tu recomendación"
                : "Pregunta 0" + (step + 1) + " / 03"}
            </span>
            {step > 0 && (
              <button onClick={() => move(answers.slice(0, -1))}>
                ← Atrás
              </button>
            )}
          </div>
          {step < 3 ? (
            <>
              <h3>
                {
                  [
                    "¿Cuál es tu prioridad?",
                    goal.question,
                    "¿Cuándo te gustaría empezar?",
                  ][step]
                }
              </h3>
              <div className="paths" key={step}>
                {choices.map((v, i) => (
                  <button key={v} onClick={() => move([...answers, i])}>
                    {v}
                    <span aria-hidden="true"><ArrowUpRight size={16} style={{display:"inline",verticalAlign:"middle"}} aria-hidden="true"/></span>
                  </button>
                ))}
              </div>
            </>
          ) : (
            <>
              <h3>{service}</h3>
              <p>
                {path[2]} {time[1]}
              </p>
              <a
                className="button button--dark"
                target="_blank"
                rel="noreferrer"
                href={
                  "https://wa.me/525543867399?text=" + encodeURIComponent(msg)
                }
              >
                Compartir por WhatsApp <ArrowUpRight size={16} style={{display:"inline",verticalAlign:"middle"}} aria-hidden="true"/>
              </a>
              <div className="again">
                <a href="#cotiza" onClick={() => choose(path[1], summary)}>
                  Pedir cotización
                </a>
                <button onClick={() => move([])}>Reiniciar</button>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
