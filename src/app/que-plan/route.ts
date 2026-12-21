import { readFile } from "node:fs/promises";
import path from "node:path";
import info from "../../privacidad.json";
export const dynamic = "force-static";
export async function GET() {
  const page = await readFile(
    path.join(process.cwd(), "src/que-plan.html"),
    "utf8",
  );
  const address = info.domicilioNotificaciones
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
  return new Response(
    page.replace(
      "{{domicilio}}",
      () => address ? "Domicilio para notificaciones: " + address + "." : "",
    ),
    { headers: { "Content-Type": "text/html; charset=utf-8" } },
  );
}
