"use client";
import { useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";

const posts = [
  "Servicios del estudio",
  "Tu negocio creció",
  "Estrategia digital",
  "Salsa extra creativa",
  "Chile editorial",
  "Visión",
];

export default function Instagram() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [active, set] = useState(0);
  function step(n: number) {
    set((i) => (i + n + posts.length) % posts.length);
  }
  return (
    <section className="section instagram">
      <div className="section__label">
        <span>05</span>
        <span>Instagram</span>
      </div>

      <div className="instagram__heading">
        <Reveal>
          <h2 className="display-title">
            ARCHIVO
            <br />
            <span>del estudio.</span>
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <a
            href="/proyectos/chile-con-branding"

            className="button button--ghost"
          >
            Ver campaña
            <ArrowUpRight size={17} />
          </a>
        </Reveal>
      </div>

      <div className="instagram__grid">
        {posts.slice(0,3).map((post, index) => (
          <Reveal key={post} delay={index * 0.04}>
            <button
              className="post"
              onClick={() => {
                set(index);
                dialog.current?.showModal();
              }}
            >
              <img src={`/p${index}.webp`} loading="lazy" alt={post} />
            </button>
          </Reveal>
        ))}
      </div>
      <button className="under" onClick={()=>{set(0);dialog.current?.showModal()}}>Explorar las seis piezas <ArrowUpRight size={16} style={{display:"inline",verticalAlign:"middle"}} aria-hidden="true"/></button>
      <dialog
        className="post-dialog"
        ref={dialog}
        aria-label="Publicaciones del estudio"
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") step(-1);
          if (e.key === "ArrowRight") step(1);
        }}
      >
        <img src={`/p${active}.webp`} alt={posts[active]} />
        <div>
          <span aria-live="polite">
            {active + 1} / {posts.length}
          </span>
          <button aria-label="Anterior" onClick={() => step(-1)}>
            ←
          </button>
          <button aria-label="Siguiente" onClick={() => step(1)}>
            →
          </button>
          <button aria-label="Cerrar" onClick={() => dialog.current?.close()}>
            ×
          </button>
        </div>
      </dialog>
    </section>
  );
}
