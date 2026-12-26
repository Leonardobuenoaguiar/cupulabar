import { SITE, waLink, WA_DEFAULT_MESSAGE } from "../config";
import { IconArrow, IconClock, IconPin, IconWhatsApp } from "./icons";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function LocationSection() {
  const { address, hours } = SITE;
  return (
    <section id="localizacao" className="section-pad bg-ink text-cream">
      <div className="frame location-layout">
        <div>
          <SectionHeading label="Localização e funcionamento" title={<>No coração da<br />Cidade Baixa.</>} />
          <Reveal delay={80}>
            <div className="location-info">
              <address className="not-italic">
                <IconPin aria-hidden="true" />
                <div>
                  <h3 className="display">{SITE.name}</h3>
                  {address.street}<br />
                  {address.district}, {address.city}, {address.state}<br />
                  CEP {address.cep}
                </div>
              </address>
              <div>
                <IconClock aria-hidden="true" />
                <div>
                  <h3 className="display">Funcionamento</h3>
                  {hours.days}, {hours.time}
                </div>
              </div>
              <a href={waLink(WA_DEFAULT_MESSAGE)} target="_blank" rel="noreferrer">
                <IconWhatsApp aria-hidden="true" />
                <span className="font-semibold">{SITE.whatsappDisplay}</span>
              </a>
            </div>
            <a href={SITE.mapsDirectionsUrl} target="_blank" rel="noreferrer" className="btn btn-cream">
              Como chegar <IconArrow className="btn-arrow" aria-hidden="true" />
            </a>
          </Reveal>
        </div>
        <Reveal className="location-map" delay={120}>
          <iframe
            title={`Mapa do ${SITE.name}, ${address.street}, Cidade Baixa, Porto Alegre`}
            src={SITE.mapsEmbedUrl}
            className="size-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </Reveal>
      </div>
    </section>
  );
}