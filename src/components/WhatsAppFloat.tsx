import { useEffect, useRef } from "react";
import { waLink, WA_DEFAULT_MESSAGE } from "../config";
import { IconWhatsApp } from "./icons";

export default function WhatsAppFloat() {
  const button = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const link = button.current!;
    const controls = document.querySelectorAll(".hero-actions, .tabs, #precos, form, .location-map");
    let observer: IntersectionObserver;

    // Evita que o atalho encubra os campos ou os preços em telas estreitas.
    const observe = () => {
      observer?.disconnect();
      const { top, left } = link.getBoundingClientRect();
      const intersections = new Set<Element>();
      observer = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) intersections.add(entry.target);
          else intersections.delete(entry.target);
        }
        link.toggleAttribute("data-covered", intersections.size > 0);
      }, { rootMargin: `-${top - 5}px 0px 0px -${left - 5}px` });
      controls.forEach((control) => observer.observe(control));
    };
    observe();
    window.addEventListener("resize", observe);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", observe);
    };
  }, []);

  return (
    <a
      ref={button}
      href={waLink(WA_DEFAULT_MESSAGE)}
      target="_blank"
      rel="noreferrer"
      aria-label="Falar com o Cúpula no WhatsApp"
      className="whatsapp-float"
    >
      <IconWhatsApp aria-hidden="true" />
    </a>
  );
}