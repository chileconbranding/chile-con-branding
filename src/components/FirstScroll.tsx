"use client";
import { useEffect, useState } from "react";
import PageTurn from "./PageTurn";

export default function FirstScroll() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    if (window.scrollY > 24 || (location.hash && location.hash !== "#inicio"))
      return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer = 0;
    function trigger() {
      if (window.scrollY < 48) return;
      window.removeEventListener("scroll", trigger);
      if (
        motion.matches ||
        window.scrollY > window.innerHeight ||
        (location.hash && location.hash !== "#inicio")
      )
        return;
      setShow(true);
      timer = window.setTimeout(() => setShow(false), 1150);
    }
    window.addEventListener("scroll", trigger, { passive: true });
    return () => {
      window.removeEventListener("scroll", trigger);
      window.clearTimeout(timer);
    };
  }, []);
  return show ? <PageTurn title="Chile con Branding" number={1} /> : null;
}
