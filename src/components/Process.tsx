import Reveal from "./Reveal";

const steps = [
  {
    number: "01",
    title: "Escuchamos",
    text: "Conocemos tu negocio, tus objetivos, tu público y el problema real que debemos resolver.",
  },
  {
    number: "02",
    title: "Encontramos la idea",
    text: "Definimos el concepto, la personalidad y la dirección estratégica que hará distinta a tu marca.",
  },
  {
    number: "03",
    title: "Diseñamos",
    text: "Convertimos la estrategia en identidad, mensajes, contenido y experiencias visuales coherentes.",
  },
  {
    number: "04",
    title: "Lanzamos",
    text: "Llevamos la marca al mundo y construimos una presencia capaz de crecer sin perder su esencia.",
  },
];

export default function Process() {
  return (
    <section id="proceso" className="section process">
      <div className="section__label">
        <span>04</span>
        <span>Nuestro proceso</span>
      </div>

      <div className="process__heading">
        <Reveal>
          <h2 className="display-title">
            ¿CÓMO LE PONEMOS
            <br />
            <span>CHILE</span> A TU MARCA?
          </h2>
        </Reveal>
      </div>

      <div className="process__steps">
        {steps.map((step, index) => (
          <Reveal key={step.number} delay={index * 0.06}>
            <article className="process-step">
              <span className="process-step__number">{step.number}</span>

              <div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>

              <span className="process-step__mark">✦</span>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}