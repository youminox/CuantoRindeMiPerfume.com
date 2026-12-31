export const AMAZON_TAG_US = "charlielingan-20";
export const AMAZON_TAG_ES = "charlielingan-21";

export type AmazonStoreRegion = "ES" | "US";

export interface AmazonRecommendation {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  features: string[];
  queryES: string;
  queryUS: string;
  asinES?: string;
  asinUS?: string;
  ctaLabel?: string;
}

export function buildAmazonUrl(
  item: { queryES: string; queryUS: string; asinES?: string; asinUS?: string },
  region: AmazonStoreRegion
): string {
  if (region === "ES") {
    if (item.asinES) {
      return `https://www.amazon.es/dp/${item.asinES}?tag=${AMAZON_TAG_ES}`;
    }
    return `https://www.amazon.es/s?k=${encodeURIComponent(item.queryES)}&tag=${AMAZON_TAG_ES}`;
  }

  if (item.asinUS) {
    return `https://www.amazon.com/dp/${item.asinUS}?tag=${AMAZON_TAG_US}`;
  }
  return `https://www.amazon.com/s?k=${encodeURIComponent(item.queryUS)}&tag=${AMAZON_TAG_US}`;
}

export function detectUserAmazonRegion(): AmazonStoreRegion {
  if (typeof window === "undefined") {
    return "ES";
  }
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    const lang = (navigator.language || "").toLowerCase();

    if (
      tz === "Europe/Madrid" ||
      tz === "Atlantic/Canary" ||
      tz === "Europe/Ceuta" ||
      tz.startsWith("Europe/") ||
      lang === "es-es"
    ) {
      return "ES";
    }
    return "US";
  } catch {
    return "ES";
  }
}

export const FEATURED_AMAZON_CATALOG: Record<string, AmazonRecommendation> = {
  "rendimiento-pulverizaciones-y-calculadora": {
    id: "versace-eros-200ml",
    badge: "📐 Mejor Costo por Spray (200 ml)",
    title: "Versace Eros Eau de Parfum 200 ml — Formato Ahorro de Alto Rendimiento",
    subtitle:
      "Más de 2.000 pulverizaciones reales en un frasco de alta duración para bajar drásticamente el costo por aplicación diaria.",
    features: [
      "~2.100 sprays estimados (0,095 ml/spray): más de 1 año y medio de uso regular",
      "Concentración Eau de Parfum con menta, manzana verde, ambroxan y vainilla",
      "Ahorro de hasta 32% por mililitro frente al formato tradicional de 100 ml",
    ],
    queryES: "Versace Eros Eau de Parfum 200 ml hombre",
    queryUS: "Versace Eros Eau de Parfum 200 ml men",
    ctaLabel: "Ver formato 200 ml en Amazon",
  },
  "perfumes-disenador-hombre": {
    id: "dior-sauvage-edp",
    badge: "🏆 Referente Masculino en Fijación",
    title: "Dior Sauvage Eau de Parfum 100 ml — Bergamota, Ambroxan y Vainilla",
    subtitle:
      "Atomizador presurizado de bruma continua y fijación superior a 8 horas que permite rendir con solo 3 a 4 sprays por jornada.",
    features: [
      "Atomizador presurizado de alta precisión (~0,11 ml/spray): ~900 aplicaciones reales",
      "Versatilidad todo el año para oficina, citas y salidas nocturnas",
      "Disponible en versión recargable (Refill) para reducir el costo por ml",
    ],
    queryES: "Dior Sauvage Eau de Parfum 100 ml original",
    queryUS: "Dior Sauvage Eau de Parfum 100 ml men",
    ctaLabel: "Ver precio en Amazon",
  },
  "perfumes-disenador-mujer": {
    id: "carolina-herrera-good-girl",
    badge: "✨ Icono Femenino de Larga Estela",
    title: "Carolina Herrera Good Girl Eau de Parfum 80 ml — Jazmín, Cacao y Haba Tonka",
    subtitle:
      "Fragancia femenina sensual de fijación prolongada (8–10 horas) donde 3 pulverizaciones bastan para toda la tarde y noche.",
    features: [
      "Rinde ~880 pulverizaciones en su frasco tacón de 80 ml (~9 meses de uso frecuente)",
      "Estela dulce-floral equilibrada con almendra, nardo, cacao y tonka",
      "Alta proyección nocturna y gran retención en prendas y bufandas",
    ],
    queryES: "Carolina Herrera Good Girl Eau de Parfum 80 ml mujer",
    queryUS: "Carolina Herrera Good Girl Eau de Parfum 80 ml women",
    ctaLabel: "Ver precio en Amazon",
  },
  "perfumes-arabes-hombre-y-mujer": {
    id: "lattafa-khamrah",
    badge: "🕌 Top #1 Perfumería Árabe Calidad-Precio",
    title: "Lattafa Khamrah Eau de Parfum 100 ml — Canela, Dátiles, Praliné y Vainilla",
    subtitle:
      "Uno de los perfumes árabes más vendidos del mundo: más de 10 horas en piel por menos de un tercio del precio de un diseñador.",
    features: [
      "Rendimiento extremo: bastan 3 sprays por puesta (~850–950 aplicaciones por frasco)",
      "Costo por uso diario ultrabajo con estética de licor especiado y cristal pesado",
      "Mejora notablemente en redondez tras 3 a 4 semanas de oxigenación inicial",
    ],
    queryES: "Lattafa Khamrah Eau de Parfum 100 ml original",
    queryUS: "Lattafa Khamrah Eau de Parfum 100 ml",
    ctaLabel: "Ver oferta en Amazon",
  },
  "perfumes-economicos-y-calidad-precio": {
    id: "nautica-voyage-edt",
    badge: "💎 Rey Calidad-Precio Uso Diario",
    title: "Nautica Voyage Eau de Toilette 100 ml — Manzana Verde, Loto y Almizcle",
    subtitle:
      "El clásico fresco más vendido en Amazon para uso diario, gimnasio y calor sin gastar de más en cada pulverización.",
    features: [
      "Más de 1.050 sprays por frasco a un costo mínimo por aplicación diaria",
      "Aroma limpio, acuático y revitalizante ideal para primavera y verano",
      "Fácil de reaplicar a mitad de jornada usando un atomizador de viaje de 5 ml",
    ],
    queryES: "Nautica Voyage Eau de Toilette 100 ml hombre",
    queryUS: "Nautica Voyage Eau de Toilette 100 ml men",
    ctaLabel: "Ver precio en Amazon",
  },
  "concentraciones-familias-olfativas-y-lujo": {
    id: "armaf-cdnim-parfum",
    badge: "🧪 Máxima Concentración Calidad-Precio",
    title: "Armaf Club de Nuit Intense Man Pure Parfum 150 ml — Ahumado y Cítrico",
    subtitle:
      "Alta concentración de aceites aromáticos con salida suavizada y estela amaderada de 9 a 11 horas por puesta.",
    features: [
      "Frasco de 150 ml (~1.450 pulverizaciones) que rinde más de un año con uso diario",
      "Concentración Pure Parfum más suave en apertura y mucho más densa en secado",
      "Aroma masculino versátil de piña, abedul ahumado, grosella y almizcle",
    ],
    queryES: "Armaf Club de Nuit Intense Man Pure Parfum 150 ml",
    queryUS: "Armaf Club de Nuit Intense Man Pure Parfum 150 ml",
    ctaLabel: "Ver en Amazon",
  },
  "fijacion-piel-estaciones-y-ocasiones": {
    id: "ysl-libre-edp",
    badge: "🌡️ Fijación Impecable Oficina y Eventos",
    title: "Yves Saint Laurent Libre Eau de Parfum 90 ml — Lavanda, Azahar y Vainilla",
    subtitle:
      "Firma olfativa elegante y duradera que mantiene proyección limpia durante toda la jornada laboral y eventos formales.",
    features: [
      "~950 pulverizaciones en formato 90 ml con fijación real de 8 a 10 horas",
      "Equilibrio perfecto entre frescura aromática de lavanda y fondo cálido de vainilla",
      "Excelente rendimiento en 4 estaciones sin saturar espacios cerrados",
    ],
    queryES: "Yves Saint Laurent Libre Eau de Parfum 90 ml mujer",
    queryUS: "Yves Saint Laurent Libre Eau de Parfum 90 ml women",
    ctaLabel: "Ver en Amazon",
  },
  "decants-atomizadores-y-conservacion": {
    id: "travalo-classic-hd",
    badge: "🧳 Atomizador de Viaje Sin Fugas (TSA)",
    title: "Travalo Classic HD 5 ml — Atomizador Recargable de Carga Inferior",
    subtitle:
      "Sistema patentado Genie-S que recarga directamente desde tu frasco sin embudos ni pérdida de líquido y entrega ~65 sprays en bolsillo.",
    features: [
      "Válvula hermética presurizada que evita evaporación y fugas en cabina de avión",
      "Ventana de nivel visible para controlar cuántos sprays quedan antes de recargar",
      "Cuerpo de aluminio aeronáutico irrompible aprobado para equipaje de mano",
    ],
    queryES: "Travalo Classic HD atomizador perfume recargable 5 ml",
    queryUS: "Travalo Classic HD refillable perfume atomizer 5ml",
    ctaLabel: "Ver atomizador en Amazon",
  },
};

export const HOME_SHOWCASE_CATALOG: AmazonRecommendation[] = [
  FEATURED_AMAZON_CATALOG["decants-atomizadores-y-conservacion"],
  FEATURED_AMAZON_CATALOG["perfumes-disenador-hombre"],
  {
    id: "viales-decant-cristal-10ml",
    badge: "🧪 Kit Decants & Muestras de Cristal",
    title: "Pack Viales Decant de Cristal 10 ml con Pulverizador Fino y Embudo",
    subtitle:
      "Frascos de vidrio grueso recargables ideales para fraccionar perfumes de 100–200 ml, llevar en el bolso y reaplicar sin cargar el frasco original.",
    features: [
      "~110 pulverizaciones por vial de 10 ml (~3 a 4 semanas de reaplicación)",
      "Vidrio transparente reutilizable con pulverizador fino y accesorios de trasvase",
      "Apto para equipaje de mano y perfecto para testar perfumes antes de comprar",
    ],
    queryES: "viales cristal decant perfume 10 ml pulverizador recargable",
    queryUS: "glass perfume atomizer 10ml refillable travel spray bottles",
    ctaLabel: "Ver viales decant en Amazon",
  },
  {
    id: "organizador-expositor-perfumes",
    badge: "🗄️ Conservación y Orden en Tocador",
    title: "Organizador Expositor Acrílico de Perfumes para Tocador o Armario",
    subtitle:
      "Mantén tus frascos ordenados en vertical lejos del baño y la humedad para evitar oxidación prematura y controlar de un vistazo tu rotación diaria.",
    features: [
      "Estructura escalonada o giratoria con capacidad para 10–20 frascos de 50 a 200 ml",
      "Protege tus botellas contra caídas accidentales en dormitorio o vestidor",
      "Acrílico transparente fácil de limpiar que permite ver el nivel de cada frasco",
    ],
    queryES: "organizador expositor perfumes acrilico tocador",
    queryUS: "acrylic perfume organizer display stand vanity",
    ctaLabel: "Ver organizador en Amazon",
  },
];
