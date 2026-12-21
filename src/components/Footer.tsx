import { ArrowUp } from "lucide-react";


export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__top">
        <div>
          <span>CHILE CON BRANDING</span>
          <small>Creative studio · México</small>
        </div>

        <a href="#inicio" aria-label="Volver al inicio">
          <ArrowUp size={22} />
        </a>
      </div>

      <div className="footer__bottom"><span>© Chile con Branding</span><a href="/proyectos/que-plan">¿Qué Plan?</a><a href="/privacidad">Aviso de privacidad</a><a href="/terminos">Términos de uso</a><a href="/CCB_brochure.pdf" target="_blank" rel="noreferrer">Brochure ↗</a></div></footer>)}