"use client";
import { useState, useEffect } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
const series = [
  "01-blazer",
  "02-bolsa",
  "03-backstage",
  "04-salsa",
  "05-silla",
];
export default function Hero() {
  const [frame, set] = useState(0);
  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    const timer = setInterval(() => {
      if (!document.hidden && !reduce.matches && scrollY < innerHeight)
        set((i) => (i + 1) % series.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);
  return (
    <section id="inicio" className="cover2">
      <div className="shoot">
        <div className="frames" aria-hidden="true">
          {series.map((file, i) => (
            <img
              key={file}
              className={i === frame ? "visible-shot" : ""}
              src={"/hero/" + file + ".webp"}
              fetchPriority={i === 0 ? "high" : "low"}
              alt=""
            />
          ))}
        </div>
        <div className="headline">
          <div className="imprint">
            Estudio creativo <i /> Ciudad de México
          </div>
          <h1>
            TU MARCA<em>sin estrategia</em>NI PICA.
          </h1>
        </div>
      </div>
      <div className="lead2">
        <aside className="studio-letter">
          <img src="/chile.png" alt="" />
          <strong>Una nota del estudio.</strong>
          <p>
            Tu negocio ya tiene algo que lo hace <em>diferente.</em> Nuestro
            trabajo es conseguir que los demás también lo vean.
          </p>
          <small>Chile con Branding</small>
        </aside>
        <div>
          <a className="button button--dark" href="#proyectos">
            Ver proyectos <ArrowDown size={16} />
          </a>
          <a href="#diagnostico" className="under">
            Diagnóstico <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
