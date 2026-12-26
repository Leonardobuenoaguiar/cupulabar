/**
 * ============================================================
 * CONFIGURAÇÕES CENTRAIS DO SITE: CÚPULA BAR
 * Edite aqui WhatsApp, Instagram, endereço e horários.
 * Todo o site lê estes dados automaticamente.
 * ============================================================
 */
export const SITE = {
  name: "Cúpula Bar",
  tagline: "Drinkeria · Narguilé · Eventos",

  /** WhatsApp do estabelecimento: somente números, com DDI 55 + DDD */
  whatsappNumber: "555192732871",
  /** Como o número aparece na tela */
  whatsappDisplay: "(51) 9273-2871",

  /** Perfil do Instagram */
  instagramHandle: "@acupulapoa",
  instagramUrl: "https://www.instagram.com/acupulabar.poa",

  address: {
    street: "Rua Lima e Silva, 1467",
    district: "Cidade Baixa",
    city: "Porto Alegre",
    state: "RS",
    cep: "90050-092",
  },

  hours: {
    days: "Terça a domingo",
    time: "18h às 00h",
  },

  /** Botão "COMO CHEGAR" */
  mapsDirectionsUrl:
    "https://www.google.com/maps/search/?api=1&query=Rua+General+Lima+e+Silva+1467+Cidade+Baixa+Porto+Alegre+RS+90050-092",

  /** Mapa incorporado na seção Localização */
  mapsEmbedUrl:
    "https://www.google.com/maps?q=Rua+General+Lima+e+Silva,+1467+-+Cidade+Baixa,+Porto+Alegre+-+RS+90050-092&output=embed",
} as const;

export const NAV = [
  { id: "inicio", label: "Início" },
  { id: "sobre", label: "Sobre" },
  { id: "cardapio", label: "Cardápio" },
  { id: "aniversarios", label: "Aniversários" },
  { id: "eventos", label: "Eventos corporativos" },
  { id: "galeria", label: "Galeria" },
  { id: "localizacao", label: "Localização" },
];

/** Parceiros gastronômicos */
export const PARTNERS = {
  gtk: {
    name: "GTK Street Food",
    role: "Cozinha oficial",
    handle: "@gtkstreetfood",
    url: "https://www.instagram.com/gtkstreetfood",
  },
  acai: {
    name: "Açaí da Cúpula",
    role: "Açaí oficial",
    handle: "@acaidacupula.poa",
    url: "https://www.instagram.com/acaidacupula.poa",
  },
} as const;

/** Gera o link de WhatsApp com mensagem pré-preenchida */
export function waLink(message: string): string {
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

/** Mensagem padrão do botão flutuante */
export const WA_DEFAULT_MESSAGE =
  "Olá, Cúpula! Vim pelo site e quero saber mais sobre reservas.";
