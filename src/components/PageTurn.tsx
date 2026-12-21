export default function PageTurn({
  title,
  number,
}: {
  title: string;
  number: number;
}) {
  return (
    <div className="turn" aria-hidden="true">
      <div className="leaf back-leaf"></div>
      <div className="leaf front-leaf">
        <div className="edition">
          <span>CHILE CON BRANDING</span>
          <span>ED. 0{number}</span>
        </div>
        <div className="mast">{title}</div>
        <div className="ink-print"></div>
        <span className="folio-number">0{number}</span>
      </div>
    </div>
  );
}
