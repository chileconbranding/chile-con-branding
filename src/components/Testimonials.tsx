import Reveal from "./Reveal";

const testimonials = [
  {
    quote:
      "Lograron darle a nuestra comunicación una dirección mucho más clara, moderna y profesional.",
    name: "Cliente de Chile con Branding",
    company: "Proyecto de estrategia digital",
  },
  {
    quote:
      "No se limitaron a diseñar publicaciones; entendieron lo que la marca necesitaba comunicar.",
    name: "Cliente de Chile con Branding",
    company: "Proyecto de contenido",
  },
];

export default function Testimonials() {
  return (
    <section className="section testimonials">
      <div className="section__label section__label--light">
        <span>06</span>
        <span>Lo que dicen</span>
      </div>

      <Reveal>
        <p className="testimonials__eyebrow">
          Las marcas bonitas llaman la atención.
          <br />
          Las buenas relaciones hacen que todo funcione.
        </p>
      </Reveal>

      <div className="testimonials__grid">
        {testimonials.map((testimonial, index) => (
          <Reveal key={testimonial.quote} delay={index * 0.1}>
            <blockquote>
              <span>“</span>
              <p>{testimonial.quote}</p>
              <footer>
                <strong>{testimonial.name}</strong>
                <small>{testimonial.company}</small>
              </footer>
            </blockquote>
          </Reveal>
        ))}
      </div>
    </section>
  );
}