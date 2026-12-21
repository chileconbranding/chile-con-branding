const words = [
  "BRANDING",
  "SOCIAL MEDIA",
  "ESTRATEGIA",
  "DISEÑO",
  "CONTENIDO",
  "DESARROLLO WEB",
];

export default function Marquee() {
  const repeatedWords = [...words, ...words];

  return (
    <section className="marquee" aria-label="Nuestros servicios">
      <div className="marquee__track">
        {repeatedWords.map((word, index) => (
          <span key={`${word}-${index}`}>
            {word}
            <i>✦</i>
          </span>
        ))}
      </div>
    </section>
  );
}