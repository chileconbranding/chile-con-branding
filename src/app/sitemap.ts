export const dynamic = "force-static";
import type {MetadataRoute} from "next";
export default function sitemap():MetadataRoute.Sitemap{
 return ["","/proyectos/traficargo","/proyectos/que-plan","/proyectos/chile-con-branding","/que-plan","/privacidad","/terminos"].map(path=>({url:"https://chileconbranding.com"+path}))
}
