"use client";
import {useRef,useState} from "react";
import Reveal from "./Reveal";
const slides=["Un regalo para tu marca","Abre el regalo","Un nuevo comienzo","Regálale un 2027 diferente"];
export default function Projects(){
 const [en,setEn]=useState(false); const start=useRef(0); const [index,setIndex]=useState(0);
 return <section id="proyectos" className="section projects">
 <div className="section__label"><span>01</span><span>Trabajo seleccionado</span></div>
 <Reveal><div className="case">
 <div><small>WEB BILINGÜE · LOGÍSTICA</small><h2>Traficargo<br/><i>Internacional</i></h2>
 <p>¿Cómo presentar servicios de transporte a empresas que operan en distintos países?</p>
 <p>Trabajamos en la adaptación al inglés de la web. Desde la portada, los visitantes pueden cambiar de idioma, explorar servicios y solicitar una cotización.</p>
 <a className="case-link" href="https://www.traficargo.com.mx/" target="_blank" rel="noreferrer">Visitar el sitio ↗</a></div>
 <div className="screen"><div><span>traficargo.com.mx</span><button aria-pressed={!en} onClick={()=>setEn(false)}>ES</button><button aria-pressed={en} onClick={()=>setEn(true)}>EN</button></div>
 <img src={en?"/trafi1.jpg":"/trafi0.jpg"} alt={en?"Portada en inglés":"Portada en español"}/></div></div></Reveal>
 <div className="gift"><div><small>CAMPAÑA PROPIA / NAVIDAD</small><h3>Un regalo para tu marca.</h3>
 <p>¿Cómo se envuelve una estrategia? Con un lazo negro y cuatro imágenes. Al deslizar, el papel se abre y revela una identidad visual y un calendario de contenidos.</p>
 <div className="controls"><button aria-label="Anterior" onClick={()=>setIndex((index+3)%4)}>←</button><span aria-live="polite">{index+1} / 4</span><button aria-label="Siguiente" onClick={()=>setIndex((index+1)%4)}>→</button></div></div>
 <button className="gift-photo" onTouchStart={e=>{start.current=e.touches[0].clientX}} onTouchEnd={e=>{const dx=e.changedTouches[0].clientX-start.current;if(Math.abs(dx)>48)setIndex((index+(dx<0?1:3))%4)}} aria-label="Ver siguiente imagen" onClick={()=>setIndex((index+1)%4)}><img src={`/p${6+index}.webp`} alt={slides[index]} loading="lazy"/></button></div>
 </section>
}
