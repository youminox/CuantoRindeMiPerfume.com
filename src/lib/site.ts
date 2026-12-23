export const SITE_DOMAIN = "CuantoRindeMiPerfume.com";
export const SITE_NAME = "CuantoRindeMiPerfume";
export const SITE_URL = "https://cuantorindemiperfume.com";
export const SITE_TAGLINE = "Calculadora de Rendimiento de Perfumes, Sprays, Costo por Uso y Guías";
export const LAUNCH_DATE_ISO = "2026-12-21";
export const ADSENSE_CLIENT = "ca-pub-1070738569472471";
export const ITEMS_PER_HUB_PAGE = 24;

export const LEGAL_OWNER = {
  name: "CARLOS EDEN LINGAN BORJA",
  location: "Lima, Perú",
  email: "info@charlielingan.com",
};

export interface ClusterMeta {
  id: string;
  name: string;
  shortName: string;
  icon: string;
  tagline: string;
  description: string;
}

export const CLUSTERS: ClusterMeta[] = [
  {
    id: "rendimiento-pulverizaciones-y-calculadora",
    name: "Rendimiento, Pulverizaciones y Costo por Uso",
    shortName: "Rendimiento y Sprays",
    icon: "📐",
    tagline: "Mililitros por spray, formatos ahorro 200 ml, recargas refill y cálculo real",
    description:
      "Guías técnicas y comparativas sobre cuántas pulverizaciones entrega cada frasco (30 ml, 50 ml, 100 ml y 200 ml), cuánto cuesta cada aplicación diaria, recargas oficiales y perfumes con mejor rendimiento por mililitro.",
  },
  {
    id: "perfumes-disenador-hombre",
    name: "Perfumes de Diseñador para Hombre",
    shortName: "Diseñador Hombre",
    icon: "🖤",
    tagline: "Dior, Chanel, Versace, YSL, JPG, Armani y Carolina Herrera analizados",
    description:
      "Reseñas profundas, pruebas de duración en piel y comparativas cara a cara de los perfumes masculinos de diseñador más buscados en Amazon España y América.",
  },
  {
    id: "perfumes-disenador-mujer",
    name: "Perfumes de Diseñador para Mujer",
    shortName: "Diseñador Mujer",
    icon: "✨",
    tagline: "Good Girl, Coco Mademoiselle, Libre, J'adore, La Vie Est Belle y Prada Paradoxe",
    description:
      "Análisis detallados de fijación, proyección, evolución de notas y relación costo-uso de las fragancias femeninas icónicas y lanzamientos de casas de lujo.",
  },
  {
    id: "perfumes-arabes-hombre-y-mujer",
    name: "Perfumes Árabes Originales (Lattafa, Armaf y Afnan)",
    shortName: "Perfumes Árabes",
    icon: "🕌",
    tagline: "Alta duración, maceración real y el mejor costo por pulverización en Amazon",
    description:
      "Guía experta en perfumería de Emiratos: Lattafa Khamrah, Asad, Yara, Armaf Club de Nuit, Afnan 9pm, Al Haramain y Rasasi evaluados en longevidad, estela y autenticidad.",
  },
  {
    id: "perfumes-economicos-y-calidad-precio",
    name: "Perfumes Económicos, Clásicos y Brumas",
    shortName: "Económicos y Brumas",
    icon: "💎",
    tagline: "Fragancias originales por menos de 30 € / $30, clásicos duraderos y body mists",
    description:
      "Selección rigurosa de perfumes originales económicos, colonias frescas de diario y brumas corporales de marcas como Nautica, Davidoff, Montblanc, Calvin Klein, Hugo Boss y Sol de Janeiro.",
  },
  {
    id: "concentraciones-familias-olfativas-y-lujo",
    name: "Concentraciones, Familias Olfativas y Alta Gama",
    shortName: "Concentraciones y Notas",
    icon: "🧪",
    tagline: "EDT vs EDP vs Parfum vs Elixir, oud, vainilla, ámbar, amaderados y química",
    description:
      "Todo sobre porcentajes de aceites aromáticos, pirámide olfativa, moléculas fijadoras como Ambroxan e Iso E Super, familias olfativas y perfumes de alta gama en Amazon.",
  },
  {
    id: "fijacion-piel-estaciones-y-ocasiones",
    name: "Fijación en Piel, Climas y Perfumes por Ocasión",
    shortName: "Fijación y Ocasiones",
    icon: "🌡️",
    tagline: "Oficina, verano, invierno, citas, bodas, técnicas de aplicación y layering",
    description:
      "Cómo multiplicar las horas de duración en piel seca o grasa, evitar la fatiga olfativa y elegir la fragancia exacta según temperatura, humedad y código de vestimenta.",
  },
  {
    id: "decants-atomizadores-y-conservacion",
    name: "Atomizadores de Viaje, Decants y Conservación",
    shortName: "Decants y Conservación",
    icon: "🧳",
    tagline: "Travalo, viales de vidrio, organizadores, caducidad PAO y detección de copias",
    description:
      "Comparativas de atomizadores recargables sin fugas, kits de decanting, vitrinas de tocador, reglas de equipaje de mano TSA y cómo conservar tus frascos años sin que se oxiden.",
  },
];

export function getClusterById(id: string): ClusterMeta | undefined {
  return CLUSTERS.find((c) => c.id === id);
}
