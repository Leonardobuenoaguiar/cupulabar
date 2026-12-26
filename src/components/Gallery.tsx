import { useRef, useState } from "react";
import { SITE } from "../config";
import { GALLERY, GALLERY_NOTE, GALLERY_TAGS } from "../data/gallery";
import { IconChevronLeft, IconChevronRight, IconClose, IconExpand, IconInstagram } from "./icons";
import SectionHeading from "./SectionHeading";
import Tabs from "./Tabs";

const filters = ["Tudo", ...GALLERY_TAGS];

export default function Gallery() {
  const [filter, setFilter] = useState(0);
  const [current, setCurrent] = useState<number | null>(null);
  const lightbox = useRef<HTMLDialogElement>(null);
  const touchX = useRef(0);
  const photos = filter === 0 ? GALLERY : GALLERY.filter((image) => image.tag === filters[filter]);

  function step(delta: number) {
    setCurrent((index) => index === null ? null : (index + delta + photos.length) % photos.length);
  }

  return (
    <section id="galeria" className="section-pad bg-paper text-brand">
      <div className="frame">
        <div className="section-row">
          <SectionHeading label="Galeria" title="O clima da Cúpula." />
          <a className="btn btn-primary" href={SITE.instagramUrl} target="_blank" rel="noreferrer">
            <IconInstagram aria-hidden="true" /> Ver no Instagram
          </a>
        </div>
        <Tabs label="Filtrar a galeria" items={filters} value={filter} onChange={setFilter} panel="fotos" />
        <div
          role="tabpanel"
          aria-labelledby={`fotos-${filter}`}
          id="fotos"
          key={filter}
          className={`gallery-grid tab-fade ${filter === 0 ? "gallery-all" : ""}`}
        >
          {photos.map((photo, i) => (
            <button
              key={photo.src}
              aria-label={`Ampliar foto: ${photo.alt}`}
              aria-haspopup="dialog"
              onClick={() => { setCurrent(i); lightbox.current?.showModal(); }}
            >
              <img src={photo.src} alt={photo.alt} loading="lazy" />
              <IconExpand aria-hidden="true" />
            </button>
          ))}
        </div>
        <p className="mt-5 text-sm text-ink/75">{GALLERY_NOTE}</p>
      </div>

      <dialog
        ref={lightbox}
        className="lightbox"
        aria-label="Foto ampliada"
        onClose={() => setCurrent(null)}
        onClick={(event) => { if (event.target === event.currentTarget) lightbox.current?.close(); }}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") step(1);
          if (event.key === "ArrowLeft") step(-1);
        }}
      >
        <button className="close-lightbox" onClick={() => lightbox.current?.close()} aria-label="Fechar">
          <IconClose />
        </button>
        {current !== null && (
          <figure
            key={photos[current].src}
            className="tab-fade"
            onTouchStart={(event) => { touchX.current = event.touches[0].clientX; }}
            onTouchEnd={(event) => {
              const distance = event.changedTouches[0].clientX - touchX.current;
              if (Math.abs(distance) > 60) step(distance > 0 ? -1 : 1);
            }}
          >
            <img src={photos[current].src} alt={photos[current].alt} />
            <figcaption aria-live="polite">
              <span>{photos[current].alt}</span>
              <span className="shrink-0">{current + 1} / {photos.length}</span>
            </figcaption>
          </figure>
        )}
        {photos.length > 1 && (
          <>
            <button className="previous-photo" onClick={() => step(-1)} aria-label="Foto anterior">
              <IconChevronLeft />
            </button>
            <button className="next-photo" onClick={() => step(1)} aria-label="Próxima foto">
              <IconChevronRight />
            </button>
          </>
        )}
      </dialog>
    </section>
  );
}