// Para publicar as fotos da casa, troque os arquivos e as legendas desta lista.
export const GALLERY_TAGS = ["Ambiente", "Drinks", "Narguilé", "Gastronomia", "Festas"] as const;

export interface GalleryImage {
  src: string;
  alt: string;
  tag: (typeof GALLERY_TAGS)[number];
}

export const GALLERY_NOTE = "Imagens ilustrativas inspiradas no Cúpula.";

export const GALLERY: GalleryImage[] = [
  { src: "/images/festa.webp", alt: "Um brinde em meio às luzes da festa", tag: "Festas" },
  { src: "/images/drinks.webp", alt: "Três drinks com gelo e frutas sobre a mesa vermelha", tag: "Drinks" },
  { src: "/images/narguile.webp", alt: "Detalhe do narguilé à luz vermelha", tag: "Narguilé" },
  { src: "/images/mesa.webp", alt: "Pizzas servidas na tábua", tag: "Gastronomia" },
  { src: "/images/sinuca.webp", alt: "Caipirinha na mesa de sinuca", tag: "Ambiente" },
  { src: "/images/som.webp", alt: "O som da noite na mesa do DJ", tag: "Ambiente" },
  { src: "/images/brinde.webp", alt: "Duas taças de spritz em um brinde", tag: "Drinks" },
];