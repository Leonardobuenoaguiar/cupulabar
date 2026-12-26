import { IconDome } from "./icons";
import ReservationForm from "./ReservationForm";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Birthdays() {
  return (
    <section id="aniversarios" className="section-pad red-print relative isolate overflow-clip">
      <IconDome className="birthday-print" />
      <div className="frame booking-layout">
        <div>
          <SectionHeading label="Aniversários" title="Seu aniversário merece uma noite na Cúpula." />
          <Reveal delay={80}>
            <p className="section-copy">
              Reúna seus amigos, escolha a data e deixe a comemoração por nossa
              conta. O Cúpula é o lugar para transformar seu aniversário em uma
              noite inesquecível.
            </p>
            <ul className="booking-features">
              <li>Espaço para reunir amigos</li>
              <li>Drinks e bebidas</li>
              <li>Gastronomia</li>
              <li>Ambiente descontraído</li>
              <li>Planejamento da comemoração com antecedência</li>
            </ul>
          </Reveal>
        </div>
        <Reveal delay={130}>
          <ReservationForm />
        </Reveal>
      </div>
    </section>
  );
}