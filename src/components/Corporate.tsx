import ReservationForm, { EVENT_TYPES } from "./ReservationForm";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Corporate() {
  return (
    <section id="eventos" className="section-pad bg-ink text-cream">
      <div className="frame booking-layout">
        <div>
          <SectionHeading label="Eventos corporativos" title="Seu time também merece comemorar." />
          <Reveal delay={80}>
            <p className="section-copy">
              Transforme a confraternização da sua empresa em uma experiência
              diferente. O Cúpula oferece um ambiente descontraído para reunir
              equipes, celebrar conquistas e criar conexões fora do escritório.
            </p>
            <ul className="booking-features">
              {EVENT_TYPES.map((type) => <li key={type}>{type}</li>)}
            </ul>
          </Reveal>
        </div>
        <Reveal delay={130}>
          <ReservationForm corporate />
        </Reveal>
      </div>
    </section>
  );
}