import Reveal from "./Reveal";

export default function About() {
  return (
    <section id="nosotros" className="section about">
      <div className="section__label">
        <span>02</span>
        <span>Sobre nosotros</span>
      </div>

      <div className="about__grid">
        <Reveal>
          <h2 className="display-title">
            NO HACEMOS
            <br />
            MARCAS
            <br />
            <span>aburridas.</span>
          </h2>
        </Reveal>

        <div className="about__content">
          <Reveal delay={0.1}>
            <p className="about__lead">
              Chile con Branding es un estudio creativo para marcas que quieren
              verse bien, hablar claro y tener algo importante que decir.
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            <p>
              No diseñamos por diseñar. Encontramos la idea detrás de cada
              negocio y la convertimos en una identidad, una estrategia y una
              experiencia que la gente pueda reconocer.
            </p>
          </Reveal>

          <Reveal delay={0.3}>
            <a href="/CCB_brochure.pdf" className="button button--dark" target="_blank" rel="noreferrer">Ver brochure ↗</a></Reveal></div></div></section>)}