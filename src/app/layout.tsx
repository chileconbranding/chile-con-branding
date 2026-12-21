import type { Metadata } from "next";
import "./globals.css";
import "./editorial.css";
export const metadata: Metadata = {
  metadataBase: new URL("https://chileconbranding.com"),
  title: {
    default: "Chile con Branding | Agencia creativa",
    template: "%s | Chile con Branding",
  },
  description:
    "Agencia creativa de branding, estrategia, contenido, diseño y desarrollo web para marcas que quieren dejar de verse como todas las demás.",
  keywords: [
    "branding",
    "marketing",
    "agencia creativa",
    "redes sociales",
    "diseño gráfico",
    "desarrollo web",
    "México",
  ],
  openGraph: {
    images: ["/hero/01-blazer.webp"],
    title: "Chile con Branding",
    description:
      "Branding, contenido y estrategia para marcas que quieren dejar huella.",
    type: "website",
    locale: "es_MX",
    siteName: "Chile con Branding",
  },
  twitter: {
    card: "summary_large_image",
    title: "Chile con Branding",
    description:
      "Branding, contenido y estrategia para marcas que quieren dejar huella.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>
        {children}
      </body>
    </html>
  );
}