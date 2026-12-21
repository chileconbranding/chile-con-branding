import {ArrowUpRight} from "lucide-react";
import { ArrowUp } from "lucide-react";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__top">
        <div>
          <span>CHILE CON BRANDING</span>
          <small>Estudio creativo · CDMX</small>
        </div>

        <a href="#inicio" aria-label="Volver al inicio">
          <ArrowUp size={22} />
        </a>
      </div>

      <div className="sign22">
        <p>
          Hecho en México. Con estrategia y <em>un poquito de chile.</em>
        </p>
        <small>EDICIÓN 01 / 2026</small>
      </div>
      <div className="footer__bottom">
        <span>© Chile con Branding</span>
        <a href="/proyectos/que-plan">¿Qué Plan?</a>
        <a href="/privacidad">Aviso de privacidad</a>
        <a href="/terminos">Términos de uso</a>
        <a href="/CCB_brochure.pdf" target="_blank" rel="noreferrer">
          Brochure <ArrowUpRight size={16} style={{display:"inline",verticalAlign:"middle"}} aria-hidden="true"/>
        </a>
      </div>
    </footer>
  );
}
