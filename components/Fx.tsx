"use client";
import { useEffect } from "react";

/** Révélation douce au scroll de tous les blocs de section, + barre d'appel mobile. */
export function Fx() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll("section .wrap > *"));
    els.forEach((el, i) => {
      const e = el as HTMLElement;
      e.style.opacity = "0";
      e.style.transform = "translateY(18px)";
      e.style.transition = `opacity .65s ease ${Math.min(i % 6, 3) * 0.06}s, transform .65s ease ${Math.min(i % 6, 3) * 0.06}s`;
    });
    const io = new IntersectionObserver(
      (entries) => entries.forEach((en) => {
        if (en.isIntersecting) {
          const e = en.target as HTMLElement;
          e.style.opacity = "1"; e.style.transform = "none";
          io.unobserve(en.target);
        }
      }),
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}
