"use client";
import PageTurn from "./PageTurn";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
export const cases = [
  {
    slug: "traficargo",
    name: "Traficargo Internacional",
    category: "Cliente · Marketing integral",
    img: "/traficargo.png",
    title: "Una marca, de la campaña a la cotización.",
    brief:
      "Somos la agencia de marketing de Traficargo Internacional. Trabajamos con su equipo en la estrategia de marca, la investigación de mercado y la prospección comercial.",
    work: "Llevamos esa estrategia a campañas, diseño gráfico, redes sociales, producción audiovisual, desarrollo web bilingüe y automatización con IA. Revisamos las métricas para decidir qué mensajes y servicios impulsar.",
    service: 9,
    link: "https://www.traficargo.com.mx/",
    action: "Visitar Traficargo",
  },
  {
    slug: "que-plan",
    name: "¿Qué Plan?",
    category: "Marca propia · Eventos",
    img: "/qp.png",
    title: "Del primer vistazo al primer mensaje.",
    brief:
      "Quien planea una fiesta y quien organiza un lanzamiento necesitan resolver preguntas distintas. La página tenía que ayudar a ambos a imaginar el evento y explicar qué necesitan.",
    work: "Combinamos fotografía en blanco y negro con acentos naranja. Separamos los tipos de evento y llevamos los datos de la celebración a un mensaje de WhatsApp que el visitante puede revisar.",
    service: 4,
    link: "/que-plan",
    action: "Explorar ¿Qué Plan?",
  },
  {
    slug: "chile-con-branding",
    name: "Chile con Branding",
    category: "Marca propia · Dirección creativa",
    img: "/logo.png",
    title: "¿Cómo se envuelve una estrategia?",
    brief:
      "Para presentar nuestros servicios en diciembre partimos de un gesto familiar, abrir un regalo. Queríamos que la persona descubriera la propuesta al deslizar el carrusel.",
    work: "El listón negro y el papel turquesa se abren en cuatro tiempos. Dentro aparecen aplicaciones de marca y un calendario de contenido. El propio carrusel muestra cómo trabajamos una campaña.",
    service: 5,
    link: "https://www.instagram.com/chileconbranding/",
    action: "Ver Instagram",
  },
];

function Mark({ index }: { index: number }) {
  const c = cases[index];
  return (
    <a className={"mark mark-" + index} href={"/proyectos/" + c.slug}>
      <div className="logo-field">
        <img
          className="scene"
          loading="lazy"
          src={index === 1 ? "/event000.webp" : "/estudio-editorial.jpg"}
          alt=""
        />
        <img className="brand-sign" src={c.img} alt={c.name} />
      </div>
      <div className="legend">
        <span>{c.category}</span>
        <ArrowUpRight aria-hidden />
      </div>
    </a>
  );
}
export function Portfolio() {
  return (
    <section className="section folio" id="proyectos">
      <div className="section__label">
        <span>01</span>Trabajo para clientes{" "}
        <i className="register" aria-hidden="true" />
      </div>
      <a className="client-feature mark-0" href="/proyectos/traficargo">
        <img
          className="devices"
          src="/trafi-dispositivos.jpg"
          alt="Simulación de la web de Traficargo en computadora y celular"
        />
        <div className="client-copy">
          <div className="samples">
            <img
              loading="lazy"
              src="/trafi-linkedin.webp"
              alt="Carga consolidada en LinkedIn"
            />
            <img
              loading="lazy"
              src="/trafi-seguro.webp"
              alt="Campaña de seguro"
            />
          </div>
          <small>Marketing integral</small>
          <h2>
            Traficargo
            <br />
            <em>Internacional</em>
          </h2>
          <p>
            Con Traficargo conectamos la prospección y las campañas de carga y
            seguros con una web que permite cotizar en español e inglés.
          </p>
          <span>
            Ver campañas y sitio web <ArrowUpRight size={19} />
          </span>
        </div>
      </a>
    </section>
  );
}
export function Brands() {
  return (
    <section className="section brands" id="marcas">
      <div className="section__label">Nuestras marcas</div>
      <div className="brand-pair">
        <Mark index={1} />
        <Mark index={2} />
      </div>
    </section>
  );
}
export function CasePage({ index }: { index: number }) {
  const c = cases[index],
    other = cases[(index + 1) % cases.length],
    [slide, set] = useState(0);
  return (
    <main className="study">
      <PageTurn key={index} number={index + 1} title={c.name} />
      <nav>
        <a href={index === 0 ? "/#proyectos" : "/#marcas"}>
          {index === 0 ? "← Proyectos" : "← Nuestras marcas"}
        </a>
        <a href="/">
          <img width="160" src="/logo.png" alt="Chile con Branding" />
        </a>
      </nav>
      <article>
        <div>
          <small>
            Proyecto 0{index + 1} · {c.category}
          </small>
          <h1>{c.name}</h1>
          <h2>{c.title}</h2>
          <p>{c.brief}</p>
          <div className="case-work">
            <p>{c.work}</p>
            {index === 0 && (
              <p className="delivery">
                Trabajo publicado en esta ficha · 2 piezas de campaña y 2
                versiones del sitio, en español e inglés.
              </p>
            )}
          </div>
          <a className="case-link" href={c.link}>
            {c.action} <ArrowUpRight size={16} style={{display:"inline",verticalAlign:"middle"}} aria-hidden="true"/>
          </a>
        </div>
        <div className="viewer">
          {index === 0 ? (
            <>
              <div>
                {["LinkedIn", "Campaña", "Web ES", "Web EN"].map((lang, i) => (
                  <button
                    key={lang}
                    aria-pressed={slide === i}
                    onClick={() => set(i)}
                  >
                    {lang}
                  </button>
                ))}
              </div>
              <div className="trafi-work">
                {" "}
                <img
                  src={
                    [
                      "/trafi-linkedin.webp",
                      "/trafi-seguro.webp",
                      "/trafi0.jpg",
                      "/trafi1.jpg",
                    ][slide]
                  }
                  alt={
                    [
                      "Publicación de carga consolidada para LinkedIn",
                      "Campaña de seguro para mercancías",
                      "Movemos el mundo",
                      "Moving the world",
                    ][slide]
                  }
                />
              </div>
              <p className="tc-caption" aria-live="polite">
                {
                  [
                    "Carga consolidada · Hablamos a quienes exportan pocas tarimas y necesitan compartir espacio en un contenedor.",
                    "Seguro de carga · Presentamos la protección de mercancías como parte de la planificación de un envío.",
                    "Sitio en español · Acceso a los servicios y a la solicitud de cotización desde la portada.",
                    "Sitio en inglés · Adaptamos los contenidos y la navegación para clientes internacionales.",
                  ][slide]
                }
              </p>{" "}
            </>
          ) : index === 1 ? (
            <>
              <img src="/event021.webp" alt="Celebración con pastel" />
              <p>Celebraciones sociales · ¿Qué Plan?</p>
            </>
          ) : (
            <>
              <img
                src={"/p" + (slide + 6) + ".webp"}
                alt={
                  [
                    "Regalo con listón",
                    "Primera abertura",
                    "Revelación de la marca",
                    "Campaña de fin de año",
                  ][slide]
                }
              />
              <div>
                <button
                  aria-label="Anterior"
                  onClick={() => set((slide + 3) % 4)}
                >
                  ←
                </button>
                <span aria-live="polite">{slide + 1} / 4</span>
                <button
                  aria-label="Siguiente"
                  onClick={() => set((slide + 1) % 4)}
                >
                  →
                </button>
              </div>
            </>
          )}
        </div>
      </article>
      <nav>
        <a
          className="button button--dark"
          href={"/?servicio=" + c.service + "#contacto"}
        >
          {index === 0
            ? "Cotizar marketing integral"
            : "Cotizar un proyecto similar"}{" "}
          <ArrowUpRight size={16} style={{display:"inline",verticalAlign:"middle"}} aria-hidden="true"/>
        </a>
        <a href={"/proyectos/" + other.slug}>
          {index === 2 ? "Cliente" : "Marca propia"} · {other.name} →
        </a>
      </nav>
    </main>
  );
}
