import { CasePage } from "../../../components/Cases";
import { notFound } from "next/navigation";
const pages = ["traficargo", "que-plan", "chile-con-branding"];
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return pages.map((slug) => ({ slug }));
}
export async function generateMetadata({ params }: Props) {
  return {
    title: ["Traficargo Internacional", "¿Qué Plan?", "Campaña de fin de año"][
      pages.indexOf((await params).slug)
    ],
  };
}
export default async function Project({ params }: Props) {
  const index = pages.indexOf((await params).slug);
  if (index < 0) notFound();
  return <CasePage index={index} />;
}
