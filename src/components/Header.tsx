import { useEffect, useRef, useState } from "react";
import { NAV, SITE, WA_DEFAULT_MESSAGE, waLink } from "../config";
import { IconArrow, IconClose, IconInstagram, IconWhatsApp } from "./icons";
import Logo from "./Logo";

export function ReservationLink({ onClick }: { onClick?: () => void }) {
  return (
    <a
      className="btn btn-cream reservation-link"
      href={waLink(WA_DEFAULT_MESSAGE)}
      target="_blank"
      rel="noreferrer"
      onClick={onClick}
    >
      Reserve sua experiência
      <IconArrow className="btn-arrow" aria-hidden="true" />
    </a>
  );
}

export default function Header() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState("inicio");
  const [scrolled, setScrolled] = useState(false);
  const close = () => dialog.current?.close();

  useEffect(() => {
    const sections = NAV.map(({ id }) => document.getElementById(id)!);
    const update = () => {
      const threshold = window.innerHeight * 0.34;
      let current = sections[0];
      for (const section of sections) {
        if (section.getBoundingClientRect().top > threshold) break;
        current = section;
      }
      setActive(current.id);
      setScrolled(window.scrollY > 35);
    };
    const desktop = matchMedia("(min-width: 1100px)");
    update();
    desktop.addEventListener("change", close);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      desktop.removeEventListener("change", close);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const links = NAV.map(({ id, label }) => (
    <a
      key={id}
      href={`#${id}`}
      aria-current={id === active ? "location" : undefined}
      onClick={close}
    >
      {label}
    </a>
  ));

  return (
    <>
      <header className={`site-header${scrolled ? " is-compact" : ""}`}>
        <div className="frame header-inner">
          <Logo />
          <nav className="main-nav" aria-label="Navegação principal">{links}</nav>
          <ReservationLink />
          <button
            className="menu-toggle"
            aria-label="Abrir menu"
            aria-controls="menu-mobile"
            aria-haspopup="dialog"
            onClick={() => dialog.current?.showModal()}
          >
            <span />
            <span />
          </button>
        </div>
      </header>

      <dialog ref={dialog} id="menu-mobile" className="nav-dialog red-print" aria-label="Menu">
        <div className="frame mobile-inner">
          <div className="header-inner">
            <Logo onClick={close} />
            <button className="menu-toggle" onClick={close} aria-label="Fechar menu">
              <IconClose className="size-8" />
            </button>
          </div>
          <nav className="mobile-nav display" aria-label="Navegação móvel">{links}</nav>
          <ReservationLink onClick={close} />
          <div className="mt-7 flex items-center gap-5 text-sm font-medium">
            <a href={SITE.instagramUrl} target="_blank" rel="noreferrer" className="flex items-center gap-2">
              <IconInstagram className="size-5" /> Instagram
            </a>
            <a href={waLink(WA_DEFAULT_MESSAGE)} target="_blank" rel="noreferrer" className="flex items-center gap-2">
              <IconWhatsApp className="size-5" /> WhatsApp
            </a>
          </div>
        </div>
      </dialog>
    </>
  );
}