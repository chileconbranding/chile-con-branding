"use client";
import {useState} from "react";
import {ArrowRight,ArrowLeft} from "lucide-react";
const steps=[
 ["Escuchar","¿Qué quieres que haga tu cliente? Revisamos tu oferta y detectamos dónde se frena la decisión.","Brief y objetivos","brief"],
 ["Enfocar","Elegimos a quién hablarle, qué promesa hacer y cómo expresarla con una voz propia.","Concepto y dirección de arte","focus"],
 ["Diseñar","Probamos cómo vive la idea en una pantalla, una pieza impresa o una campaña.","Diseños y prototipos","shape"],
 ["Lanzar","Publicamos, medimos las consultas y ajustamos los mensajes según las respuestas.","Plan de lanzamiento y reporte","launch"]
];
export default function Process(){
 const [i,set]=useState(0);
 const [title,desc,file,code]=steps[i];
 return <section className="section method" id="proceso">
 <div className="section__label"><span>04</span> Nuestro proceso</div>
 <div className="method-grid"><h2>Del brief al<br/><em>lanzamiento.</em></h2>
 <div className="proof" aria-live="polite"><article key={i}>
 <div className={"glyph "+code} aria-hidden="true"><i/><i/><i/><i/></div>
 <small>FASE 0{i+1} / 04</small><h3>{title}</h3><p>{desc}</p><strong>{file}</strong>
 </article><div className="arrows"><button aria-label="Etapa anterior" onClick={()=>set((i+3)%4)}><ArrowLeft/></button><button aria-label="Etapa siguiente" onClick={()=>set((i+1)%4)}><ArrowRight/></button></div></div></div>
 </section>
}
