import { NAV, SITE, waLink, WA_DEFAULT_MESSAGE } from "../config";
import { ReservationLink } from "./Header";
import { IconInstagram, IconWhatsApp } from "./icons";
import Logo from "./Logo";

export default function Footer() {
  const { address, hours } = SITE;
  return (
    <footer className="red-print">
      <div className="frame">
        <div className="footer-main">
          <Logo size="lg" />
          <nav aria-label="Navegação do rodapé">
            {NAV.map(({ id, label }) => (
              <a href={`#${id}`} key={id}>{label}</a>
            ))}
          </nav>
          <div className="space-y-4 leading-relaxed">
            <a href={SITE.mapsDirectionsUrl} target="_blank" rel="noreferrer" className="block">
              {address.street}<br />{address.district}, {address.city}, {address.state}<br />CEP {address.cep}
            </a>
            <p>{hours.days}<br />{hours.time}</p>
          </div>
          <div className="flex flex-col items-start gap-4">
            <ReservationLink />
            <a href={SITE.instagramUrl} target="_blank" rel="noreferrer" className="flex items-center gap-3">
              <IconInstagram className="size-5" aria-hidden="true" /> Instagram
            </a>
            <a href={waLink(WA_DEFAULT_MESSAGE)} target="_blank" rel="noreferrer" className="flex items-center gap-3">
              <IconWhatsApp className="size-5" aria-hidden="true" /> {SITE.whatsappDisplay}
            </a>
          </div>
        </div>
        <p className="display footer-line">Cúpula. O ponto de encontro das boas histórias.</p>
        <div className="footer-legal">
          <span>&copy; {new Date().getFullYear()} {SITE.name}</span>
          <span>Beba com moderação. Venda de bebidas alcoólicas proibida para menores de 18 anos.</span>
        </div>
      </div>
    </footer>
  );
}