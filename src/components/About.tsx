import { IconDown } from "./icons";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const EXPERIENCES = [
  ["Drinkeria", "Drinks clássicos e autorais."],
  ["Narguilé", "Uma experiência para aproveitar com os amigos."],
  ["Gastronomia", "Opções de comida para acompanhar a noite."],
];

export default function About() {
  return (
    <section id="sobre" className="section-pad bg-paper text-brand">
      <div className="frame about-layout">
        <div>
          <SectionHeading label="Sobre o Cúpula" title={<>Muito mais<br />que um bar.</>} />
          <Reveal delay={90} className="section-copy space-y-4 text-ink">
            <p>
              O Cúpula é o ponto de encontro de quem gosta de viver bons momentos.
              Um espaço na <strong>Cidade Baixa, em Porto Alegre</strong>, pensado
              para reunir amigos, celebrar conquistas, aproveitar bons drinks e criar histórias.
            </p>
            <p>
              Seja para um encontro descontraído, uma comemoração especial ou um
              evento com a equipe, o Cúpula é o cenário ideal.
            </p>
          </Reveal>
        </div>

        <Reveal className="about-art">
          <div className="about-print red-print">
            <img
              src="/images/festa.webp"
              width="1100" height="1369" loading="lazy"
              alt="Mulher sorrindo com um drink sob as luzes da noite"
            />
          </div>
          <img
            className="about-detail"
            src="/images/sinuca.webp"
            width="1077" height="1340" loading="lazy"
            alt="Caipirinha na mesa de sinuca vermelha"
          />
        </Reveal>

        <Reveal delay={130}>
          <dl className="experiences">
            {EXPERIENCES.map(([title, text]) => (
              <div key={title}>
                <dt className="display">{title}</dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
          <a href="#cardapio" className="btn btn-primary">
            Conheça o cardápio
            <IconDown className="btn-down" aria-hidden="true" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}