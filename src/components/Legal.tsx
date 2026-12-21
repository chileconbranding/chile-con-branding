import {ArrowUpRight} from "lucide-react";
import datos from "../privacidad.json";
const { responsable, domicilioNotificaciones: domicilio } = datos;
function Titular() {
  return (
    <>
      {responsable}, titular de Chile con Branding, es responsable del
      tratamiento de los datos que recibimos en ambos sitios.{" "}
      {domicilio ? (
        <>Domicilio para notificaciones: {domicilio}.</>
      ) : (
        <strong>
          Versión previa · Falta indicar el domicilio para notificaciones.
        </strong>
      )}{" "}
      La atención a clientes es en línea.
    </>
  );
}
export function AvisoBreve() {
  return (
    <div className="notice">
      <strong>Privacidad</strong>
      <p>
        {responsable}, de Chile con Branding, usa tus datos para responder, cotizar y dar seguimiento.
        Puedes limitar el uso o divulgación de tus datos por{" "}
        <a href="https://wa.me/525543867399" target="_blank" rel="noreferrer">
          WhatsApp
        </a>
        .{" "}
        <a href="/privacidad" target="_blank" rel="noreferrer">
          Leer aviso integral <ArrowUpRight size={16} style={{display:"inline",verticalAlign:"middle"}} aria-hidden="true"/>
        </a>
      </p>
    </div>
  );
}
export function Privacy() {
  return (
    <main className="legal">
      <a href="/">← Volver al estudio</a>
      <h1>Aviso de privacidad integral</h1>
      <small>
        Chile con Branding y ¿Qué Plan? · Actualización del{" "}
        {datos.actualizacion}
      </small>
      <h2>Quién cuida tus datos</h2>
      <p>
        <Titular />
      </p>
      <h2>Datos y finalidades</h2>
      <p>
        Si solicitas una cotización, tratamos tu nombre, los datos de contacto
        que nos facilites, marca, servicio, objetivo, rango de inversión, fecha
        de inicio y descripción del proyecto. Para eventos podemos recibir el
        tipo de celebración, fecha, zona y número de invitados. Si nos escribes
        por WhatsApp también recibimos tu número y la información de perfil
        visible.
      </p>
      <p>
        Usamos estos datos para responder, verificar disponibilidad, preparar la
        propuesta y dar seguimiento a tu solicitud. Si contratas un servicio,
        utilizaremos la información necesaria para coordinarlo y cumplir
        nuestras obligaciones. La consulta no te suscribe a publicidad. Evita
        incluir datos sensibles, información bancaria o datos personales de tus
        invitados.
      </p>
      <h2>Cómo funciona el sitio</h2>
      <p>
        El diagnóstico se calcula en tu navegador. Al elegir continuar en
        WhatsApp, el navegador comparte con esa plataforma los campos
        completados mediante un enlace que puede permanecer en tu historial. El
        equipo recibe tu mensaje cuando lo envías. El sitio no guarda una base
        propia de formularios.
      </p>
      <p>
        El alojamiento del sitio puede generar registros técnicos, como
        dirección IP, navegador y hora de acceso, para operar y proteger el
        servicio. Esta versión no incorpora píxeles de publicidad ni
        herramientas de analítica de terceros.
      </p>
      <h2>Destinatarios</h2>
      <p>
        El contacto que elijas atenderá tu solicitud. Los servicios externos que
        abras, como WhatsApp e Instagram, aplican sus propias políticas. No
        vendemos tus datos. Si necesitamos comunicarlos a un proveedor del
        evento o proyecto, te informaremos del propósito y solicitaremos tu
        consentimiento cuando corresponda, salvo las excepciones previstas por
        ley.
      </p>
      <h2>Tus derechos y opciones</h2>
      <p>
        Puedes solicitar acceso, rectificación, cancelación u oposición al
        tratamiento de tus datos, revocar tu consentimiento o limitar su uso o
        divulgación. Escribe a{" "}
        <a href="https://wa.me/525543867399">
          Luis Ángel por WhatsApp al +52 55 4386 7399
        </a>{" "}
        con el asunto «Privacidad». Si deseas detener el seguimiento, basta con
        pedirlo por ese medio.
      </p>
      <p>
        Para ejercer tus derechos, incluye tu nombre, un medio para responder,
        el derecho que deseas ejercer, los datos involucrados y cualquier
        referencia que ayude a localizarlos. Para una rectificación indica el
        cambio y adjunta el respaldo. Acordaremos un medio para acreditar tu
        identidad o representación antes de facilitar información.
      </p>
      <p>
        Comunicaremos la determinación sobre tu solicitud de derechos ARCO en un
        máximo de 20 días hábiles desde su recepción. Si procede, la haremos
        efectiva dentro de los 15 días hábiles siguientes a la respuesta. Los
        plazos pueden ampliarse una sola vez por un periodo igual con
        justificación. La revocación no tiene efectos retroactivos y puede estar
        sujeta a obligaciones legales de conservación.
      </p>
      <h2>Conservación y actualizaciones</h2>
      <p>
        Conservamos tus datos durante la atención de tu solicitud y los plazos
        legales aplicables. Al concluir su finalidad, los bloqueamos y
        suprimimos según corresponda. Publicaremos aquí los cambios y su fecha.
        Solicitaremos tu consentimiento si una nueva finalidad lo requiere.
      </p>
      <a href="/terminos">Términos de uso <ArrowUpRight size={16} style={{display:"inline",verticalAlign:"middle"}} aria-hidden="true"/></a>
    </main>
  );
}
export function Terms() {
  return (
    <main className="legal">
      <a href="/">← Volver al estudio</a>
      <h1>Términos de uso</h1>
      <strong>Borrador para revisión</strong>
      <h2>Titular</h2>
      <p>
        Luis Ángel Morales González, persona física, es propietario de este
        sitio y opera el estudio bajo el nombre comercial Chile con Branding.
      </p>
      <h2>Servicios y cotizaciones</h2>
      <p>
        Este sitio presenta el trabajo de Chile con Branding y ¿Qué Plan? Una
        consulta no confirma una reserva ni formaliza una contratación. Los
        entregables, precios, plazos y condiciones se acuerdan por escrito en
        cada proyecto.
      </p>
      <h2>Propiedad intelectual</h2>
      <p>
        Las marcas, fotografías y diseños pertenecen a sus respectivos
        titulares. La exhibición de un proyecto no otorga licencia para
        reutilizar sus materiales.
      </p>
      <h2>Enlaces externos</h2>
      <p>
        WhatsApp, Instagram y los sitios enlazados tienen condiciones propias.
        Para discutir un proyecto o solicitar una corrección,{" "}
        <a href="/#contacto">contacta al estudio</a>.
      </p>
      <a href="/privacidad">Aviso de privacidad <ArrowUpRight size={16} style={{display:"inline",verticalAlign:"middle"}} aria-hidden="true"/></a>
    </main>
  );
}
