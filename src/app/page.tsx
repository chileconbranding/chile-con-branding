"use client";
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
    const requested = new URLSearchParams(location.search).get("servicio");
    if (requested && /^[0-9]$/.test(requested)) setService(Number(requested));
    if (location.hash)
      requestAnimationFrame(() =>
        document
          .getElementById(location.hash.slice(1))
          ?.scrollIntoView({ behavior: "instant" }),
      );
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

      <Footer />
    </>
  );
}
