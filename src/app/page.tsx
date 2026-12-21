"use client";
import {ArrowUpRight} from "lucide-react";
import { track } from "../components/events";
import FirstScroll from "../components/FirstScroll";
import { useState, useEffect } from "react";
import Diagnosis from "../components/Diagnosis";
import About from "../components/About";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import Hero from "../components/Hero";
import Instagram from "../components/Instagram";

import Marquee from "../components/Marquee";
import Navbar from "../components/Navbar";
import Process from "../components/Process";
import { Portfolio, Brands } from "../components/Cases";
import Services from "../components/Services";

export default function Home() {
  const [service, setService] = useState(-1);
  const [goal, setGoal] = useState("");
  function choose(id: number, objective = "") {
    setService(id);
    setGoal(objective);
  }
  useEffect(() => {
    function capture(e: MouseEvent) {
      const a = e.target instanceof Element ? e.target.closest("a") : null;
      if (a?.hostname === "wa.me")
        track("whatsapp_click", a.closest("section")?.id || "cierre");
    }
    document.addEventListener("click", capture);
    const requested = new URLSearchParams(location.search).get("servicio");
    if (requested && /^[0-9]$/.test(requested)) setService(Number(requested));
    if (location.hash)
      requestAnimationFrame(() =>
        document
          .getElementById(location.hash.slice(1))
          ?.scrollIntoView({ behavior: "instant" }),
      );
    return () => document.removeEventListener("click", capture);
  }, []);
  return (
    <>
      <Navbar />
      <FirstScroll />

      <main>
        <Hero />
        <Marquee />
        <Diagnosis choose={choose} />
        <Portfolio />
        <About />
        <Services choose={choose} />

        <Brands />
        <Process />
        <Instagram />
        <Contact service={service} goal={goal} choose={choose} />
      </main>

      <section className="hotline">
        <h2>
          TENEMOS
          <br />
          <em>que hablar.</em>
        </h2>
        <a
          className="button"
          href="https://wa.me/525543867399?text=Hola%2C%20quiero%20platicar%20sobre%20mi%20marca."
          target="_blank"
          rel="noreferrer"
        >
          Iniciar conversación <ArrowUpRight size={16} style={{display:"inline",verticalAlign:"middle"}} aria-hidden="true"/>
        </a>
      </section>
      <Footer />
    </>
  );
}
