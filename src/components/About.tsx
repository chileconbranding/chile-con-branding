import {ArrowUpRight} from "lucide-react";
export default function About(){
 return <section className="section studio2" id="nosotros">
 <div className="section__label"><span>02</span> Sobre nosotros</div>
 <div className="studioSpread"><h2>NO HACEMOS<br/>MARCAS<br/><em>aburridas.</em></h2>
 <div><p>Somos Chile con Branding, un estudio creativo de Ciudad de México. Encontramos lo que hace distinto a tu negocio y lo llevamos del empaque a la pantalla.</p>
 <a className="under" href="/CCB_brochure.pdf" target="_blank" rel="noreferrer">Ver brochure <ArrowUpRight size={16} style={{display:"inline",verticalAlign:"middle"}} aria-hidden="true"/></a></div></div>
 </section>
}
