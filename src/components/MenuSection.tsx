import { useRef, useState } from "react";
import { PARTNERS, waLink } from "../config";
import { MENU, formatPrice, type MenuCategory } from "../data/menu";
import { IconArrow, IconInstagram } from "./icons";
import SectionHeading from "./SectionHeading";
import Tabs from "./Tabs";

const labels = MENU.map(({ label }) => label);

function MenuPrices({ category }: { category: MenuCategory }) {
  const { items, dualLabel, label } = category;
  if (dualLabel) {
    return (
      <table className="price-table" aria-label={label}>
        <thead>
          <tr>
            <th scope="col">{label}</th>
            {dualLabel.map((column) => <th scope="col" key={column}>{column}</th>)}
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item.name}>
              <th scope="row">{item.name}</th>
              {item.dual.map((price, i) => (
                <td key={i} className="price">{formatPrice(price)}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    );
  }

  return (
    <ul className="price-list">
      {items.map((item) => (
        <li key={item.name}>
          <div>
            {item.name}
            {item.note && <small>{item.note}</small>}
          </div>
          <span className="price-dots" aria-hidden="true" />
          <span className="price">{formatPrice(item.price)}</span>
        </li>
      ))}
    </ul>
  );
}

function FoodPartners() {
  return (
    <div className="menu-partners">
      <a href={PARTNERS.gtk.url} target="_blank" rel="noreferrer">
        <span className="display">Cozinha by {PARTNERS.gtk.name}</span>
        <span><IconInstagram />{PARTNERS.gtk.handle}</span>
      </a>
      <a href={PARTNERS.acai.url} target="_blank" rel="noreferrer">
        <span className="display">{PARTNERS.acai.name}</span>
        <span><IconInstagram />{PARTNERS.acai.handle}</span>
      </a>
    </div>
  );
}

export default function MenuSection() {
  const [index, setIndex] = useState(0);
  const panel = useRef<HTMLDivElement>(null);
  const category = MENU[index];

  function selectCategory(next: number) {
    const content = panel.current!;
    const top = parseFloat(getComputedStyle(content).scrollMarginTop);
    if (content.getBoundingClientRect().top < top) {
      content.scrollIntoView({ block: "start", behavior: "instant" });
    }
    setIndex(next);
  }

  return (
    <section id="cardapio" className="section-pad bg-ink text-cream">
      <div className="frame">
        <div className="section-row">
          <SectionHeading label="Bebidas, narguilé e gastronomia" title="Cardápio digital." />
          <a
            href={waLink("Olá, Cúpula! Tenho uma dúvida sobre o cardápio.")}
            target="_blank"
            rel="noreferrer"
            className="btn btn-ghost"
          >
            Falar com o bar <IconArrow className="btn-arrow" aria-hidden="true" />
          </a>
        </div>
        <Tabs label="Categorias do cardápio" items={labels} panel="precos" value={index} onChange={selectCategory} />
        <div
          ref={panel}
          id="precos"
          role="tabpanel"
          aria-labelledby={`precos-${index}`}
          tabIndex={0}
          className="menu-panel"
        >
          <div key={category.id} className="tab-fade">
            <MenuPrices category={category} />
            {category.id === "gastronomia" && <FoodPartners />}
          </div>
        </div>
        <p className="mt-8 text-sm text-cream/70">Preços de referência, sujeitos a alteração.</p>
      </div>
    </section>
  );
}