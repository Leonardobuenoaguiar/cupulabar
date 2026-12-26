import { IconCalendar, IconDown } from "./icons";

function CoverArt() {
  return (
    <div className="hero-art" aria-hidden="true">
      <div className="hero-drink">
        <div className="poster-type display">
          <span>CPL</span>
          <span>CPL</span>
          <span>CPL</span>
        </div>
        <img
          className="drink-photo"
          src="/images/caipirinha.webp"
          alt=""
          width="1232"
          height="1920"
          fetchPriority="high"
        />
        <svg className="drink-lines" viewBox="0 0 115 108" fill="currentColor">
          <path d="M71 68C51 57 29 37 20 30c-6-5 .3-12 6-8 14 10 37 33 45 46Z" />
          <path d="M96 54C91 40 88 26 86 10c-1-7 8-9 9-2 2 16 3 32 1 46Z" />
          <path d="M52 91C32 92 15 91 8 89c-8-2-7-10 1-9 10 1 35 7 43 11Z" />
        </svg>
        <svg className="drink-glints" viewBox="0 0 107 107" fill="currentColor">
          <path d="M62 0C62 30 73 41 103 44 73 48 64 60 62 91 58 60 51 48 20 44 51 41 58 30 62 0Z" />
          <path d="M20 66C21 80 25 84 40 85 25 87 21 92 20 106 18 92 14 87 0 85 14 83 18 80 20 66Z" />
        </svg>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section id="inicio" className="hero red-print" aria-labelledby="hero-heading">
      <div className="frame hero-inner">
        <div className="hero-copy">
          <p className="hero-kicker kicker">
            Drinkeria <span>&bull;</span> Narguilé <span>&bull;</span> Eventos
          </p>
          <h1 className="display hero-title" id="hero-heading">
            <span>Cada noite tem </span>
            <span>uma história. </span>
            <span>A sua começa </span>
            <span>
              na <strong>
                Cúpula.
                <svg className="underline-stroke" viewBox="0 0 408 27" fill="currentColor" aria-hidden="true">
                  <path d="M3 17C93 3 265-8 400 11c5 1 8 3 5 5-2 1-6 1-15 .3C276 7 108 13 12 25c-9 .9-15-5-9-8Z" />
                  <path d="M35 22C146 1 330 6 402 18 323 8 129 10 35 22Z" />
                </svg>
              </strong>
            </span>
          </h1>
          <p className="hero-lead">
            Drinks, narguilé, gastronomia e experiências para transformar qualquer encontro em uma noite especial.
          </p>
          <div className="hero-actions">
            <a href="#sobre" className="btn btn-cream">
              Conheça o Cúpula
              <IconDown className="btn-down" aria-hidden="true" />
            </a>
            <a href="#aniversarios" className="btn btn-ghost">
              <IconCalendar aria-hidden="true" />
              Reserve seu aniversário
            </a>
          </div>
        </div>
        <CoverArt />
      </div>
    </section>
  );
}