import { PARTNERS } from "../config";
import { IconArrow, IconInstagram } from "./icons";
import Reveal from "./Reveal";

export default function Partners() {
  return (
    <section className="bg-paper text-brand" aria-label="Parceiros">
      <Reveal className="frame partners">
        <h2 className="kicker">Parceiros gastronômicos</h2>
        {Object.entries(PARTNERS).map(([id, partner]) => (
          <a key={id} href={partner.url} target="_blank" rel="noreferrer">
            <h3 className="display">{id === "gtk" ? "Cozinha" : "Açaí"} by {partner.name}</h3>
            <span className="mt-3 flex items-center gap-2 text-sm font-semibold">
              <IconInstagram className="size-5" aria-hidden="true" />
              {partner.handle}
            </span>
            <IconArrow className="partner-arrow" aria-hidden="true" />
          </a>
        ))}
      </Reveal>
    </section>
  );
}