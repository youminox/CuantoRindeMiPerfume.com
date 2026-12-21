#!/usr/bin/env node
/**
 * Builds data/seo-plan.json for CuantoRindeMiPerfume.com
 * Exact Approved Anti-Spam Volume: 300 articles
 *   - 160 transactional (76 single-product, 20 brand, 20 top-ranking, 22 product-type, 22 vs-comparison)
 *   - 140 informational
 *   - Exactly 20 requiresImage=true (all transactional, all Wave-1 indexed)
 *   - 60 indexed Day-1 (2026-12-21 = 20%), distributed >=7 per cluster across all 8 clusters
 *   - 240 vault (80%) scheduled at 2/day (60/month = 20%/month) from 2026-12-22 to 2027-04-20 in Round-Robin
 */
import fs from "node:fs";
import path from "node:path";

const LAUNCH_DATE = "2026-12-21";
const OUT_PATH = path.join(process.cwd(), "data", "seo-plan.json");
fs.mkdirSync(path.dirname(OUT_PATH), { recursive: true });

const C = {
  REND: "rendimiento-pulverizaciones-y-calculadora",
  HOM: "perfumes-disenador-hombre",
  MUJ: "perfumes-disenador-mujer",
  ARA: "perfumes-arabes-hombre-y-mujer",
  ECO: "perfumes-economicos-y-calidad-precio",
  CON: "concentraciones-familias-olfativas-y-lujo",
  FIJ: "fijacion-piel-estaciones-y-ocasiones",
  DEC: "decants-atomizadores-y-conservacion",
};

// Helper for concise definitions with optimal Meta Title (46-64) & Meta Description (138-156)
function normalizeMeta(meta, type) {
  let m = meta.trim().replace(/\.$/, "") + ".";
  if (m.length < 136) {
    const longSfx =
      type === "transactional"
        ? " Incluye tabla comparativa y precios en Amazon."
        : " Guía práctica con datos reales y consejos.";
    const shortSfx =
      type === "transactional"
        ? " Precios en Amazon."
        : " Guía práctica en español.";
    if ((m + longSfx).length <= 160) {
      m = m + longSfx;
    } else if ((m + shortSfx).length <= 160) {
      m = m + shortSfx;
    }
  }
  return m;
}

const tx = (
  slug,
  subtype,
  cluster,
  kw,
  title,
  meta,
  models,
  imgBrief = null
) => ({
  type: "transactional",
  transactionalSubtype: subtype,
  cluster,
  slug,
  primaryKeyword: kw,
  title: title.length > 68 ? title.slice(0, 66).replace(/\s+\S*$/, "") : title,
  metaDescription: normalizeMeta(meta, "transactional"),
  amazonBrandsModels: models,
  requiresImage: Boolean(imgBrief),
  uniqueVisualBrief: imgBrief,
  targetWords: "1200-1800",
  minWords: 1100,
});

const inf = (slug, cluster, kw, title, meta, models) => ({
  type: "informational",
  transactionalSubtype: null,
  cluster,
  slug,
  primaryKeyword: kw,
  title: title.length > 68 ? title.slice(0, 66).replace(/\s+\S*$/, "") : title,
  metaDescription: normalizeMeta(meta, "informational"),
  amazonBrandsModels: models,
  requiresImage: false,
  uniqueVisualBrief: null,
  targetWords: "900-1300",
  minWords: 850,
});

// ============================================================================
// 160 TRANSACTIONAL ARTICLES
// (20 top-ranking + 20 brand + 22 product-type + 22 vs-comparison + 76 single-product)
// Exactly 20 carry uniqueVisualBrief (requiresImage: true)
// ============================================================================
const TRANSACTIONAL = [
  // --- A) 20 TOP-RANKING (8 with flagship photo) ---
  tx(
    "mejores-perfumes-hombre-larga-duracion",
    "top-ranking",
    C.HOM,
    "mejores perfumes hombre larga duracion",
    "Mejores Perfumes para Hombre de Larga Duración en Amazon",
    "Comparativa de los perfumes masculinos con mayor fijación real en piel, sprays estimados por frasco y costo por aplicación en Amazon.",
    ["Dior Sauvage Elixir", "Jean Paul Gaultier Le Male Elixir", "Giorgio Armani Stronger With You Intensely", "Armaf Club de Nuit Intense Man", "Versace Eros EDP"],
    "Curated lineup of four masculine dark amber and sapphire glass perfume bottles with brushed metal caps resting on a dark oiled walnut dresser tray"
  ),
  tx(
    "mejores-perfumes-mujer-elegantes-duraderos",
    "top-ranking",
    C.MUJ,
    "mejores perfumes mujer elegantes duraderos",
    "Mejores Perfumes para Mujer Elegantes y Duraderos",
    "Ranking de fragancias femeninas con mayor fijación y estela elegante: análisis de duración en horas, sprays por frasco y precios en Amazon.",
    ["Carolina Herrera Good Girl EDP", "Yves Saint Laurent Libre EDP", "Chanel Coco Mademoiselle", "Lancôme La Vie Est Belle", "Prada Paradoxe EDP"],
    "Graceful collection of faceted blush pink, champagne gold, and crystal feminine glass perfume bottles arranged on polished Carrara white marble beside silk ribbon"
  ),
  tx(
    "mejores-perfumes-arabes-hombre-amazon",
    "top-ranking",
    C.ARA,
    "mejores perfumes arabes hombre amazon",
    "Mejores Perfumes Árabes para Hombre en Amazon: Top Real",
    "Selección de los perfumes árabes masculinos más duraderos de Lattafa, Armaf, Afnan y Rasasi con análisis de maceración y costo por spray.",
    ["Lattafa Asad", "Armaf Club de Nuit Intense Man", "Afnan 9pm", "Rasasi Hawas for Him", "Al Haramain Amber Oud Gold Edition"],
    "Ornate heavy smoked amber and antique gold geometric Arabian glass perfume flacons grouped beside raw oud wood chips and warm spices on travertine"
  ),
  tx(
    "mejores-perfumes-arabes-mujer-amazon",
    "top-ranking",
    C.ARA,
    "mejores perfumes arabes mujer amazon",
    "Mejores Perfumes Árabes para Mujer en Amazon: Guía Real",
    "Comparamos los perfumes árabes femeninos superventas de Lattafa, Armaf y Swiss Arabian: fijación real, dulzor y cuánto rinde cada frasco.",
    ["Lattafa Yara", "Lattafa Eclaire", "Lattafa Nebras", "Armaf Club de Nuit Woman", "Swiss Arabian Casablanca"],
    "Sculptural pastel pink, cream porcelain, and pearl-gold Arabian feminine perfume bottles displayed on a warm sunlit sandstone vanity with vanilla pods"
  ),
  tx(
    "mejores-perfumes-economicos-hombre-calidad-precio",
    "top-ranking",
    C.ECO,
    "mejores perfumes economicos hombre calidad precio",
    "Mejores Perfumes Económicos para Hombre Calidad-Precio",
    "Top de perfumes originales baratos para hombre que duran horas: análisis de Nautica, Davidoff, Montblanc y Lattafa por menos dinero por spray.",
    ["Nautica Voyage EDT", "Davidoff Cool Water", "Montblanc Explorer EDP", "Lattafa Fakhar Black", "Bentley for Men Intense"],
    "Crisp aqua blue and clear minimalist glass men cologne bottles lined up on pale birch wood beside fresh sliced bergamot and bright morning window light"
  ),
  tx(
    "mejores-atomizadores-perfume-recargables-viaje",
    "top-ranking",
    C.DEC,
    "mejores atomizadores perfume recargables viaje",
    "Mejores Atomizadores de Perfume Recargables de Viaje",
    "Comparamos los mejores atomizadores portátiles de 5 ml y 10 ml sin fugas para llevar tu perfume en avión y bolso sin perder mililitros.",
    ["Travalo Classic HD 5 ml", "Lisapack Atomizador Carga Inferior", "Atomizador Vidrio Rosca 10 ml", "Flairosol Fine Mist Mini"],
    "Sleek brushed silver, matte obsidian, and champagne anodized aluminum 5ml refillable travel perfume atomizers arranged beside a tan leather dopp kit"
  ),
  tx(
    "mejores-organizadores-perfumes-tocador-amazon",
    "top-ranking",
    C.DEC,
    "mejores organizadores perfumes tocador amazon",
    "Mejores Organizadores y Expositores de Perfumes en Amazon",
    "Ranking de bandejas, vitrinas antipolvo y organizadores acrílicos giratorios para ordenar y proteger tu colección de perfumes de la luz.",
    ["Organizador Acrílico Giratorio 360°", "Expositor Escalonado 3 Niveles Acrílico", "Vitrina Cerrada Antipolvo Perfumes", "Bandeja Tocador Mármol y Latón"],
    "Tiered crystal-clear acrylic and brushed brass perfume organizer shelf neatly holding translucent amber and clear glass flacons in a sunlit dressing corner"
  ),
  tx(
    "mejores-perfumes-frescos-verano-alta-fijacion",
    "top-ranking",
    C.FIJ,
    "mejores perfumes frescos verano alta fijacion",
    "Mejores Perfumes Frescos de Verano con Alta Fijación",
    "Fragancias cítricas, marinas y verdes para calor extremo que realmente aguantan la jornada sin evaporarse a las dos horas.",
    ["Dolce & Gabbana Light Blue Eau Intense", "Giorgio Armani Acqua di Giò Profondo", "Versace Pour Homme", "Afnan Turathi Blue", "Chanel Chance Eau Tendre"],
    "Translucent turquoise and frosted ice-blue glass summer fragrance bottles resting on sunlit limestone terrace stone with fresh citrus zest and water droplets"
  ),
  tx(
    "mejores-perfumes-economicos-mujer-amazon",
    "top-ranking",
    C.ECO,
    "mejores perfumes economicos mujer amazon",
    "Mejores Perfumes Económicos para Mujer en Amazon",
    "Selección de perfumes femeninos originales y accesibles con gran duración diaria: Elizabeth Arden, Ariana Grande, Lattafa y Halloween.",
    ["Ariana Grande Cloud EDP", "Elizabeth Arden Green Tea", "Halloween Jesús del Pozo", "Lattafa Yara Tous", "Calvin Klein Euphoria"],
    null
  ),
  tx(
    "mejores-perfumes-unisex-calidad-precio",
    "top-ranking",
    C.CON,
    "mejores perfumes unisex calidad precio",
    "Mejores Perfumes Unisex Calidad-Precio en Amazon",
    "Comparativa de fragancias compartidas sin género con excelente proyección y rendimiento por mililitro para hombre y mujer.",
    ["Calvin Klein CK One", "Lattafa Khamrah", "Al Haramain Amber Oud Gold Edition", "Armaf Club de Nuit Untold", "Tom Ford Ombré Leather"],
    null
  ),
  tx(
    "mejores-perfumes-lujo-alta-gama-amazon",
    "top-ranking",
    C.CON,
    "mejores perfumes lujo alta gama amazon",
    "Mejores Perfumes de Lujo y Alta Gama en Amazon",
    "Análisis de perfumes de alta perfumería disponibles en Amazon con mayor concentración de aceites y menor consumo de sprays por puesta.",
    ["Tom Ford Ombré Leather", "Dior Sauvage Elixir", "Chanel Coco Mademoiselle Intense", "Viktor & Rolf Spicebomb Extreme", "Dior Homme Intense"],
    null
  ),
  tx(
    "mejores-perfumes-invierno-dulces-hombre",
    "top-ranking",
    C.FIJ,
    "mejores perfumes invierno dulces hombre",
    "Mejores Perfumes Dulces e Invernales para Hombre",
    "Fragancias cálidas de vainilla, especias, ron y tabaco ideales para frío con más de 9 horas de duración real.",
    ["Giorgio Armani Stronger With You Intensely", "Jean Paul Gaultier Le Male Elixir", "Azzaro The Most Wanted", "Viktor & Rolf Spicebomb Extreme", "Lattafa Khamrah"],
    null
  ),
  tx(
    "mejores-perfumes-dulces-gourmand-mujer",
    "top-ranking",
    C.FIJ,
    "mejores perfumes dulces gourmand mujer",
    "Mejores Perfumes Dulces y Gourmand para Mujer",
    "Top de fragancias femeninas con notas de vainilla, caramelo, cacao y café que dejan estela duradera sin empalagar.",
    ["Burberry Goddess EDP", "Yves Saint Laurent Black Opium", "Lattafa Eclaire", "Billie Eilish Eilish EDP", "Lancôme La Vie Est Belle"],
    null
  ),
  tx(
    "mejores-perfumes-oficina-trabajo-diario",
    "top-ranking",
    C.FIJ,
    "mejores perfumes oficina trabajo diario",
    "Mejores Perfumes para Oficina y Trabajo Diario",
    "Fragancias limpias, profesionales y duraderas para espacios cerrados con la dosis exacta de sprays para destacar sin saturar.",
    ["Prada L'Homme", "Bleu de Chanel EDP", "Yves Saint Laurent Libre EDP", "Versace Dylan Blue", "Chanel Chance Eau Tendre"],
    null
  ),
  tx(
    "mejores-perfumes-noche-citas-fiesta",
    "top-ranking",
    C.FIJ,
    "mejores perfumes noche citas fiesta",
    "Mejores Perfumes de Noche, Citas y Fiesta (Alta Estela)",
    "Comparativa de perfumes nocturnos con proyección potente y seductora para hombre y mujer con pruebas de longevidad real.",
    ["Carolina Herrera 212 VIP Black", "Carolina Herrera Good Girl", "Versace Eros EDP", "Jean Paul Gaultier Ultra Male", "YSL Black Opium"],
    null
  ),
  tx(
    "mejores-kits-decants-viales-vidrio-amazon",
    "top-ranking",
    C.DEC,
    "mejores kits decants viales vidrio amazon",
    "Mejores Kits de Decants y Viales de Vidrio en Amazon",
    "Guía comparativa de frascos pulverizadores de vidrio de 2 ml, 5 ml y 10 ml con jeringas dosificadoras y embudos sin merma.",
    ["Kit Viales Vidrio 5 ml con Jeringa", "Frascos Decant Vidrio 10 ml Pack", "Adaptadores Transferencia Spray", "Cinta PTFE Sellado Decants"],
    null
  ),
  tx(
    "mejores-brumas-corporales-body-mist-duraderas",
    "top-ranking",
    C.ECO,
    "mejores brumas corporales body mist duraderas",
    "Mejores Brumas Corporales (Body Mist) de Larga Duración",
    "Comparamos las brumas corporales de 240–250 ml mejor valoradas en Amazon, su fijación real y cuántos meses rinden.",
    ["Sol de Janeiro Cheirosa 62", "Sol de Janeiro Cheirosa 68", "Victoria's Secret Bare Vanilla", "Body Fantasies Signature"],
    null
  ),
  tx(
    "mejores-sets-estuches-regalo-perfumes-amazon",
    "top-ranking",
    C.REND,
    "mejores sets estuches regalo perfumes amazon",
    "Mejores Sets y Estuches de Regalo de Perfumes en Amazon",
    "Cuándo conviene comprar un cofre con frasco grande más talla de viaje (10-15 ml) para ahorrar dinero por mililitro.",
    ["Estuche Versace Eros con Travel Spray", "Cofre Carolina Herrera Good Girl", "Set Jean Paul Gaultier Le Male", "Cofre Montblanc Explorer"],
    null
  ),
  tx(
    "mejores-perfumes-jovenes-adolescentes-primer-perfume",
    "top-ranking",
    C.ECO,
    "mejores perfumes jovenes adolescentes",
    "Mejores Perfumes para Jóvenes y Primer Perfume Original",
    "Selección versátil, moderna y económica de perfumes para universidad y salidas juveniles con gran aceptación.",
    ["Afnan 9pm", "Versace Dylan Blue", "Ariana Grande Cloud", "Paco Rabanne Invictus", "Carolina Herrera 212 VIP Rosé"],
    null
  ),
  tx(
    "mejores-perfumes-frescos-verano-mujer",
    "top-ranking",
    C.MUJ,
    "mejores perfumes frescos verano mujer",
    "Mejores Perfumes Frescos de Verano para Mujer",
    "Fragancias femeninas cítricas, florales luminosas y acuáticas que rinden mejor bajo el sol y el calor húmedo.",
    ["Dolce & Gabbana Light Blue Mujer", "Versace Bright Crystal", "Chanel Chance Eau Tendre", "Elizabeth Arden Green Tea", "Giorgio Armani Acqua di Gioia"],
    null
  ),

  // --- B) 22 PRODUCT-TYPE (2 with flagship photo) ---
  tx(
    "perfumes-formato-200-ml-mejor-rendimiento-ahorro",
    "product-type",
    C.REND,
    "perfumes formato 200 ml ahorro",
    "Perfumes en Formato 200 ml: Mejor Ahorro y Costo por Spray",
    "Comparamos los perfumes disponibles en frasco jumbo de 200 ml en Amazon: cuántas pulverizaciones traen y cuánto ahorras por mililitro.",
    ["Versace Eros EDP 200 ml", "Dior Sauvage EDT 200 ml", "Versace Dylan Blue 200 ml", "Calvin Klein CK One 200 ml", "Paco Rabanne 1 Million 200 ml"],
    "Impressive oversized 200ml heavy crystal perfume flacon standing next to a compact 50ml bottle on a honed travertine slab illustrating value scale"
  ),
  tx(
    "perfumes-elixir-extrait-mayor-concentracion-amazon",
    "product-type",
    C.CON,
    "perfumes elixir extrait mayor concentracion",
    "Perfumes Elixir y Extrait de Parfum en Amazon: Máxima Fijación",
    "Selección de fragancias en concentración Elixir y Extrait que requieren solo 2 sprays por puesta para durar más de 12 horas.",
    ["Dior Sauvage Elixir", "Jean Paul Gaultier Le Male Elixir", "Paco Rabanne 1 Million Elixir", "Paco Rabanne Invictus Victory Elixir", "Armaf Club de Nuit Intense Man Pure Parfum"],
    "Deep nocturnal cobalt and obsidian dark glass elixir flacons with heavy gilded caps catching dramatic warm amber rim lighting on dark slate"
  ),
  tx(
    "perfumes-recargables-refill-oficiales-ahorro",
    "product-type",
    C.REND,
    "perfumes recargables refill oficiales",
    "Perfumes Recargables (Refill) que Ahorran Hasta un 35%",
    "Guía de perfumes con sistema de recarga oficial (Dior, YSL, Prada, Armani) y cálculo real del ahorro por aplicación.",
    ["Dior Sauvage Refill 300 ml", "Prada Paradoxe Refill 100 ml", "Yves Saint Laurent MYSLF Refill", "Giorgio Armani My Way Refill"],
    null
  ),
  tx(
    "perfumes-formato-viaje-10-ml-15-ml-originales-tsa",
    "product-type",
    C.REND,
    "perfumes formato viaje 10 ml originales",
    "Perfumes Formato Viaje 10 ml y 15 ml Originales para Avión",
    "Opciones oficiales de bolsillo aprobadas por TSA/AENA, cuántas aplicaciones duran y cuándo sale mejor recargar tu propio decant.",
    ["Carolina Herrera Good Girl Travel Spray", "YSL Libre Travel Spray 10 ml", "Versace Eros Mini 10 ml", "Travalo Classic HD 5 ml"],
    null
  ),
  tx(
    "perfumes-originales-menos-30-euros-dolares-amazon",
    "product-type",
    C.ECO,
    "perfumes originales menos 30 euros dolares",
    "Perfumes Originales por Menos de 30 € / $30 en Amazon",
    "Los mejores perfumes auténticos de menos de 30 €/$ que superan en duración y calidad a las colonias genéricas.",
    ["Nautica Voyage", "Lattafa Fakhar Black", "Lattafa Yara", "Davidoff Cool Water", "Lalique Encre Noire"],
    null
  ),
  tx(
    "perfumes-disenador-menos-60-euros-dolares-amazon",
    "product-type",
    C.ECO,
    "perfumes disenador menos 60 euros dolares",
    "Perfumes de Diseñador por Menos de 60 € / $60 en Amazon",
    "Selección de casas reconocidas (Versace, Montblanc, Hugo Boss, Azzaro, Calvin Klein) con precios ajustados y excelente fijación.",
    ["Montblanc Explorer EDP", "Versace Pour Homme", "Hugo Boss Bottled", "Versace Bright Crystal", "Azzaro Chrome"],
    null
  ),
  tx(
    "perfumes-aceite-arabe-roll-on-attar-sin-alcohol",
    "product-type",
    C.ARA,
    "perfumes aceite arabe roll on sin alcohol",
    "Perfumes en Aceite Árabe (Roll-On Attar) Sin Alcohol",
    "Análisis de aceites concentrados de Swiss Arabian y Al-Rehab: por qué 12 ml rinden tanto como 100 ml en spray y cómo usarlos.",
    ["Swiss Arabian Jamila Perfume Oil", "Swiss Arabian Layali Rouge Oil", "Al-Rehab Choco Musk Roll-On", "Lattafa Yara Perfume Oil"],
    null
  ),
  tx(
    "perfumes-amaderados-hombre-cedro-sandalo-vetiver",
    "product-type",
    C.CON,
    "perfumes amaderados hombre cedro sandalo vetiver",
    "Mejores Perfumes Amaderados para Hombre (Cedro y Vetiver)",
    "Fragancias masculinas estructuradas sobre maderas secas, sándalo y vetiver con gran elegancia y fijación prolongada.",
    ["Terre d'Hermès EDT", "Lalique Encre Noire", "Bleu de Chanel EDP", "Dior Homme Intense", "Montblanc Explorer"],
    null
  ),
  tx(
    "perfumes-citricos-azules-alto-rendimiento",
    "product-type",
    C.CON,
    "perfumes citricos azules alto rendimiento",
    "Perfumes Cítricos y Azules de Alto Rendimiento en Amazon",
    "Las fragancias azules más versátiles y duraderas basadas en bergamota, pomelo y ambroxan para cualquier época del año.",
    ["Bleu de Chanel EDP", "Versace Dylan Blue", "Yves Saint Laurent Y EDP", "Dior Sauvage EDP", "Afnan Turathi Blue"],
    null
  ),
  tx(
    "perfumes-nota-oud-arabe-faciles-llevar",
    "product-type",
    C.ARA,
    "perfumes nota oud arabe faciles llevar",
    "Perfumes con Nota de Oud Fáciles de Llevar en Amazon",
    "Selección de perfumes con madera de agar (oud) equilibrados con rosa, vainilla o azafrán ideales para iniciarse sin abrumar.",
    ["Lattafa Bade'e Al Oud Oud for Glory", "Swiss Arabian Shaghaf Oud", "Lattafa Bade'e Al Oud Amethyst", "Versace Oud Noir"],
    null
  ),
  tx(
    "perfumes-vainilla-haba-tonka-alta-fijacion",
    "product-type",
    C.CON,
    "perfumes vainilla haba tonka alta fijacion",
    "Perfumes con Vainilla y Haba Tonka de Máxima Fijación",
    "Comparativa de las fragancias avainilladas más adictivas y duraderas para hombre y mujer disponibles en Amazon.",
    ["Burberry Goddess EDP", "Dior Hypnotic Poison", "Jean Paul Gaultier Le Male Elixir", "Lattafa Nebras", "Armani Stronger With You Intensely"],
    null
  ),
  tx(
    "perfumes-florales-blancos-jazmin-nardo-azahar",
    "product-type",
    C.MUJ,
    "perfumes florales blancos jazmin nardo azahar",
    "Perfumes Florales Blancos Elegantes: Jazmín y Azahar",
    "Guía de compra de los perfumes femeninos de flores blancas con mejor estela, fijación diurna y presencia sofisticada.",
    ["Dior J'adore EDP", "Giorgio Armani My Way", "Yves Saint Laurent Libre", "Mugler Alien EDP", "Prada Paradoxe"],
    null
  ),
  tx(
    "perfumes-olor-limpio-jabon-ropa-recien-lavada",
    "product-type",
    C.FIJ,
    "perfumes olor limpio jabon ropa lavada",
    "Perfumes con Olor a Limpio, Jabón y Ropa Recién Lavada",
    "Selección de fragancias atalcadas y almizcladas que proyectan frescura impecable de recién salido de la ducha durante horas.",
    ["Prada L'Homme", "Montblanc Legend Spirit", "Chanel Chance Eau Tendre", "Calvin Klein CK One", "Narciso Rodriguez For Her"],
    null
  ),
  tx(
    "perfumes-especiados-cuero-clima-frio",
    "product-type",
    C.CON,
    "perfumes especiados cuero clima frio",
    "Perfumes Especiados y de Cuero para Clima Frío",
    "Análisis de fragancias intensas con cuero, cardamomo, pimienta negra y canela de enorme longevidad invernal.",
    ["Tom Ford Ombré Leather", "Viktor & Rolf Spicebomb Extreme", "Rasasi La Yuqawam", "Bentley for Men Intense", "Dior Fahrenheit"],
    null
  ),
  tx(
    "perfumes-frutales-tropicales-mango-pina-frutos-rojos",
    "product-type",
    C.CON,
    "perfumes frutales tropicales mango pina",
    "Perfumes Frutales Tropicales de Larga Duración en Amazon",
    "Fragancias jugosas de mango, piña, maracuyá y frutos rojos que mantienen su dulzor sin volverse sintéticas.",
    ["Lattafa Yara Tous", "Lattafa Qaed Al Fursan", "Lattafa Bade'e Al Oud Sublime", "Al Haramain Amber Oud Gold Edition", "Carolina Herrera Very Good Girl"],
    null
  ),
  tx(
    "perfumes-olor-cafe-cacao-praline-gourmand",
    "product-type",
    C.CON,
    "perfumes olor cafe cacao praline",
    "Perfumes con Olor a Café, Cacao y Praliné Más Duraderos",
    "Selección gourmand intensa para amantes del café tostado, chocolate y praliné con excelente rendimiento en clima fresco.",
    ["Yves Saint Laurent Black Opium", "Lattafa Khamrah Qahwa", "Carolina Herrera Good Girl", "Al-Rehab Choco Musk"],
    null
  ),
  tx(
    "perfumes-atalcados-iris-elegantes-hombre-mujer",
    "product-type",
    C.CON,
    "perfumes atalcados iris elegantes",
    "Mejores Perfumes Atalcados con Nota de Iris (Hombre y Mujer)",
    "Por qué la manteca de iris aporta una elegancia cremosa única y qué perfumes destacan por su fijación aterciopelada.",
    ["Dior Homme Intense", "Prada L'Homme", "Givenchy Gentleman Reserve Privée", "Narciso Rodriguez Poudrée"],
    null
  ),
  tx(
    "perfumes-gimnasio-deporte-frescos-no-agobian",
    "product-type",
    C.FIJ,
    "perfumes gimnasio deporte frescos",
    "Perfumes para Gimnasio y Deporte que No Agobian",
    "Fragancias ligeras, limpias y energizantes pensadas para entrenar sin saturar al resto con el calor corporal.",
    ["Chanel Allure Homme Sport", "Versace Pour Homme", "Nautica Voyage", "Azzaro Chrome", "Elizabeth Arden Green Tea"],
    null
  ),
  tx(
    "perfumes-bodas-eventos-formales-etiqueta",
    "product-type",
    C.FIJ,
    "perfumes bodas eventos formales",
    "Mejores Perfumes para Bodas y Eventos Formales de Etiqueta",
    "Fragancias refinadas de día y noche con duración garantizada de 10+ horas para novios, novias e invitados.",
    ["Dior Homme Intense", "Chanel Coco Mademoiselle", "Dior J'adore", "Bleu de Chanel EDP", "Yves Saint Laurent Libre"],
    null
  ),
  tx(
    "cremas-sin-aroma-vaselina-neutra-fijar-perfume",
    "product-type",
    C.FIJ,
    "cremas sin aroma fijar perfume piel",
    "Cremas Sin Aroma y Bálsamos Neutros para Fijar tu Perfume",
    "Los mejores hidratantes oclusivos sin fragancia en Amazon para duplicar la longevidad de cualquier perfume en piel seca.",
    ["CeraVe Crema Hidratante Sin Perfume", "Vaseline Petroleum Jelly Original", "Neutrogena Fórmula Noruega Sin Perfume", "Eucerin Aquaphor Pomada"],
    null
  ),
  tx(
    "jeringas-embudos-pipetas-decantar-perfumes",
    "product-type",
    C.DEC,
    "jeringas embudos decantar perfumes",
    "Jeringas, Embudos y Adaptadores para Decantar Perfumes",
    "Herramientas precisas en Amazon para trasvasar mililitros exactos desde cualquier frasco a viales sin desperdiciar ni oxidar.",
    ["Jeringas 5 ml con Adaptador Perfume", "Mini Embudos Acero Inoxidable", "Pipetas Pasteur 3 ml", "Cinta PTFE Sellado Viales"],
    null
  ),
  tx(
    "cajas-estuches-oscuras-proteger-perfumes-luz-uv",
    "product-type",
    C.DEC,
    "cajas estuches proteger perfumes luz",
    "Cajas Oscuras y Estuches Rígidos para Conservar Perfumes",
    "Soluciones reales en Amazon para guardar tus frascos protegidos de la radiación UV y transportarlos sin roturas.",
    ["Estuche Rígido EVA Viaje Perfumes", "Caja Organizadora Madera con Tapa", "Organizador Cerrado Antipolvo UV", "Neceser Acolchado Frascos"],
    null
  ),

  // --- C) 20 BRAND GUIDES (0 photos, pure high-authority brand hubs) ---
  tx(
    "mejores-perfumes-lattafa-guia-modelos",
    "brand",
    C.ARA,
    "mejores perfumes lattafa",
    "Mejores Perfumes Lattafa: Comparativa Completa de Modelos",
    "Guía definitiva de Lattafa en Amazon: Khamrah, Asad, Yara, Eclaire, Nebras y Bade'e Al Oud comparados en duración y costo por spray.",
    ["Lattafa Khamrah", "Lattafa Asad", "Lattafa Yara", "Lattafa Eclaire", "Lattafa Bade'e Al Oud Oud for Glory"]
  ),
  tx(
    "mejores-perfumes-armaf-club-de-nuit-modelos",
    "brand",
    C.ARA,
    "mejores perfumes armaf",
    "Mejores Perfumes Armaf: Guía de la Línea Club de Nuit y Más",
    "Analizamos toda la gama Armaf disponible en Amazon (Intense Man, Iconic, Untold, Woman e Imperiale) y cuál rinde más horas.",
    ["Armaf Club de Nuit Intense Man", "Armaf Club de Nuit Iconic", "Armaf Club de Nuit Untold", "Armaf Club de Nuit Woman", "Armaf Tres Nuit"]
  ),
  tx(
    "mejores-perfumes-afnan-comparativa-amazon",
    "brand",
    C.ARA,
    "mejores perfumes afnan",
    "Mejores Perfumes Afnan: 9pm, Turathi Blue y Supremacy",
    "Comparamos los perfumes árabes más potentes de Afnan en Amazon: longevidad real, proyección y ocasiones recomendadas.",
    ["Afnan 9pm", "Afnan Turathi Blue", "Afnan Supremacy Not Only Intense", "Afnan 9am Dive"]
  ),
  tx(
    "mejores-perfumes-al-haramain-amber-oud-detour",
    "brand",
    C.ARA,
    "mejores perfumes al haramain",
    "Mejores Perfumes Al Haramain: Amber Oud y Detour Noir",
    "Revisión completa de la casa Al Haramain en Amazon con enfoque en su concentración elevada y duración en piel.",
    ["Al Haramain Amber Oud Gold Edition", "Al Haramain Detour Noir", "Al Haramain Junoon Noir", "Al Haramain Amber Oud Ruby"]
  ),
  tx(
    "mejores-perfumes-rasasi-hawas-la-yuqawam",
    "brand",
    C.ARA,
    "mejores perfumes rasasi",
    "Mejores Perfumes Rasasi: Hawas, La Yuqawam y Fattan",
    "Comparativa de los perfumes estrella de Rasasi en Amazon: frescura potente, cuero elegante y análisis de rendimiento.",
    ["Rasasi Hawas for Him", "Rasasi Hawas Ice", "Rasasi La Yuqawam", "Rasasi Fattan"]
  ),
  tx(
    "mejores-perfumes-dior-hombre-mujer-comparativa",
    "brand",
    C.HOM,
    "mejores perfumes dior",
    "Mejores Perfumes Dior (Hombre y Mujer): Cuál Elegir",
    "Comparativa de las líneas Sauvage, Dior Homme, J'adore, Miss Dior y Poison analizando atomizador, duración y costo por spray.",
    ["Dior Sauvage EDP", "Dior Sauvage Elixir", "Dior Homme Intense", "Dior J'adore EDP", "Miss Dior EDP"]
  ),
  tx(
    "mejores-perfumes-chanel-guia-completa",
    "brand",
    C.HOM,
    "mejores perfumes chanel",
    "Mejores Perfumes Chanel: Bleu, Coco Mademoiselle y Chance",
    "Análisis de los iconos masculinos y femeninos de Chanel, sus diferencias de concentración y cuánto rinde cada presentación.",
    ["Bleu de Chanel EDP", "Chanel Allure Homme Sport", "Chanel Coco Mademoiselle", "Chanel Chance Eau Tendre"]
  ),
  tx(
    "mejores-perfumes-versace-hombre-mujer",
    "brand",
    C.HOM,
    "mejores perfumes versace",
    "Mejores Perfumes Versace: Eros, Dylan Blue y Bright Crystal",
    "Comparamos las fragancias Versace más vendidas en Amazon en 100 ml y 200 ml para maximizar duración y ahorro.",
    ["Versace Eros EDP", "Versace Eros Flame", "Versace Dylan Blue", "Versace Pour Homme", "Versace Bright Crystal"]
  ),
  tx(
    "mejores-perfumes-carolina-herrera-good-girl-212",
    "brand",
    C.MUJ,
    "mejores perfumes carolina herrera",
    "Mejores Perfumes Carolina Herrera: Good Girl, 212 y Bad Boy",
    "Guía comparativa de las líneas estrella de Carolina Herrera para mujer y hombre: duración real y qué versión elegir.",
    ["Carolina Herrera Good Girl", "Carolina Herrera Very Good Girl", "Carolina Herrera 212 VIP Black", "Carolina Herrera 212 VIP Rosé", "Carolina Herrera Bad Boy Cobalt"]
  ),
  tx(
    "mejores-perfumes-yves-saint-laurent-ysl",
    "brand",
    C.MUJ,
    "mejores perfumes yves saint laurent",
    "Mejores Perfumes Yves Saint Laurent (YSL): Y, Libre y Opium",
    "Comparativa de la perfumería moderna de YSL en Amazon: proyección, versiones recargables y rendimiento en horas.",
    ["Yves Saint Laurent Libre EDP", "Yves Saint Laurent Black Opium", "Yves Saint Laurent Y EDP", "Yves Saint Laurent MYSLF"]
  ),
  tx(
    "mejores-perfumes-jean-paul-gaultier-le-male-le-beau",
    "brand",
    C.HOM,
    "mejores perfumes jean paul gaultier",
    "Mejores Perfumes Jean Paul Gaultier: Le Male y Le Beau",
    "Diferencias reales entre Le Male Elixir, Le Male Le Parfum, Ultra Male y Le Beau Le Parfum en fijación y dulzor.",
    ["Jean Paul Gaultier Le Male Elixir", "Jean Paul Gaultier Le Male Le Parfum", "Jean Paul Gaultier Ultra Male", "Jean Paul Gaultier Le Beau Le Parfum"]
  ),
  tx(
    "mejores-perfumes-paco-rabanne-1-million-invictus",
    "brand",
    C.HOM,
    "mejores perfumes paco rabanne",
    "Mejores Perfumes Rabanne: 1 Million, Invictus y Fame",
    "Análisis de las líneas comerciales más potentes de Paco Rabanne en Amazon, sus versiones Elixir y cuántos sprays usar.",
    ["Paco Rabanne 1 Million Elixir", "Paco Rabanne Invictus Victory Elixir", "Paco Rabanne Phantom", "Paco Rabanne Fame"]
  ),
  tx(
    "mejores-perfumes-giorgio-armani-acqua-di-gio-si",
    "brand",
    C.HOM,
    "mejores perfumes giorgio armani",
    "Mejores Perfumes Giorgio Armani: Acqua di Giò, SWY y Sì",
    "Comparativa completa de Giorgio Armani para hombre y mujer: frescura marina frente a vainilla especiada de alta duración.",
    ["Giorgio Armani Acqua di Giò Profondo", "Giorgio Armani Stronger With You Intensely", "Giorgio Armani Sì EDP", "Giorgio Armani My Way"]
  ),
  tx(
    "mejores-perfumes-prada-lhomme-paradoxe",
    "brand",
    C.MUJ,
    "mejores perfumes prada",
    "Mejores Perfumes Prada: Paradoxe, L'Homme y Luna Rossa",
    "Guía de las fragancias más limpias y sofisticadas de Prada con análisis de frascos refill y duración laboral.",
    ["Prada Paradoxe EDP", "Prada L'Homme", "Prada Luna Rossa Black", "Prada Luna Rossa Carbon"]
  ),
  tx(
    "mejores-perfumes-dolce-gabbana-light-blue-the-one",
    "brand",
    C.MUJ,
    "mejores perfumes dolce gabbana",
    "Mejores Perfumes Dolce & Gabbana: Light Blue y The One",
    "Evaluamos los clásicos mediterráneos y nocturnos de Dolce & Gabbana en Amazon analizando su fijación real en piel.",
    ["Dolce & Gabbana Light Blue Eau Intense", "Dolce & Gabbana The One EDP", "Dolce & Gabbana Light Blue Mujer", "Dolce & Gabbana Devotion"]
  ),
  tx(
    "mejores-perfumes-lancome-la-vie-est-belle-idole",
    "brand",
    C.MUJ,
    "mejores perfumes lancome",
    "Mejores Perfumes Lancôme: La Vie Est Belle, Idôle y Trésor",
    "Comparativa de los perfumes femeninos más duraderos de Lancôme con detalle de notas, recargas y costo por puesta.",
    ["Lancôme La Vie Est Belle", "Lancôme Idôle EDP", "Lancôme La Nuit Trésor", "Lancôme Miracle"]
  ),
  tx(
    "mejores-perfumes-hugo-boss-bottled-scent",
    "brand",
    C.ECO,
    "mejores perfumes hugo boss",
    "Mejores Perfumes Hugo Boss: Boss Bottled y The Scent",
    "Qué versión de Hugo Boss dura más horas hoy y cuál ofrece mejor relación rendimiento-precio en Amazon.",
    ["Hugo Boss Bottled EDT", "Hugo Boss Bottled Elixir", "Hugo Boss The Scent", "Hugo Boss Alive"]
  ),
  tx(
    "mejores-perfumes-montblanc-explorer-legend",
    "brand",
    C.ECO,
    "mejores perfumes montblanc",
    "Mejores Perfumes Montblanc: Explorer, Legend e Individuel",
    "Análisis de la perfumería accesible de Montblanc en Amazon: versatilidad de oficina, duración y formatos de 100/200 ml.",
    ["Montblanc Explorer EDP", "Montblanc Legend Spirit", "Montblanc Legend EDP", "Montblanc Individuel"]
  ),
  tx(
    "mejores-perfumes-calvin-klein-ck-one-eternity",
    "brand",
    C.ECO,
    "mejores perfumes calvin klein",
    "Mejores Perfumes Calvin Klein: CK One, Eternity y Euphoria",
    "Clásicos económicos en formatos grandes de 100 y 200 ml con análisis honesto de duración y cuándo reaplicar.",
    ["Calvin Klein CK One", "Calvin Klein Eternity for Men", "Calvin Klein Euphoria Woman", "Calvin Klein CK Everyone"]
  ),
  tx(
    "mejores-perfumes-azzaro-most-wanted-chrome",
    "brand",
    C.ECO,
    "mejores perfumes azzaro",
    "Mejores Perfumes Azzaro: The Most Wanted y Chrome",
    "De la frescura metálica de Chrome al caramelo especiado nocturno de The Most Wanted: duración y comparación real.",
    ["Azzaro The Most Wanted EDP Intense", "Azzaro Wanted by Night", "Azzaro Chrome EDT", "Azzaro The Most Wanted Parfum"]
  ),

  // --- D) 22 VS-COMPARISONS ---
  tx(
    "dior-sauvage-edp-vs-bleu-de-chanel-edp",
    "vs-comparison",
    C.HOM,
    "dior sauvage edp vs bleu de chanel edp",
    "Dior Sauvage EDP vs Bleu de Chanel EDP: Comparativa Real",
    "Enfrentamos los dos perfumes azules más famosos en duración, atomizador, versatilidad de oficina y costo por pulverización.",
    ["Dior Sauvage Eau de Parfum", "Bleu de Chanel Eau de Parfum"]
  ),
  tx(
    "dior-sauvage-edp-vs-dior-sauvage-elixir",
    "vs-comparison",
    C.HOM,
    "dior sauvage edp vs dior sauvage elixir",
    "Dior Sauvage EDP vs Sauvage Elixir: ¿Compensa Pagar Más?",
    "Calculamos el rendimiento real: 100 ml de EDP (4 sprays) frente a 60 ml de Elixir (2 sprays) en duración y costo por puesta.",
    ["Dior Sauvage Eau de Parfum", "Dior Sauvage Elixir"]
  ),
  tx(
    "lattafa-asad-vs-dior-sauvage-elixir",
    "vs-comparison",
    C.ARA,
    "lattafa asad vs dior sauvage elixir",
    "Lattafa Asad vs Dior Sauvage Elixir: Duelo de Rendimiento",
    "Comparativa honesta entre el fenómeno árabe económico y el Elixir de Dior: parecido olfativo, horas en piel y ahorro por spray.",
    ["Lattafa Asad EDP", "Dior Sauvage Elixir"]
  ),
  tx(
    "armaf-club-de-nuit-intense-man-vs-montblanc-explorer",
    "vs-comparison",
    C.ARA,
    "armaf club de nuit intense man vs montblanc explorer",
    "Armaf Club de Nuit Intense Man vs Montblanc Explorer",
    "Dos superventas masculinos amaderados-cítricos frente a frente: salida, proyección, duración real y relación calidad-precio.",
    ["Armaf Club de Nuit Intense Man", "Montblanc Explorer EDP"]
  ),
  tx(
    "lattafa-khamrah-vs-maison-alhambra-kismet-magic",
    "vs-comparison",
    C.ARA,
    "lattafa khamrah vs kismet magic",
    "Lattafa Khamrah vs Maison Alhambra Kismet Magic: Cuál Elegir",
    "Comparamos sus notas de canela, coñac, dátiles y vainilla, cuántas horas proyectan y cuál rinde mejor en invierno.",
    ["Lattafa Khamrah", "Maison Alhambra Kismet Magic"]
  ),
  tx(
    "afnan-9pm-vs-jean-paul-gaultier-ultra-male",
    "vs-comparison",
    C.ARA,
    "afnan 9pm vs ultra male",
    "Afnan 9pm vs Jean Paul Gaultier Ultra Male: Comparativa",
    "Análisis mano a mano en dulzor de manzana/pera, proyección de fiesta, horas de fijación y costo por aplicación en Amazon.",
    ["Afnan 9pm EDP", "Jean Paul Gaultier Ultra Male"]
  ),
  tx(
    "versace-eros-vs-paco-rabanne-invictus",
    "vs-comparison",
    C.HOM,
    "versace eros vs paco rabanne invictus",
    "Versace Eros vs Paco Rabanne Invictus: Cuál Dura Más",
    "Comparamos dos favoritos juveniles y nocturnos en proyección, clima ideal, presentaciones de 200 ml y duración en piel.",
    ["Versace Eros EDP", "Paco Rabanne Invictus"]
  ),
  tx(
    "versace-dylan-blue-vs-acqua-di-gio-profondo",
    "vs-comparison",
    C.HOM,
    "versace dylan blue vs acqua di gio profondo",
    "Versace Dylan Blue vs Acqua di Giò Profondo: Comparativa",
    "Duelo de frescura mediterránea para verano y oficina: fijación real, precio por mililitro y versatilidad anual.",
    ["Versace Dylan Blue Pour Homme", "Giorgio Armani Acqua di Giò Profondo"]
  ),
  tx(
    "yves-saint-laurent-y-edp-vs-bleu-de-chanel-edp",
    "vs-comparison",
    C.HOM,
    "ysl y edp vs bleu de chanel edp",
    "YSL Y Eau de Parfum vs Bleu de Chanel EDP: Cuál Comprar",
    "Dulzor aromático de manzana y salvia frente a elegancia cítrica amaderada: duración, estela y perfil de usuario.",
    ["Yves Saint Laurent Y EDP", "Bleu de Chanel EDP"]
  ),
  tx(
    "jean-paul-gaultier-le-male-le-parfum-vs-le-male-elixir",
    "vs-comparison",
    C.HOM,
    "le male le parfum vs le male elixir",
    "JPG Le Male Le Parfum vs Le Male Elixir: Diferencias Clave",
    "Cardamomo elegante frente a miel y tabaco dulce: cuál proyecta más, cuántos sprays usar y cuál conviene según tu estilo.",
    ["Jean Paul Gaultier Le Male Le Parfum", "Jean Paul Gaultier Le Male Elixir"]
  ),
  tx(
    "armani-stronger-with-you-intensely-vs-azzaro-most-wanted",
    "vs-comparison",
    C.HOM,
    "stronger with you intensely vs azzaro most wanted",
    "Stronger With You Intensely vs Azzaro The Most Wanted",
    "Los dos reyes dulces invernales de diseñador comparados en duración, caramelo/toffee, proyección y precio en Amazon.",
    ["Giorgio Armani Stronger With You Intensely", "Azzaro The Most Wanted EDP Intense"]
  ),
  tx(
    "carolina-herrera-good-girl-vs-ysl-black-opium",
    "vs-comparison",
    C.MUJ,
    "carolina herrera good girl vs ysl black opium",
    "Carolina Herrera Good Girl vs YSL Black Opium: Duelo Nocturno",
    "Cacao y jazmín frente a café y vainilla: analizamos fijación real en piel, estela en fiestas y costo por uso.",
    ["Carolina Herrera Good Girl EDP", "Yves Saint Laurent Black Opium"]
  ),
  tx(
    "yves-saint-laurent-libre-vs-prada-paradoxe",
    "vs-comparison",
    C.MUJ,
    "ysl libre vs prada paradoxe",
    "YSL Libre vs Prada Paradoxe: Comparativa de Duración",
    "Lavanda floral sofisticada frente a neroli dulce moderno: horas en piel, frascos recargables y cuál rinde mejor.",
    ["Yves Saint Laurent Libre EDP", "Prada Paradoxe EDP"]
  ),
  tx(
    "lancome-la-vie-est-belle-vs-dior-jadore",
    "vs-comparison",
    C.MUJ,
    "la vie est belle vs dior jadore",
    "La Vie Est Belle vs Dior J'adore: Elegancia y Fijación",
    "Praliné dulce intenso frente a bouquet floral dorado luminoso: comparativa de sprays necesarios y ocasiones de uso.",
    ["Lancôme La Vie Est Belle", "Dior J'adore EDP"]
  ),
  tx(
    "chanel-coco-mademoiselle-vs-miss-dior-edp",
    "vs-comparison",
    C.MUJ,
    "coco mademoiselle vs miss dior edp",
    "Coco Mademoiselle vs Miss Dior EDP: Cuál Vale Más la Pena",
    "Pachulí cítrico atemporal frente a rosa aterciopelada romántica: longevidad real y presupuesto por aplicación.",
    ["Chanel Coco Mademoiselle", "Miss Dior Eau de Parfum"]
  ),
  tx(
    "lattafa-yara-vs-lattafa-yara-tous",
    "vs-comparison",
    C.ARA,
    "lattafa yara vs lattafa yara tous",
    "Lattafa Yara (Rosa) vs Yara Tous (Amarillo): Diferencias",
    "Orquídea cremosa y vainilla frente a mango tropical y coco: duración real, estación ideal y cuál elegir en Amazon.",
    ["Lattafa Yara EDP", "Lattafa Yara Tous EDP"]
  ),
  tx(
    "lattafa-eclaire-vs-lattafa-nebras",
    "vs-comparison",
    C.ARA,
    "lattafa eclaire vs lattafa nebras",
    "Lattafa Eclaire vs Lattafa Nebras: Duelo Gourmand Árabe",
    "Caramelo lácteo cremoso frente a cacao con frutos rojos y vainilla: cuál dura más horas y cuál resulta más versátil.",
    ["Lattafa Eclaire EDP", "Lattafa Nebras EDP"]
  ),
  tx(
    "armaf-club-de-nuit-woman-vs-coco-mademoiselle",
    "vs-comparison",
    C.ARA,
    "armaf club de nuit woman vs coco mademoiselle",
    "Armaf Club de Nuit Woman vs Coco Mademoiselle: Comparativa",
    "Evaluamos parecido en secado, duración en horas y cuánto ahorras por pulverización eligiendo la opción árabe.",
    ["Armaf Club de Nuit Woman", "Chanel Coco Mademoiselle"]
  ),
  tx(
    "nautica-voyage-vs-davidoff-cool-water",
    "vs-comparison",
    C.ECO,
    "nautica voyage vs davidoff cool water",
    "Nautica Voyage vs Davidoff Cool Water: Clásicos Económicos",
    "Manzana verde acuática frente a lavanda marina noventera: duración real bajo calor y mejor compra económica.",
    ["Nautica Voyage EDT", "Davidoff Cool Water Man"]
  ),
  tx(
    "rasasi-hawas-vs-afnan-turathi-blue",
    "vs-comparison",
    C.ARA,
    "rasasi hawas vs afnan turathi blue",
    "Rasasi Hawas vs Afnan Turathi Blue: Verano Árabe Potente",
    "Dulzor acuático de ciruela frente a pomelo ambarado especiado: proyección veraniega y longevidad en piel.",
    ["Rasasi Hawas for Him", "Afnan Turathi Blue"]
  ),
  tx(
    "travalo-classic-hd-vs-atomizadores-genericos-carga-inferior",
    "vs-comparison",
    C.DEC,
    "travalo classic hd vs atomizadores genericos",
    "Travalo Classic HD vs Atomizadores Genéricos: Prueba Fugas",
    "Comparamos calidad de válvula, evaporación en avión y calidad de bruma para no perder mililitros de tus perfumes caros.",
    ["Travalo Classic HD 5 ml", "Atomizadores Carga Inferior Pack Genérico"]
  ),
  tx(
    "frasco-perfume-100-ml-vs-200-ml-costo-oxidacion",
    "vs-comparison",
    C.REND,
    "frasco perfume 100 ml vs 200 ml",
    "Frasco de 100 ml vs 200 ml: Costo por Spray y Oxidación",
    "Análisis matemático y práctico de cuándo compensa comprar 200 ml en Amazon y cuándo conviene quedarse en 100 ml.",
    ["Versace Eros 100 ml vs 200 ml", "Dior Sauvage 100 ml vs 200 ml", "CK One 100 ml vs 200 ml"]
  ),

  // --- E) 76 SINGLE-PRODUCT DEEP REVIEWS (10 with flagship photo) ---
  tx(
    "dior-sauvage-eau-de-parfum-analisis-duracion-rendimiento",
    "single-product",
    C.HOM,
    "dior sauvage eau de parfum opiniones duracion",
    "Dior Sauvage Eau de Parfum: Análisis, Duración y Sprays",
    "Reseña completa de Dior Sauvage EDP: pirámide olfativa, atomizador presurizado, sprays reales por frasco de 100 ml y alternativas.",
    ["Dior Sauvage Eau de Parfum", "Bleu de Chanel EDP", "Versace Dylan Blue", "Prada Luna Rossa Carbon"],
    "Deep midnight-blue cylindrical glass men perfume flacon with ribbed dark cap standing on dark charcoal slate beside dried pepper berries"
  ),
  tx(
    "bleu-de-chanel-eau-de-parfum-analisis-opiniones",
    "single-product",
    C.HOM,
    "bleu de chanel eau de parfum opiniones duracion",
    "Bleu de Chanel Eau de Parfum: Análisis, Sprays y Opiniones",
    "Evaluamos Bleu de Chanel EDP en fijación real, evolución cítrica amaderada, duración de un frasco de 100 ml y rivales en Amazon.",
    ["Bleu de Chanel Eau de Parfum", "Dior Sauvage EDP", "Yves Saint Laurent Y EDP", "Armaf Club de Nuit Iconic"],
    "Architectural square deep navy translucent glass bottle with magnetic black cap resting on honed dark travertine in soft morning side light"
  ),
  tx(
    "versace-eros-eau-de-parfum-analisis-rendimiento",
    "single-product",
    C.HOM,
    "versace eros eau de parfum opiniones rendimiento",
    "Versace Eros Eau de Parfum: Análisis de Duración y Costo",
    "Prueba detallada de Versace Eros EDP: menta, vainilla y manzana verde, duración en horas, cálculo de sprays en 100/200 ml y pros/contras.",
    ["Versace Eros Eau de Parfum", "Versace Eros Flame", "Paco Rabanne Invictus", "Jean Paul Gaultier Ultra Male"],
    "Geometric turquoise-emerald ribbed glass perfume bottle with gold metallic cap lit by crisp Mediterranean daylight on limestone"
  ),
  tx(
    "carolina-herrera-good-girl-perfume-analisis-duracion",
    "single-product",
    C.MUJ,
    "carolina herrera good girl opiniones duracion",
    "Carolina Herrera Good Girl: Análisis, Fijación y Rendimiento",
    "Todo sobre Good Girl EDP de 80 ml: notas de jazmín, cacao y tonka, horas reales de estela, sprays por frasco y alternativas en Amazon.",
    ["Carolina Herrera Good Girl EDP", "YSL Black Opium", "Carolina Herrera Very Good Girl", "Prada Paradoxe"],
    "Sculptural deep midnight navy and gilded stiletto-inspired luxury glass perfume bottle on dark glossy marble under warm evening gallery light"
  ),
  tx(
    "yves-saint-laurent-libre-eau-de-parfum-analisis",
    "single-product",
    C.MUJ,
    "yves saint laurent libre opiniones duracion",
    "Yves Saint Laurent Libre EDP: Análisis, Notas y Duración",
    "Reseña experta de YSL Libre Eau de Parfum: equilibrio de lavanda, azahar y vainilla, rendimiento en oficina y cálculo de duración del frasco.",
    ["Yves Saint Laurent Libre EDP", "Prada Paradoxe EDP", "Chanel Coco Mademoiselle", "Giorgio Armani My Way"],
    "Sharp rectangular crystal glass flacon glowing with golden-amber liquid wrapped in brushed gold geometric hardware on ivory silk linen"
  ),
  tx(
    "lattafa-khamrah-perfume-arabe-analisis-duracion",
    "single-product",
    C.ARA,
    "lattafa khamrah opiniones duracion",
    "Lattafa Khamrah: Análisis Real, Maceración y Duración",
    "Analizamos el perfume árabe más viral de Amazon: evolución de canela y praliné, más de 10 horas en piel y costo mínimo por spray.",
    ["Lattafa Khamrah EDP", "Lattafa Khamrah Qahwa", "Maison Alhambra Kismet Magic", "Azzaro The Most Wanted"],
    "Heavy faceted crystal whiskey-style amber perfume flacon glowing with warm cognac liquid next to cinnamon sticks and roasted dates on dark oak"
  ),
  tx(
    "lattafa-yara-perfume-arabe-mujer-analisis-opiniones",
    "single-product",
    C.ARA,
    "lattafa yara rosa opiniones duracion",
    "Lattafa Yara (Rosa): Análisis, Duración y Opiniones Reales",
    "¿Realmente merece la fama Lattafa Yara? Probamos su aroma cremoso de orquídea y vainilla, fijación real en piel y rendimiento de 100 ml.",
    ["Lattafa Yara EDP", "Lattafa Yara Tous", "Ariana Grande Cloud", "Lattafa Nebras"],
    "Smooth matte pastel-pink cylindrical perfume bottle with metallic silver accents resting on cream alabaster stone surrounded by soft morning petals"
  ),
  tx(
    "armaf-club-de-nuit-intense-man-analisis-rendimiento",
    "single-product",
    C.ARA,
    "armaf club de nuit intense man opiniones",
    "Armaf Club de Nuit Intense Man: Análisis y Versiones",
    "Comparamos EDT, EDP y Pure Parfum de Armaf CDNIM: notas ahumadas y cítricas, duración de 9–11 horas y sprays por frasco de 105/150 ml.",
    ["Armaf Club de Nuit Intense Man", "Montblanc Explorer", "Afnan Supremacy Not Only Intense"],
    "Matte obsidian-black square heavy glass perfume bottle with silver metallic chain detail on dark slate catching crisp directional rim light"
  ),
  tx(
    "nautica-voyage-eau-de-toilette-analisis-calidad-precio",
    "single-product",
    C.ECO,
    "nautica voyage opiniones duracion",
    "Nautica Voyage EDT: Análisis del Clásico Más Vendido",
    "Análisis honesto de Nautica Voyage 100 ml: manzana verde y notas acuáticas, horas reales de duración y por qué lidera el bajo costo por spray.",
    ["Nautica Voyage EDT", "Davidoff Cool Water", "Versace Pour Homme", "Montblanc Legend Spirit"],
    "Clear ocean-inspired curved glass cologne bottle filled with pale seafoam-blue liquid sitting beside smooth coastal pebbles on sunlit pale oak"
  ),
  tx(
    "travalo-classic-hd-atomizador-recargable-viaje-analisis",
    "single-product",
    C.DEC,
    "travalo classic hd opiniones atomizador",
    "Travalo Classic HD 5 ml: Análisis del Atomizador Sin Fugas",
    "Probamos el atomizador recargable Travalo Classic HD: sistema Genie-S, cuántas pulverizaciones entrega (65 sprays) y resistencia en vuelos.",
    ["Travalo Classic HD 5 ml", "Lisapack Atomizador 5 ml", "Kit Viales Vidrio 10 ml"],
    "Close-up macro of a sleek brushed titanium 5ml refillable travel perfume atomizer with clear liquid level window resting beside a full glass perfume bottle"
  ),
  // Remaining 66 single-product reviews (no image)
  tx(
    "dior-sauvage-elixir-analisis-duracion-sprays",
    "single-product",
    C.HOM,
    "dior sauvage elixir opiniones duracion",
    "Dior Sauvage Elixir: Análisis de Fijación y Sprays Reales",
    "Reseña a fondo de Dior Sauvage Elixir 60 ml: especias oscuras, lavanda y regaliz con duración extrema que rinde con solo 2 sprays.",
    ["Dior Sauvage Elixir", "Dior Sauvage EDP", "Lattafa Asad", "Viktor & Rolf Spicebomb Extreme"]
  ),
  tx(
    "dior-homme-intense-analisis-elegancia-duracion",
    "single-product",
    C.HOM,
    "dior homme intense opiniones duracion",
    "Dior Homme Intense: Análisis del Icono de Iris y Amaderado",
    "Evaluamos Dior Homme Intense EDP: notas de iris atalcado, ambreta y cedro, longevidad en eventos nocturnos y costo por aplicación.",
    ["Dior Homme Intense", "Prada L'Homme Intense", "Givenchy Gentleman Reserve Privée"]
  ),
  tx(
    "chanel-allure-homme-sport-analisis-rendimiento",
    "single-product",
    C.HOM,
    "chanel allure homme sport opiniones",
    "Chanel Allure Homme Sport: Análisis de Frescura y Duración",
    "Revisión completa de Allure Homme Sport (EDT y Eau Extrême): naranja cítrica, haba tonka y rendimiento en clima cálido.",
    ["Chanel Allure Homme Sport", "Versace Pour Homme", "Bleu de Chanel EDP"]
  ),
  tx(
    "versace-eros-flame-analisis-especiado-duracion",
    "single-product",
    C.HOM,
    "versace eros flame opiniones duracion",
    "Versace Eros Flame EDP: Análisis, Notas y Rendimiento Real",
    "Mandarina picante, pimienta negra y vainilla: en qué se diferencia del Eros azul y cuántas horas rinde en clima templado o frío.",
    ["Versace Eros Flame", "Versace Eros EDP", "Paco Rabanne 1 Million Elixir"]
  ),
  tx(
    "versace-dylan-blue-pour-homme-analisis-opiniones",
    "single-product",
    C.HOM,
    "versace dylan blue opiniones duracion",
    "Versace Dylan Blue Pour Homme: Análisis Calidad-Precio",
    "Uno de los perfumes azules más completos en 100 y 200 ml: ambroxan, incienso suave, duración real y cálculo de costo por uso.",
    ["Versace Dylan Blue", "Dior Sauvage EDP", "Giorgio Armani Acqua di Giò Profondo"]
  ),
  tx(
    "versace-pour-homme-analisis-verano-oficina",
    "single-product",
    C.HOM,
    "versace pour homme opiniones duracion",
    "Versace Pour Homme EDT: Análisis para Calor y Oficina",
    "Limón, neroli y almizcle limpio con excelente aceptación: cuántos sprays requiere y cómo exprimir su formato de 200 ml.",
    ["Versace Pour Homme", "Chanel Allure Homme Sport", "Dolce & Gabbana Light Blue Eau Intense"]
  ),
  tx(
    "carolina-herrera-212-vip-black-analisis",
    "single-product",
    C.HOM,
    "carolina herrera 212 vip black opiniones",
    "Carolina Herrera 212 VIP Black: Análisis Nocturno y Estela",
    "Absenta, lavanda y vainilla negra en un perfume diseñado para fiestas y noches frescas: rendimiento real y sprays recomendados.",
    ["Carolina Herrera 212 VIP Black", "Versace Eros EDP", "Jean Paul Gaultier Ultra Male"]
  ),
  tx(
    "paco-rabanne-1-million-elixir-analisis",
    "single-product",
    C.HOM,
    "paco rabanne 1 million elixir opiniones",
    "Paco Rabanne 1 Million Elixir: Análisis y Horas de Duración",
    "Manzana licorosa, rosa damascena y vainilla intensa en la versión más duradera de 1 Million: rendimiento y cuándo elegirlo.",
    ["Paco Rabanne 1 Million Elixir", "Jean Paul Gaultier Le Male Elixir", "Armani Stronger With You Intensely"]
  ),
  tx(
    "jean-paul-gaultier-le-male-elixir-analisis",
    "single-product",
    C.HOM,
    "jean paul gaultier le male elixir opiniones",
    "JPG Le Male Elixir: Análisis de Miel, Tabaco y Duración",
    "Uno de los lanzamientos masculinos con mayor longevidad en Amazon: evolución, proyección en frío y cálculo de sprays por 125 ml.",
    ["Jean Paul Gaultier Le Male Elixir", "Jean Paul Gaultier Le Male Le Parfum", "Lattafa Khamrah"]
  ),
  tx(
    "jean-paul-gaultier-le-beau-le-parfum-analisis",
    "single-product",
    C.HOM,
    "jean paul gaultier le beau le parfum opiniones",
    "JPG Le Beau Le Parfum: Análisis de Coco, Madera y Fijación",
    "Coco amaderado, piña y haba tonka con gran estela primaveral y nocturna: rendimiento real y alternativas en Amazon.",
    ["Jean Paul Gaultier Le Beau Le Parfum", "Versace Eros EDP", "Lattafa Qaed Al Fursan"]
  ),
  tx(
    "jean-paul-gaultier-ultra-male-analisis",
    "single-product",
    C.HOM,
    "jean paul gaultier ultra male opiniones",
    "JPG Ultra Male: Análisis del Clásico Dulce de Pera y Vainilla",
    "Por qué Ultra Male sigue siendo referencia para fiesta, cuánto dura frente a Afnan 9pm y cuántos sprays usar.",
    ["Jean Paul Gaultier Ultra Male", "Afnan 9pm", "Versace Eros EDP"]
  ),
  tx(
    "giorgio-armani-acqua-di-gio-profondo-analisis",
    "single-product",
    C.HOM,
    "acqua di gio profondo opiniones duracion",
    "Acqua di Giò Profondo: Análisis Marino y Rendimiento Real",
    "Notas marinas minerales, mandarina verde y ciprés con mucha más fijación que el EDT clásico: análisis de 100 ml y costo por uso.",
    ["Giorgio Armani Acqua di Giò Profondo", "Dolce & Gabbana Light Blue Eau Intense", "Versace Dylan Blue"]
  ),
  tx(
    "giorgio-armani-stronger-with-you-intensely-analisis",
    "single-product",
    C.HOM,
    "stronger with you intensely opiniones",
    "Armani Stronger With You Intensely: Análisis y Duración",
    "Toffee, canela, vainilla y ámbar con una longevidad invernal imbatible: sprays óptimos, proyección y comparativa con Azzaro.",
    ["Giorgio Armani Stronger With You Intensely", "Azzaro The Most Wanted", "Jean Paul Gaultier Le Male Elixir"]
  ),
  tx(
    "yves-saint-laurent-y-eau-de-parfum-analisis",
    "single-product",
    C.HOM,
    "yves saint laurent y edp opiniones duracion",
    "YSL Y Eau de Parfum: Análisis de Versatilidad y Fijación",
    "Manzana verde, salvia y maderas ambaradas con proyección excelente durante 8+ horas: guía completa y rivales directos.",
    ["Yves Saint Laurent Y EDP", "Bleu de Chanel EDP", "Lattafa Fakhar Black"]
  ),
  tx(
    "yves-saint-laurent-myslf-edp-analisis",
    "single-product",
    C.HOM,
    "ysl myslf edp opiniones duracion",
    "YSL MYSLF Eau de Parfum: Análisis de Flor de Azahar y Refill",
    "El lanzamiento limpio y moderno de Yves Saint Laurent con frasco recargable: duración en piel, versatilidad y ahorro con refill.",
    ["Yves Saint Laurent MYSLF EDP", "Yves Saint Laurent Y EDP", "Prada L'Homme"]
  ),
  tx(
    "dolce-gabbana-light-blue-eau-intense-hombre-analisis",
    "single-product",
    C.HOM,
    "light blue eau intense hombre opiniones",
    "D&G Light Blue Eau Intense Hombre: Análisis para Verano",
    "Pomelo salado, enebro y almizcle ambarado que resiste temperaturas altas mejor que casi cualquier cítrico de diseñador.",
    ["Dolce & Gabbana Light Blue Eau Intense", "Giorgio Armani Acqua di Giò Profondo", "Versace Pour Homme"]
  ),
  tx(
    "dolce-gabbana-the-one-edp-hombre-analisis",
    "single-product",
    C.HOM,
    "dolce gabbana the one edp opiniones duracion",
    "D&G The One EDP Hombre: Análisis de Tabaco, Ámbar y Duración",
    "El aroma de citas por excelencia evaluado con honestidad: por qué enamora en distancias cortas y cómo mejorar su fijación.",
    ["Dolce & Gabbana The One EDP", "Viktor & Rolf Spicebomb Extreme", "Dior Homme Intense"]
  ),
  tx(
    "prada-lhomme-edt-analisis-oficina-limpio",
    "single-product",
    C.HOM,
    "prada lhomme opiniones duracion",
    "Prada L'Homme: Análisis del Rey de la Oficina y Olor Limpio",
    "Iris jabonoso, neroli y ámbar pulcro con elegancia impecable en camisa: duración en jornada laboral y sprays ideales.",
    ["Prada L'Homme", "Dior Homme Intense", "Bleu de Chanel EDP"]
  ),
  tx(
    "viktor-rolf-spicebomb-extreme-analisis",
    "single-product",
    C.CON,
    "spicebomb extreme opiniones duracion",
    "Viktor & Rolf Spicebomb Extreme: Análisis de Invierno",
    "Vainilla bourbon, tabaco y pimienta negra con rendimiento sobresaliente bajo cero: sprays por puesta y alternativas.",
    ["Viktor & Rolf Spicebomb Extreme", "Armani Stronger With You Intensely", "Tom Ford Ombré Leather"]
  ),
  tx(
    "tom-ford-ombre-leather-edp-analisis",
    "single-product",
    C.CON,
    "tom ford ombre leather opiniones duracion",
    "Tom Ford Ombré Leather EDP: Análisis de Cuero y Fijación",
    "Cuero liso, cardamomo y jazmín sambac de alta gama en Amazon: cuántas horas dura y cuántos meses rinde un frasco de 100 ml.",
    ["Tom Ford Ombré Leather EDP", "Rasasi La Yuqawam", "Dior Fahrenheit"]
  ),
  tx(
    "carolina-herrera-212-vip-rose-analisis",
    "single-product",
    C.MUJ,
    "carolina herrera 212 vip rose opiniones",
    "Carolina Herrera 212 VIP Rosé: Análisis de Champán y Durazno",
    "Aroma chispeante, femenino y versátil para celebraciones y primavera: fijación real en piel y formatos de 80/125 ml.",
    ["Carolina Herrera 212 VIP Rosé", "Versace Bright Crystal", "Chanel Chance Eau Tendre"]
  ),
  tx(
    "chanel-coco-mademoiselle-edp-analisis",
    "single-product",
    C.MUJ,
    "chanel coco mademoiselle opiniones duracion",
    "Chanel Coco Mademoiselle EDP: Análisis y Rendimiento Real",
    "Naranja, rosa turca y pachulí limpio en uno de los perfumes femeninos más duraderos y halagados de la historia.",
    ["Chanel Coco Mademoiselle EDP", "Miss Dior EDP", "Armaf Club de Nuit Woman"]
  ),
  tx(
    "chanel-chance-eau-tendre-analisis",
    "single-product",
    C.MUJ,
    "chanel chance eau tendre opiniones",
    "Chanel Chance Eau Tendre: Análisis de Membrillo y Frescura",
    "Elegancia ligera y luminosa para uso diario y primavera: comparamos EDT vs EDP en horas de duración y costo por spray.",
    ["Chanel Chance Eau Tendre", "Versace Bright Crystal", "Dolce & Gabbana Light Blue Mujer"]
  ),
  tx(
    "dior-jadore-eau-de-parfum-analisis",
    "single-product",
    C.MUJ,
    "dior jadore eau de parfum opiniones",
    "Dior J'adore Eau de Parfum: Análisis del Bouquet Dorado",
    "Pera, jazmín y rosa de Damasco con refinamiento clásico: longevidad real, sprays recomendados y comparativa con La Vie Est Belle.",
    ["Dior J'adore EDP", "Lancôme La Vie Est Belle", "Giorgio Armani My Way"]
  ),
  tx(
    "miss-dior-eau-de-parfum-analisis",
    "single-product",
    C.MUJ,
    "miss dior eau de parfum opiniones duracion",
    "Miss Dior Eau de Parfum: Análisis de Rosa, Peonía y Vainilla",
    "Revisión de la fórmula actual de Miss Dior EDP: fijación en piel y ropa, estela romántica y duración de un frasco de 100 ml.",
    ["Miss Dior Eau de Parfum", "Chanel Coco Mademoiselle", "Prada Paradoxe"]
  ),
  tx(
    "dior-hypnotic-poison-edt-analisis",
    "single-product",
    C.MUJ,
    "dior hypnotic poison opiniones duracion",
    "Dior Hypnotic Poison: Análisis de Almendra Amarga y Vainilla",
    "Por qué este clásico nocturno hipnótico sigue destacando en duración en clima frío y cuántos sprays bastan por puesta.",
    ["Dior Hypnotic Poison", "YSL Black Opium", "Burberry Goddess"]
  ),
  tx(
    "versace-bright-crystal-analisis-duracion",
    "single-product",
    C.MUJ,
    "versace bright crystal opiniones duracion",
    "Versace Bright Crystal (y Absolu): Análisis Fresco Femenino",
    "Yuzu, granada y peonía para calor y oficina: cuándo conviene pagar un poco más por la versión Absolu para ganar horas.",
    ["Versace Bright Crystal", "Versace Bright Crystal Absolu", "Chanel Chance Eau Tendre"]
  ),
  tx(
    "versace-crystal-noir-analisis-nocturno",
    "single-product",
    C.MUJ,
    "versace crystal noir opiniones duracion",
    "Versace Crystal Noir: Análisis de Cardamomo, Coco y Sándalo",
    "Sensualidad cremosa y misteriosa con excelente precio por mililitro: diferencias entre EDT y EDP y rendimiento real.",
    ["Versace Crystal Noir", "Carolina Herrera Good Girl", "Mugler Alien"]
  ),
  tx(
    "yves-saint-laurent-black-opium-edp-analisis",
    "single-product",
    C.MUJ,
    "ysl black opium opiniones duracion",
    "YSL Black Opium EDP: Análisis de Café, Vainilla y Duración",
    "Análisis profundo del éxito nocturno de Yves Saint Laurent: proyección, versiones Le Parfum/Over Red y costo por uso.",
    ["Yves Saint Laurent Black Opium", "Carolina Herrera Good Girl", "Lattafa Khamrah Qahwa"]
  ),
  tx(
    "lancome-la-vie-est-belle-edp-analisis",
    "single-product",
    C.MUJ,
    "lancome la vie est belle opiniones duracion",
    "Lancôme La Vie Est Belle EDP: Análisis de Praliné y Estela",
    "Iris, praliné y pachulí con una de las mayores proyecciones femeninas del mercado: sprays óptimos y formato recargable.",
    ["Lancôme La Vie Est Belle", "Dior J'adore", "Prada Paradoxe"]
  ),
  tx(
    "giorgio-armani-my-way-edp-analisis",
    "single-product",
    C.MUJ,
    "giorgio armani my way opiniones duracion",
    "Giorgio Armani My Way EDP: Análisis de Nardo y Sistema Refill",
    "Flor de naranjo, nardo vibrante y vainilla de Madagascar con sistema de recarga sin goteo que reduce el gasto anual.",
    ["Giorgio Armani My Way", "Prada Paradoxe", "Yves Saint Laurent Libre"]
  ),
  tx(
    "giorgio-armani-si-eau-de-parfum-analisis",
    "single-product",
    C.MUJ,
    "giorgio armani si edp opiniones duracion",
    "Giorgio Armani Sì Eau de Parfum: Análisis de Grosella y Rosa",
    "Elegancia chipre-frutal con excelente rendimiento en otoño e invierno: duración real y comparativa con Sì Passione.",
    ["Giorgio Armani Sì EDP", "Lancôme La Vie Est Belle", "Chanel Coco Mademoiselle"]
  ),
  tx(
    "prada-paradoxe-eau-de-parfum-analisis",
    "single-product",
    C.MUJ,
    "prada paradoxe opiniones duracion",
    "Prada Paradoxe EDP: Análisis, Estela y Botella Recargable",
    "Neroli, ámbar blanco y almizcle moderno en un frasco triangular recargable: prueba de duración y costo por aplicación.",
    ["Prada Paradoxe EDP", "Yves Saint Laurent Libre", "Giorgio Armani My Way"]
  ),
  tx(
    "mugler-alien-eau-de-parfum-analisis",
    "single-product",
    C.CON,
    "mugler alien opiniones duracion",
    "Mugler Alien Eau de Parfum: Análisis de Jazmín y Ámbar Blanco",
    "Tres notas minimalistas con una proyección monumental: cuántos sprays usar para no saturar y cómo funciona su recarga.",
    ["Mugler Alien EDP", "Versace Crystal Noir", "Carolina Herrera Good Girl"]
  ),
  tx(
    "dolce-gabbana-light-blue-mujer-analisis",
    "single-product",
    C.MUJ,
    "dolce gabbana light blue mujer opiniones",
    "D&G Light Blue Mujer: Análisis del Clásico Cítrico Veraniego",
    "Limón siciliano, manzana Granny Smith y cedro blanco: evaluación de fijación, formato 100 ml y alternativa Eau Intense.",
    ["Dolce & Gabbana Light Blue Mujer", "Versace Bright Crystal", "Elizabeth Arden Green Tea"]
  ),
  tx(
    "burberry-goddess-eau-de-parfum-analisis",
    "single-product",
    C.CON,
    "burberry goddess opiniones duracion",
    "Burberry Goddess EDP: Análisis del Trío de Vainillas y Lavanda",
    "Por qué Burberry Goddess se convirtió en favorito gourmand femenino: longevidad, suavidad en secado y formato recargable.",
    ["Burberry Goddess EDP", "Yves Saint Laurent Libre", "Lattafa Angham"]
  ),
  tx(
    "ariana-grande-cloud-edp-analisis",
    "single-product",
    C.ECO,
    "ariana grande cloud opiniones duracion",
    "Ariana Grande Cloud EDP: Análisis Dulce Calidad-Precio",
    "Lavanda, coco, praliné y almizcle aireado con gran parecido al estilo ambarado nicho por una fracción del precio.",
    ["Ariana Grande Cloud EDP", "Armaf Club de Nuit Untold", "Lattafa Yara"]
  ),
  tx(
    "sol-de-janeiro-cheirosa-62-bruma-analisis",
    "single-product",
    C.ECO,
    "sol de janeiro cheirosa 62 opiniones",
    "Sol de Janeiro Cheirosa 62: Análisis de Pistacho y Caramelo",
    "Cuánto rinde realmente el frasco de 240 ml de la bruma más vendida en Amazon, fijación en piel/cabello y costo por spray.",
    ["Sol de Janeiro Cheirosa 62", "Sol de Janeiro Cheirosa 68", "Billie Eilish Eilish"]
  ),
  tx(
    "billie-eilish-eilish-edp-analisis",
    "single-product",
    C.ECO,
    "billie eilish perfume opiniones duracion",
    "Billie Eilish Eilish EDP: Análisis de Vainilla, Cacao y Fijación",
    "Un gourmand cálido y envolvente muy bien valorado en Amazon: duración en piel, proyección y comparativa frente a Lattafa Nebras.",
    ["Billie Eilish Eilish EDP", "Lattafa Nebras", "Burberry Goddess"]
  ),
  tx(
    "lattafa-asad-perfume-arabe-analisis",
    "single-product",
    C.ARA,
    "lattafa asad opiniones duracion",
    "Lattafa Asad EDP: Análisis de Pimienta, Vainilla y Rendimiento",
    "Prueba real de Lattafa Asad 100 ml: evolución especiada, necesidad de maceración y cuántas horas aguanta por menos de 30 €/$.",
    ["Lattafa Asad EDP", "Dior Sauvage Elixir", "Lattafa Khamrah"]
  ),
  tx(
    "lattafa-badee-al-oud-oud-for-glory-analisis",
    "single-product",
    C.ARA,
    "lattafa oud for glory opiniones duracion",
    "Lattafa Bade'e Al Oud (Oud for Glory): Análisis y Fijación",
    "Azafrán, madera de agar oscura y pachulí con presencia intensa de más de 10 horas: dosificación exacta y ocasiones.",
    ["Lattafa Bade'e Al Oud Oud for Glory", "Swiss Arabian Shaghaf Oud", "Lattafa Asad"]
  ),
  tx(
    "lattafa-fakhar-black-hombre-analisis",
    "single-product",
    C.ARA,
    "lattafa fakhar black opiniones duracion",
    "Lattafa Fakhar Black: Análisis Fresco-Dulce para Diario",
    "Manzana, jengibre, salvia y haba tonka a precio imbatible: longevidad real, sprays por sesión y comparativa con YSL Y EDP.",
    ["Lattafa Fakhar Black", "Yves Saint Laurent Y EDP", "Lattafa Ramz Silver"]
  ),
  tx(
    "lattafa-qaed-al-fursan-analisis-pina",
    "single-product",
    C.ARA,
    "lattafa qaed al fursan opiniones",
    "Lattafa Qaed Al Fursan: Análisis de Piña Jugosa y Madera",
    "Uno de los perfumes árabes más económicos para layering y clima cálido: fijación real y trucos para prolongarlo.",
    ["Lattafa Qaed Al Fursan", "Armaf Club de Nuit Intense Man", "Rasasi Hawas"]
  ),
  tx(
    "lattafa-yara-tous-amarillo-analisis",
    "single-product",
    C.ARA,
    "lattafa yara tous opiniones duracion",
    "Lattafa Yara Tous (Amarillo): Análisis de Mango y Coco",
    "Versión tropical solar de la saga Yara: evolución frutal en verano, horas de duración y costo por pulverización.",
    ["Lattafa Yara Tous", "Lattafa Yara", "Lattafa Bade'e Al Oud Sublime"]
  ),
  tx(
    "lattafa-nebras-perfume-arabe-analisis",
    "single-product",
    C.ARA,
    "lattafa nebras opiniones duracion",
    "Lattafa Nebras EDP: Análisis de Cacao, Bayas Rojas y Vainilla",
    "Un gourmand árabe unisex con estela deliciosa y gran persistencia en prendas: rendimiento real y rivales en Amazon.",
    ["Lattafa Nebras", "Billie Eilish Eilish", "Lattafa Eclaire"]
  ),
  tx(
    "lattafa-eclaire-perfume-caramelo-analisis",
    "single-product",
    C.ARA,
    "lattafa eclaire opiniones duracion",
    "Lattafa Eclaire EDP: Análisis de Caramelo, Leche y Miel",
    "El fenómeno gourmand cremoso de Lattafa en Amazon: horas de duración, maceración inicial y sprays recomendados.",
    ["Lattafa Eclaire", "Lattafa Nebras", "Lattafa Yara"]
  ),
  tx(
    "armaf-club-de-nuit-iconic-analisis",
    "single-product",
    C.ARA,
    "armaf club de nuit iconic opiniones",
    "Armaf Club de Nuit Iconic: Análisis del Azul Árabe Versátil",
    "Pomelo, incienso y maderas limpias inspiradas en la perfumería azul de lujo: duración real y relación calidad-precio.",
    ["Armaf Club de Nuit Iconic", "Bleu de Chanel EDP", "Versace Dylan Blue"]
  ),
  tx(
    "armaf-club-de-nuit-untold-analisis",
    "single-product",
    C.ARA,
    "armaf club de nuit untold opiniones",
    "Armaf Club de Nuit Untold: Análisis de Azafrán y Ámbar Gris",
    "Aroma etéreo de algodón de azúcar amaderado con enorme estela unisex: cómo evitar la fatiga olfativa al usarlo.",
    ["Armaf Club de Nuit Untold", "Ariana Grande Cloud", "Orientica Amber Rouge"]
  ),
  tx(
    "armaf-club-de-nuit-woman-analisis",
    "single-product",
    C.ARA,
    "armaf club de nuit woman opiniones",
    "Armaf Club de Nuit Woman: Análisis Elegante Calidad-Precio",
    "Naranja, rosa y pachulí sofisticado con gran rendimiento en oficina y eventos por una fracción del precio de lujo.",
    ["Armaf Club de Nuit Woman", "Chanel Coco Mademoiselle", "Armaf Club de Nuit Imperiale"]
  ),
  tx(
    "afnan-9pm-edp-analisis-duracion-fiesta",
    "single-product",
    C.ARA,
    "afnan 9pm opiniones duracion",
    "Afnan 9pm EDP: Análisis de Manzana, Vainilla y Proyección",
    "El perfume árabe juvenil más buscado para salidas nocturnas: horas reales en piel, cómo verificar originalidad y costo por spray.",
    ["Afnan 9pm EDP", "Jean Paul Gaultier Ultra Male", "Lattafa Ramz Silver"]
  ),
  tx(
    "afnan-supremacy-not-only-intense-analisis",
    "single-product",
    C.ARA,
    "afnan supremacy not only intense opiniones",
    "Afnan Supremacy Not Only Intense: Análisis Extrait de Parfum",
    "Grosella negra, bergamota y musgo de roble en concentración Extrait: rendimiento superior a 10 horas y perfil elegante.",
    ["Afnan Supremacy Not Only Intense", "Armaf Club de Nuit Intense Man", "Montblanc Explorer"]
  ),
  tx(
    "afnan-turathi-blue-analisis-verano",
    "single-product",
    C.ARA,
    "afnan turathi blue opiniones duracion",
    "Afnan Turathi Blue: Análisis de Pomelo, Ámbar y Fijación",
    "Uno de los mejores perfumes árabes cítricos para calor: excelente atomizador, 7–9 horas de duración y gran versatilidad.",
    ["Afnan Turathi Blue", "Rasasi Hawas", "Lattafa Maahir Legacy"]
  ),
  tx(
    "al-haramain-amber-oud-gold-edition-analisis",
    "single-product",
    C.ARA,
    "al haramain amber oud gold edition opiniones",
    "Al Haramain Amber Oud Gold Edition: Análisis Modo Bestia",
    "Melón, piña y vainilla almizclada con una proyección y longevidad que superan las 12 horas con solo 2 pulverizaciones.",
    ["Al Haramain Amber Oud Gold Edition", "Bharara King", "Lattafa Khamrah"]
  ),
  tx(
    "al-haramain-detour-noir-analisis-vainilla",
    "single-product",
    C.ARA,
    "al haramain detour noir opiniones",
    "Al Haramain Detour Noir: Análisis de Manzana y Vainilla",
    "Calidad olfativa sorprendente en clima fresco y otoño por un precio reducido: evaluación del atomizador y duración real.",
    ["Al Haramain Detour Noir", "Lattafa Khamrah", "Afnan 9pm"]
  ),
  tx(
    "rasasi-hawas-for-him-analisis-duracion",
    "single-product",
    C.ARA,
    "rasasi hawas for him opiniones duracion",
    "Rasasi Hawas for Him: Análisis Acuático de Alto Rendimiento",
    "Ciruela, bergamota, canela y ámbar gris en un perfume veraniego que proyecta con fuerza durante toda la jornada.",
    ["Rasasi Hawas for Him", "Afnan Turathi Blue", "Paco Rabanne Invictus"]
  ),
  tx(
    "bharara-king-edp-analisis-proyeccion",
    "single-product",
    C.ARA,
    "bharara king opiniones duracion",
    "Bharara King EDP: Análisis de Frutas Dulces y Proyección",
    "Naranja, limón y notas frutales sobre vainilla y almizcle blanco con estela intensa en presentaciones de 100 y 200 ml.",
    ["Bharara King EDP", "Al Haramain Amber Oud Gold Edition", "Versace Eros EDP"]
  ),
  tx(
    "swiss-arabian-shaghaf-oud-analisis",
    "single-product",
    C.ARA,
    "swiss arabian shaghaf oud opiniones",
    "Swiss Arabian Shaghaf Oud: Análisis de Oud, Praliné y Rosa",
    "Fragancia oriental unisex opulenta y duradera en frasco dorado: cuántas horas fija y cómo dosificarla correctamente.",
    ["Swiss Arabian Shaghaf Oud", "Lattafa Oud for Glory", "Lattafa Bade'e Al Oud Amethyst"]
  ),
  tx(
    "davidoff-cool-water-man-analisis-clasico",
    "single-product",
    C.ECO,
    "davidoff cool water opiniones duracion",
    "Davidoff Cool Water Man: Análisis del Clásico en 125/200 ml",
    "Menta, lavanda y notas marinas a precio imbatible: rendimiento real hoy en día y trucos de reaplicación en verano.",
    ["Davidoff Cool Water Man", "Nautica Voyage", "Azzaro Chrome"]
  ),
  tx(
    "montblanc-explorer-edp-analisis-oficina",
    "single-product",
    C.ECO,
    "montblanc explorer opiniones duracion",
    "Montblanc Explorer EDP: Análisis de Bergamota y Ambrofix",
    "Versatilidad absoluta para trabajo y eventos todo el año: duración de 6–8 horas, formatos de 100/200 ml y comparativa con Armaf.",
    ["Montblanc Explorer EDP", "Armaf Club de Nuit Intense Man", "Versace Dylan Blue"]
  ),
  tx(
    "azzaro-the-most-wanted-edp-intense-analisis",
    "single-product",
    C.HOM,
    "azzaro the most wanted opiniones duracion",
    "Azzaro The Most Wanted EDP Intense: Análisis de Fijación",
    "Cardamomo picante, caramelo toffee y madera ambarada con gran longevidad en citas nocturnas e invierno.",
    ["Azzaro The Most Wanted EDP Intense", "Armani Stronger With You Intensely", "Paco Rabanne 1 Million Elixir"]
  ),
  tx(
    "calvin-klein-ck-one-edt-analisis-200ml",
    "single-product",
    C.ECO,
    "calvin klein ck one opiniones duracion",
    "Calvin Klein CK One 200 ml: Análisis del Icono Unisex Fresco",
    "Té verde, bergamota y almizcle limpio con uno de los costos por mililitro más bajos de Amazon: duración y cómo aprovecharlo.",
    ["Calvin Klein CK One 200 ml", "Davidoff Cool Water", "Nautica Voyage"]
  ),
  tx(
    "hugo-boss-bottled-edt-analisis-clasico",
    "single-product",
    C.ECO,
    "hugo boss bottled opiniones duracion",
    "Hugo Boss Bottled (Nº 6): Análisis de Manzana y Vainilla",
    "Un clásico cálido y elegante para oficina y otoño: rendimiento actual, formato 200 ml y alternativas más intensas de la línea.",
    ["Hugo Boss Bottled EDT", "Hugo Boss Bottled Elixir", "Montblanc Explorer"]
  ),
  tx(
    "bentley-for-men-intense-analisis-ron-cuero",
    "single-product",
    C.ECO,
    "bentley for men intense opiniones duracion",
    "Bentley for Men Intense: Análisis de Ron, Cuero y Especias",
    "Perfumería madura con calidad de nicho a precio económico: más de 9 horas de fijación y solo 3 sprays por puesta.",
    ["Bentley for Men Intense", "Lalique Encre Noire", "Tom Ford Ombré Leather"]
  ),
  tx(
    "lalique-encre-noire-analisis-vetiver",
    "single-product",
    C.ECO,
    "lalique encre noire opiniones duracion",
    "Lalique Encre Noire: Análisis del Vetiver Más Económico",
    "Ciprés y vetiver terroso en un frasco minimalista de cristal: para quién es ideal, longevidad y relación calidad-precio.",
    ["Lalique Encre Noire", "Bentley for Men Intense", "Terre d'Hermès"]
  ),
  tx(
    "elizabeth-arden-green-tea-analisis-fresco",
    "single-product",
    C.ECO,
    "elizabeth arden green tea opiniones",
    "Elizabeth Arden Green Tea: Análisis del Clásico de Verano",
    "Té verde, limón y menta refrescante para días calurosos a un costo mínimo por spray: duración real y formatos de 100 ml.",
    ["Elizabeth Arden Green Tea", "Dolce & Gabbana Light Blue Mujer", "Calvin Klein CK One"]
  ),
  tx(
    "tiras-olfativas-secantes-blotter-strips-cata-analisis",
    "single-product",
    C.DEC,
    "tiras olfativas secantes blotter strips",
    "Tiras Olfativas Secantes (Blotter Strips): Guía y Análisis",
    "Por qué las tiras de papel absorbente sin perfume son clave para catar perfumes en casa, comparar lotes y probar maceración.",
    ["Tiras Olfativas Papel Secante Pack 200", "Kit Viales Decant Vidrio 5 ml", "Travalo Classic HD"]
  ),
];

// ============================================================================
// 140 INFORMATIONAL ARTICLES (0 images, 900-1300 words, min 850 words)
// ============================================================================
const INFORMATIONAL = [
  // --- Cluster REND (24 informational guides) ---
  inf(
    "cuantas-pulverizaciones-tiene-perfume-100-ml-50-ml-30-ml",
    C.REND,
    "cuantas pulverizaciones tiene un perfume de 100 ml",
    "Cuántas Pulverizaciones (Sprays) Tiene un Perfume de 30, 50 y 100 ml",
    "Tabla exacta de sprays por mililitro según tipo de atomizador (0,07 a 0,13 ml) para calcular cuánto rinde cualquier frasco de perfume.",
    ["Versace Eros 200 ml", "Travalo Classic HD 5 ml"]
  ),
  inf(
    "cuanto-dura-un-perfume-de-100-ml-uso-diario",
    C.REND,
    "cuanto dura un perfume de 100 ml",
    "¿Cuánto Dura un Perfume de 100 ml Usándolo Todos los Días?",
    "Cálculo práctico por rutina (2, 4, 6 y 8 sprays diarios) para saber exactamente cuántos meses aguanta un frasco de 100 ml.",
    ["Dior Sauvage EDP 100 ml", "Lattafa Khamrah 100 ml"]
  ),
  inf(
    "cuanto-dura-un-perfume-de-50-ml-y-30-ml",
    C.REND,
    "cuanto dura un perfume de 50 ml",
    "Cuánto Dura un Perfume de 50 ml y 30 ml Según tus Aplicaciones",
    "Descubre en meses y días cuánto rinden los frascos medianos y pequeños frente a 100 ml y cuándo evitan que tu fragancia se oxide.",
    ["Dior Sauvage Elixir 60 ml", "Bleu de Chanel EDP 50 ml"]
  ),
  inf(
    "cuantos-ml-salen-en-cada-spray-atomizador",
    C.REND,
    "cuantos ml salen en un spray de perfume",
    "Cuántos Mililitros Salen en Cada Spray Según el Atomizador",
    "Diferencias técnicas entre válvulas de bruma fina (0,07 ml), estándar (0,09 ml) y atomizadores presurizados (0,12 ml).",
    ["Dior Sauvage EDP", "Travalo Classic HD 5 ml"]
  ),
  inf(
    "como-calcular-costo-por-aplicacion-perfume",
    C.REND,
    "como calcular costo por aplicacion perfume",
    "Cómo Calcular el Costo Real por Spray y por Día de tu Perfume",
    "Aprende la fórmula del costo por puesta para comparar perfumes económicos, árabes y de diseñador con números reales.",
    ["Lattafa Khamrah", "Nautica Voyage"]
  ),
  inf(
    "cuantas-aplicaciones-rinde-decant-2ml-5ml-10ml",
    C.REND,
    "cuantas aplicaciones rinde un decant de 5 ml",
    "Cuántas Aplicaciones Rinde un Decant de 2 ml, 5 ml y 10 ml",
    "Equivalencia exacta en sprays y días de uso de cada vial de muestra para planificar viajes o probar perfumes antes de comprar el frasco.",
    ["Kit Viales Vidrio 5 ml con Jeringa", "Travalo Classic HD 5 ml"]
  ),
  inf(
    "cuantos-sprays-perfume-ponerse-segun-concentracion",
    C.REND,
    "cuantos sprays de perfume ponerse",
    "Cuántos Sprays de Perfume Ponerse Según Concentración y Clima",
    "Guía de dosificación exacta para EDC, EDT, EDP y Elixir sin desperdiciar producto ni saturar a quienes te rodean.",
    ["Dior Sauvage Elixir", "Yves Saint Laurent Libre EDP"]
  ),
  inf(
    "que-tamano-de-perfume-conviene-comprar-30-50-100-200",
    "rendimiento-pulverizaciones-y-calculadora",
    "que tamano de perfume conviene comprar",
    "Qué Tamaño de Perfume Conviene Comprar: 30, 50, 100 o 200 ml",
    "Regla de rotación y ahorro por mililitro para decidir el tamaño óptimo según cuántos perfumes tengas en tu estantería.",
    ["Versace Eros 200 ml", "Versace Dylan Blue 200 ml"]
  ),
  inf(
    "por-que-atomizadores-presurizados-gastan-mas-perfume",
    C.REND,
    "atomizador presurizado perfume gasta mas",
    "Atomizador Presurizado vs Estándar: Por Qué Gastan Distinto",
    "Cómo funcionan las boquillas presurizadas de marcas como Dior o Mancera, cuánta nube liberan y cómo controlar la dosis.",
    ["Dior Sauvage EDP", "Travalo Classic HD 5 ml"]
  ),
  inf(
    "como-saber-cuanto-perfume-queda-frasco-opaco",
    C.REND,
    "como saber cuanto perfume queda en frasco opaco",
    "Cómo Saber Cuánto Perfume Queda en un Frasco Opaco o Negro",
    "Cuatro métodos prácticos (linterna LED, báscula de precisión, condensación fría y densidad) para medir el nivel real sin abrir la botella.",
    ["Armaf Club de Nuit Intense Man", "Paco Rabanne 1 Million"]
  ),
  inf(
    "cuanto-pesa-un-perfume-lleno-vs-vacio-densidad",
    C.REND,
    "cuanto pesa un perfume de 100 ml",
    "Cuánto Pesa un Perfume de 100 ml (Líquido + Vidrio) al Viajar",
    "Densidad del alcohol perfumista (0,82–0,85 g/ml), peso real del frasco en maleta y cómo estimar los ml restantes con báscula.",
    ["Travalo Classic HD 5 ml", "Estuche Rígido EVA Viaje Perfumes"]
  ),
  inf(
    "que-son-los-perfumes-tester-rinden-igual",
    C.REND,
    "que son los perfumes tester duran igual",
    "Qué Son los Perfumes Tester y Si Rinden Igual que el Regular",
    "Desmontamos el mito de que el tester dura más: misma fórmula y lote, diferencias de caja/tapón y qué revisar al comprar.",
    ["Montblanc Explorer EDP", "Versace Dylan Blue"]
  ),
  inf(
    "como-funciona-sistema-refill-recarga-perfumes",
    C.REND,
    "como recargar perfume refill sin derramar",
    "Cómo Funcionan los Frascos Recargables (Refill) y Cuánto Ahorran",
    "Paso a paso del mecanismo de parada automática en Dior, YSL, Prada y Armani y análisis real del ahorro por mililitro.",
    ["Dior Sauvage Refill 300 ml", "Prada Paradoxe Refill 100 ml"]
  ),
  inf(
    "cuanto-rinde-body-mist-250-ml-frente-edp",
    C.REND,
    "cuanto rinde una bruma corporal body mist",
    "Cuánto Rinde un Body Mist de 250 ml Frente a un Eau de Parfum",
    "Comparamos consumo de sprays diarios, necesidad de reaplicación y costo por hora perfumada entre brumas corporales y EDP.",
    ["Sol de Janeiro Cheirosa 62", "Ariana Grande Cloud"]
  ),
  inf(
    "cuanto-rinde-perfume-en-aceite-roll-on-6ml-12ml",
    C.REND,
    "cuanto rinde perfume en aceite roll on",
    "Cuánto Rinde un Perfume en Aceite (Roll-On) de 6 ml y 12 ml",
    "Por qué un aceite árabe sin alcohol de 12 ml puede superar los 8 meses de uso diario y cómo dosificarlo sin manchar.",
    ["Swiss Arabian Jamila Perfume Oil", "Al-Rehab Choco Musk Roll-On"]
  ),
  inf(
    "cuantos-perfumes-tener-rotacion-no-se-oxiden",
    C.REND,
    "cuantos perfumes tener en rotacion",
    "Cuántos Perfumes Tener en Rotación para Terminarlos a Tiempo",
    "Planifica tu armario olfativo (3 a 6 frascos por estación) para disfrutar variedad sin que los cítricos pierdan frescura.",
    ["Organizador Acrílico Giratorio 360°", "Bleu de Chanel EDP"]
  ),
  inf(
    "costo-por-hora-de-fijacion-metrica-inteligente",
    C.REND,
    "costo por hora de fijacion perfume",
    "Costo por Hora de Fijación: Cómo Medir Si un Perfume Compensa",
    "Por qué un perfume barato de 2 horas puede salir más caro al año que un EDP o árabe concentrado de 9 horas.",
    ["Lattafa Khamrah", "Nautica Voyage"]
  ),
  inf(
    "por-que-los-primeros-sprays-salen-vacios-cebado",
    C.REND,
    "primeros sprays perfume salen vacios cebado",
    "Por Qué los Primeros Sprays de un Perfume Nuevo Salen Vacíos",
    "Cómo funciona el cebado del tubo capilar en un frasco recién desprecintado y por qué sirve como señal rápida de autenticidad.",
    ["Dior Sauvage EDP", "Carolina Herrera Good Girl"]
  ),
  inf(
    "rendimiento-perfume-en-piel-vs-ropa-consumo-ml",
    C.REND,
    "gastar menos perfume aplicando piel y ropa",
    "Cómo Reducir tu Consumo de Perfumes Sin Perder Proyección",
    "Estrategia combinada de hidratación y puntos clave que te permite pasar de 7 a 4 sprays diarios duplicando la vida del frasco.",
    ["CeraVe Crema Hidratante Sin Perfume", "Yves Saint Laurent Y EDP"]
  ),
  inf(
    "diferencia-formato-splash-sin-spray-vs-vaporizador",
    C.REND,
    "perfume splash vs vaporizador consumo",
    "Perfume Splash Sin Atomizador vs Vaporizador: Consumo y Oxidación",
    "Por qué los frascos abiertos sin spray oxidan más rápido y cómo convertir una colonia splash en vaporizador con decants.",
    ["Calvin Klein CK One 200 ml", "Kit Viales Vidrio 10 ml"]
  ),
  inf(
    "cuanto-gasta-una-persona-al-ano-en-perfumes",
    C.REND,
    "presupuesto anual perfumes ahorro",
    "Cómo Calcular tu Presupuesto Anual en Perfumes sin Gastar de Más",
    "Guía financiera práctica para combinar 1 perfume diario económico, 1 versátil de diseñador y 1 nocturno de alto rendimiento.",
    ["Nautica Voyage", "Lattafa Asad"]
  ),
  inf(
    "que-hacer-cuando-quedan-ultimos-mililitros-frasco",
    C.REND,
    "aprovechar ultimos mililitros frasco perfume",
    "Cómo Aprovechar los Últimos Mililitros del Fondo de tu Perfume",
    "Trucos seguros de inclinación del tubo capilar y extracción limpia para no tirar el último 5% del frasco.",
    ["Jeringas 5 ml con Adaptador Perfume", "Kit Viales Vidrio 5 ml"]
  ),

  // --- Cluster FIJ (24 informational guides) ---
  inf(
    "por-que-mi-perfume-no-me-dura-nada-en-la-piel",
    C.FIJ,
    "por que mi perfume no me dura nada",
    "Por Qué Mi Perfume No Me Dura Nada: 7 Causas y Soluciones",
    "Piel seca, anosmia olfativa, pH ácido o mal almacenaje: diagnostica por qué tu fragancia desaparece y cómo alargarla horas.",
    ["CeraVe Crema Hidratante Sin Perfume", "Dior Sauvage EDP"]
  ),
  inf(
    "que-es-fatiga-olfativa-anosmia-perfume-como-evitarla",
    C.FIJ,
    "fatiga olfativa perfume anosmia",
    "Qué Es la Fatiga Olfativa (Anosmia) y Cómo Evitar Dejar de Olerlo",
    "Por qué tú dejas de percibir tu perfume a los 30 minutos aunque los demás sí lo huelan, especialmente con Ambroxan e Iso E Super.",
    ["Dior Sauvage EDP", "Armaf Club de Nuit Untold"]
  ),
  inf(
    "donde-aplicar-perfume-puntos-pulso-hombre-mujer",
    C.FIJ,
    "donde aplicar el perfume correctamente",
    "Dónde Aplicar el Perfume Exactamente para Máxima Duración",
    "Mapa anatómico de puntos de pulso (nuca, detrás de orejas, clavículas, pliegue del codo) y zonas donde nunca deberías rociarlo.",
    ["Bleu de Chanel EDP", "Yves Saint Laurent Libre EDP"]
  ),
  inf(
    "por-que-no-frotar-munecas-al-echarse-perfume",
    C.FIJ,
    "por que no frotar munecas con perfume",
    "Por Qué Frotar las Muñecas Arruina la Salida y Fijación del Perfume",
    "Explicación química de cómo la fricción térmica rompe los ésteres cítricos y acelera la evaporación en piel.",
    ["Versace Pour Homme", "Chanel Chance Eau Tendre"]
  ),
  inf(
    "como-influye-ph-y-tipo-piel-duracion-perfume",
    C.FIJ,
    "como influye el ph de la piel en el perfume",
    "Cómo Influye el pH y el Tipo de Piel (Seca vs Grasa) en el Perfume",
    "Por qué las pieles grasas retienen hasta el doble de horas una fragancia y cómo equilibrar una piel seca antes de pulverizar.",
    ["Vaseline Petroleum Jelly Original", "CeraVe Crema Hidratante Sin Perfume"]
  ),
  inf(
    "truco-crema-hidratante-vaselina-fijar-perfume",
    C.FIJ,
    "vaselina antes del perfume funciona",
    "Truco de la Crema sin Aroma o Vaselina Antes del Perfume",
    "Cuánto tiempo extra de longevidad añade una capa oclusiva neutra paso a paso y por qué evita la irritación del alcohol.",
    ["Vaseline Petroleum Jelly Original", "Eucerin Aquaphor Pomada"]
  ),
  inf(
    "aplicar-perfume-en-ropa-vs-piel-ventajas-manchas",
    C.FIJ,
    "aplicar perfume en ropa o en piel",
    "Aplicar Perfume en la Ropa vs en la Piel: Duración y Telas",
    "Qué tejidos retienen la fragancia varios días (algodón, lana) y cuáles se manchan irreversiblemente (seda, lino claro).",
    ["Carolina Herrera Good Girl", "Lattafa Khamrah"]
  ),
  inf(
    "como-quitar-manchas-de-perfume-en-ropa-blanca",
    C.FIJ,
    "como quitar manchas de perfume en ropa",
    "Cómo Quitar Manchas de Aceite de Perfume en Camisas y Ropa",
    "Método doméstico seguro con detergente enzimático y bicarbonato para rescatar cuellos blancos manchados por perfumes oscuros.",
    ["Dior Sauvage Elixir", "Lattafa Oud for Glory"]
  ),
  inf(
    "echarse-perfume-en-el-cabello-danos-alternativas",
    C.FIJ,
    "echarse perfume en el pelo es malo",
    "¿Es Malo Echarse Perfume en el Cabello? Cómo Hacerlo Sin Dañarlo",
    "Efecto del alcohol etílico en la fibra capilar, técnica del cepillo a distancia y diferencia frente a las brumas capilares.",
    ["Sol de Janeiro Cheirosa 62", "Chanel Chance Eau Tendre"]
  ),
  inf(
    "diferencia-proyeccion-estela-sillage-longevidad",
    C.FIJ,
    "diferencia proyeccion estela longevidad perfume",
    "Diferencia Entre Proyección, Estela (Sillage) y Longevidad",
    "Aprende el vocabulario real de perfumería para leer reseñas con criterio y saber si un perfume proyecta lejos o queda a ras de piel.",
    ["Dolce & Gabbana The One EDP", "Lancôme La Vie Est Belle"]
  ),
  inf(
    "que-es-perfume-modo-bestia-cuando-evitarlo",
    C.FIJ,
    "que es perfume modo bestia beast mode",
    "Qué Es un Perfume 'Modo Bestia' y Cuándo Resulta Contraproducente",
    "Claves para dominar fragancias ultrapotentes sin incomodar en oficinas, restaurantes o transporte público.",
    ["Al Haramain Amber Oud Gold Edition", "Dior Sauvage Elixir"]
  ),
  inf(
    "a-que-distancia-pulverizar-perfume-sobre-piel",
    C.FIJ,
    "a que distancia aplicar el perfume",
    "A Qué Distancia Pulverizar el Perfume para No Desperdiciar Líquido",
    "Por qué rociar a 12–15 cm optimiza la cobertura en piel frente al error de disparar a 2 cm o caminar a través de una nube al aire.",
    ["Dior Sauvage EDP", "Yves Saint Laurent Libre EDP"]
  ),
  inf(
    "cuanto-tiempo-antes-salir-aplicar-perfume",
    C.FIJ,
    "cuanto tiempo antes de salir echarse perfume",
    "Cuánto Tiempo Antes de Salir Conviene Aplicarse el Perfume",
    "La regla de los 15 a 20 minutos para superar la fase alcohólica inicial y llegar a tu cita justo en el corazón aromático.",
    ["Carolina Herrera Good Girl", "Bleu de Chanel EDP"]
  ),
  inf(
    "como-reaplicar-perfume-mitad-del-dia-sin-saturar",
    C.FIJ,
    "como reaplicar perfume durante el dia",
    "Cómo Reaplicar Perfume a Mitad del Día Sin Saturar ni Mezclar",
    "Rutina limpia con decant de 5 ml para refrescar cítricos tras 5 horas sin acumular residuos oxidados sobre la piel.",
    ["Travalo Classic HD 5 ml", "Nautica Voyage"]
  ),
  inf(
    "que-es-layering-perfumes-combinar-fragancias",
    C.FIJ,
    "que es layering de perfumes como combinar",
    "Qué Es el Layering de Perfumes: Reglas para Combinar 2 Fragancias",
    "Cómo superponer bases de vainilla, almizcle o piña bajo otros perfumes para crear un aroma único y aumentar la duración.",
    ["Lattafa Qaed Al Fursan", "Sol de Janeiro Cheirosa 62"]
  ),
  inf(
    "por-que-mismo-perfume-huele-distinto-cada-persona",
    C.FIJ,
    "por que un perfume huele diferente en cada persona",
    "Por Qué un Mismo Perfume Huele Distinto en Dos Personas",
    "Microbioma cutáneo, alimentación, temperatura corporal y lípidos naturales explicados sin mitos comerciales.",
    ["Calvin Klein CK One", "Chanel Coco Mademoiselle"]
  ),
  inf(
    "como-afecta-calor-humedad-sudor-rendimiento-perfume",
    C.FIJ,
    "como afecta el calor y humedad al perfume",
    "Cómo Afectan el Calor, el Sudor y la Humedad al Rendimiento",
    "Por qué las temperaturas superiores a 30 °C disparan la proyección pero acortan las horas en piel, y qué notas resisten mejor.",
    ["Dolce & Gabbana Light Blue Eau Intense", "Giorgio Armani Acqua di Giò Profondo"]
  ),
  inf(
    "por-que-perfumes-citricos-duran-menos-horas",
    C.FIJ,
    "por que perfumes citricos duran menos",
    "Por Qué los Perfumes Cítricos Duran Menos que los Amaderados",
    "Peso molecular y presión de vapor de limoneno y bergamota frente a resinas, vainillina y maderas de fondo.",
    ["Versace Pour Homme", "Afnan Turathi Blue"]
  ),
  inf(
    "como-probar-perfumes-tienda-sin-saturar-olfato",
    C.FIJ,
    "como probar perfumes en tienda correctamente",
    "Cómo Probar Perfumes en Tienda sin Saturar el Olfato en 3 Minutos",
    "Por qué los granos de café no limpian el olfato, cómo usar tiras secantes y por qué siempre debes esperar el secado en piel.",
    ["Tiras Olfativas Papel Secante Pack 200", "Kit Viales Vidrio 5 ml"]
  ),
  inf(
    "que-es-comprar-perfume-a-ciegas-blind-buy-riesgos",
    C.FIJ,
    "comprar perfume a ciegas consejos",
    "Comprar Perfumes a Ciegas (Blind Buy): Método para No Perder Dinero",
    "Cómo leer pirámides olfativas, usar decants de 2–5 ml y evitar compras impulsivas por modas virales.",
    ["Kit Viales Vidrio 5 ml con Jeringa", "Lattafa Khamrah"]
  ),
  inf(
    "protocolo-perfume-entrevista-trabajo-oficina",
    C.FIJ,
    "cuanto perfume usar en oficina entrevista",
    "Protocolo de Perfume en Entrevistas y Oficinas Cerradas",
    "Cuántas atomizaciones aplicar, qué familias olfativas transmiten pulcritud profesional y qué notas evitar en reuniones.",
    ["Prada L'Homme", "Yves Saint Laurent Libre EDP"]
  ),
  inf(
    "que-perfumes-evitar-avion-hospital-restaurante",
    C.FIJ,
    "etiqueta perfume avion restaurante",
    "Etiqueta Olfativa: Qué Perfumes Evitar en Aviones y Restaurantes",
    "Por qué la presurización de cabina y la gastronomía amplifican ciertas notas dulces o ahumadas, y cómo elegir con criterio.",
    ["Chanel Chance Eau Tendre", "Versace Pour Homme"]
  ),
  inf(
    "como-elegir-perfume-segun-estacion-del-ano",
    C.FIJ,
    "como elegir perfume segun estacion del ano",
    "Cómo Elegir Perfume Según la Estación (Verano vs Invierno)",
    "Guía práctica de rotación estacional por notas, concentraciones y temperatura ambiente para acertar los 12 meses.",
    ["Giorgio Armani Acqua di Giò Profondo", "Giorgio Armani Stronger With You Intensely"]
  ),
  inf(
    "perfumes-y-sol-fotosensibilidad-manchas-cuello",
    C.FIJ,
    "perfume y sol manchas piel fotosensibilidad",
    "Perfume y Exposición al Sol: Qué Es la Fotosensibilidad Cutánea",
    "Por qué la bergamota y el alcohol bajo radiación UV pueden manchar el cuello en la playa y dónde aplicar fragancia en verano.",
    ["Dolce & Gabbana Light Blue Mujer", "Nautica Voyage"]
  ),

  // --- Cluster CON (24 informational guides) ---
  inf(
    "diferencia-edc-edt-edp-parfum-elixir-porcentajes",
    C.CON,
    "diferencia edt edp parfum elixir",
    "Diferencia Entre EDC, EDT, EDP, Parfum y Elixir (% de Aceite)",
    "Tabla comparativa completa de concentraciones aromáticas, horas de fijación en piel y evolución del aroma en cada categoría.",
    ["Dior Sauvage EDP", "Dior Sauvage Elixir"]
  ),
  inf(
    "por-que-algunos-edt-proyectan-mas-que-edp",
    C.CON,
    "por que un edt proyecta mas que un edp",
    "Por Qué Algunos Eau de Toilette Proyectan Más que un Eau de Parfum",
    "El papel del mayor porcentaje de alcohol en la difusión inicial frente a la mayor densidad oleosa y duración cercana de los Parfums.",
    ["Versace Eros EDP", "Dior Sauvage EDP"]
  ),
  inf(
    "que-es-piramide-olfativa-notas-salida-corazon-fondo",
    C.CON,
    "que es la piramide olfativa perfume",
    "Qué Es la Pirámide Olfativa: Salida, Corazón y Fondo con Tiempos",
    "Aprende cuánto dura cada fase tras pulverizar y por qué nunca debes juzgar un perfume en los primeros cinco minutos.",
    ["Bleu de Chanel EDP", "Chanel Coco Mademoiselle"]
  ),
  inf(
    "las-7-familias-olfativas-principales-perfumeria",
    C.CON,
    "familias olfativas perfumes cuales son",
    "Las 7 Familias Olfativas de la Perfumería Explicadas con Ejemplos",
    "Cítrica, floral, fougère, chipre, amaderada, oriental/ámbar y cuero: identifica cuál encaja mejor con tu personalidad y clima.",
    ["Terre d'Hermès", "Dior J'adore"]
  ),
  inf(
    "que-es-ambroxan-e-iso-e-super-perfumeria",
    C.CON,
    "que es ambroxan en perfumes",
    "Qué Son el Ambroxan y el Iso E Super y Por Qué Disparan la Duración",
    "Las moléculas sintéticas clave de la perfumería moderna que aportan estela amaderada limpia y fijación prolongada.",
    ["Dior Sauvage EDP", "Versace Dylan Blue"]
  ),
  inf(
    "que-es-el-oud-madera-agar-perfumes-arabes",
    C.CON,
    "que es el oud en perfumes",
    "Qué Es el Oud (Madera de Agar) en la Perfumería Árabe y de Lujo",
    "Origen natural vs acordes de oud occidental, por qué aporta tanta longevidad y cómo empezar con versiones suaves.",
    ["Lattafa Bade'e Al Oud Oud for Glory", "Swiss Arabian Shaghaf Oud"]
  ),
  inf(
    "que-es-almizcle-musk-blanco-perfumeria",
    C.CON,
    "que es el almizcle blanco en perfumes",
    "Qué Es el Almizcle (Musk) Blanco y Por Qué Da Sensación Limpia",
    "Cómo los almizcles modernos actúan como fijadores suaves que abrazan la piel y prolongan notas frescas y florales.",
    ["Prada L'Homme", "Calvin Klein CK One"]
  ),
  inf(
    "que-son-perfumes-gourmand-notas-comestibles",
    C.CON,
    "que son los perfumes gourmand",
    "Qué Son los Perfumes Gourmand y Por Qué Son Tan Duraderos",
    "Vainillina, etil maltol, cacao, café y caramelo: la química detrás de las fragancias dulces que arrasan en otoño e invierno.",
    ["Lattafa Khamrah", "Burberry Goddess EDP"]
  ),
  inf(
    "que-significa-fragancia-azul-perfumeria-masculina",
    C.CON,
    "que es un perfume azul hombre",
    "Qué Significa 'Perfume Azul' en Perfumería y Por Qué Es Tan Versátil",
    "Estructura olfativa cítrico-amaderada con ambroxan que sirve para oficina, citas y cualquier estación sin fallar.",
    ["Bleu de Chanel EDP", "Versace Dylan Blue"]
  ),
  inf(
    "diferencia-perfumes-disenador-nicho-arabes",
    C.CON,
    "diferencia perfume disenador nicho arabe",
    "Perfumes de Diseñador vs Nicho vs Árabes: Diferencias Reales",
    "Comparamos presupuesto de ingredientes, distribución, costo por spray y cuándo merece la pena cada segmento.",
    ["Tom Ford Ombré Leather", "Lattafa Khamrah"]
  ),
  inf(
    "que-son-reformulaciones-perfumes-normativa-ifra",
    C.CON,
    "que es reformulacion de perfumes ifra",
    "Qué Son las Reformulaciones de Perfumes y Qué Regula la IFRA",
    "Por qué algunos clásicos huelen distinto a hace diez años debido a restricciones de musgo de roble, lilial y alérgenos.",
    ["Dior Fahrenheit", "Davidoff Cool Water"]
  ),
  inf(
    "que-son-fijadores-naturales-sinteticos-perfumeria",
    C.CON,
    "que son los fijadores de perfume",
    "Qué Son los Fijadores en Perfumería: Resinas, Ámbar y Moléculas",
    "Benjuí, ládano, haba tonka, ámbar gris y almizcles: cómo ralentizan la evaporación de las notas más ligeras.",
    ["Dior Homme Intense", "Viktor & Rolf Spicebomb Extreme"]
  ),
  inf(
    "aceites-esenciales-naturales-vs-moleculas-sinteticas",
    C.CON,
    "perfumes naturales vs sinteticos duracion",
    "Ingredientes Naturales vs Sintéticos en Perfumería: Mitos y Realidad",
    "Por qué la perfumería de lujo combina ambos para lograr estabilidad, seguridad dermatológica y fijación constante.",
    ["Chanel Coco Mademoiselle", "Prada Paradoxe"]
  ),
  inf(
    "que-es-un-flanker-en-perfumeria-intense-elixir",
    C.CON,
    "que es un flanker en perfumeria",
    "Qué Es un Flanker (Intense, Profondo, Elixir) y Cómo Leer Etiquetas",
    "Guía clara para no confundir versiones de una misma línea al comprar en Amazon y elegir la que de verdad buscas.",
    ["Dior Sauvage Elixir", "Giorgio Armani Acqua di Giò Profondo"]
  ),
  inf(
    "como-leer-lista-ingredientes-inci-caja-perfume",
    C.CON,
    "como leer ingredientes inci perfume alergenos",
    "Cómo Leer la Lista INCI de un Perfume y Detectar Alérgenos",
    "Qué significan Alcohol Denat, Parfum, Limonene, Linalool o Coumarin en la caja y cómo interpretar su orden.",
    ["Yves Saint Laurent Libre EDP", "Bleu de Chanel EDP"]
  ),
  inf(
    "por-que-arde-el-perfume-despues-de-afeitarse",
    C.CON,
    "alcohol en perfumes aftershave irritacion",
    "Por Qué Arde el Perfume Tras Afeitarse y Qué Grado de Alcohol Lleva",
    "Diferencia real entre loción aftershave calmante y un EDT/EDP con 75–85% de alcohol etílico perfumista.",
    ["CeraVe Crema Hidratante Sin Perfume", "Dior Sauvage EDP"]
  ),
  inf(
    "que-es-acorde-chipre-y-acorde-fougere-perfumeria",
    C.CON,
    "que es acorde fougere y chipre perfume",
    "Qué Son los Acordes Fougère y Chipre en Perfumería Clásica y Actual",
    "Lavanda, cumarina y musgo frente a bergamota, ládano y pachulí explicados con perfumes famosos actuales.",
    ["Chanel Coco Mademoiselle", "Dior Sauvage EDP"]
  ),
  inf(
    "que-son-notas-ozonicas-marinas-aldehidicas",
    C.CON,
    "notas ozonicas marinas aldehidos perfume",
    "Notas Ozónicas, Marinas y Aldehídicas: El Secreto del Olor Fresco",
    "Calone, brisa salada y aldehídos espumosos que dan la sensación de aire marino y lino limpio en perfumería.",
    ["Dolce & Gabbana Light Blue Eau Intense", "Nautica Voyage"]
  ),
  inf(
    "diferencia-vainilla-bourbon-haba-tonka-benjui",
    C.CON,
    "diferencia vainilla y haba tonka perfume",
    "Vainilla Bourbon vs Haba Tonka vs Benjuí en el Secado de un Perfume",
    "Aprende a distinguir el dulzor cremoso de la vainilla del matiz almendrado-especiado de la tonka y el toque balsámico del benjuí.",
    ["Burberry Goddess EDP", "Carolina Herrera Good Girl"]
  ),
  inf(
    "alergia-o-dolor-de-cabeza-por-perfumes-causas",
    C.CON,
    "dolor de cabeza por perfumes fuertes causas",
    "Dolor de Cabeza o Sensibilidad por Perfumes Fuertes: Cómo Evitarlo",
    "Qué notas saturadas suelen disparar migrañas olfativas y cómo aplicar fragancias suaves lejos de las vías respiratorias.",
    ["Elizabeth Arden Green Tea", "Prada L'Homme"]
  ),
  inf(
    "que-son-perfumes-moleculares-piel-segunda-piel",
    C.CON,
    "que son perfumes moleculares segunda piel",
    "Qué Son los Perfumes Moleculares ('Skin Scents') y Cómo Rinden",
    "Fragancias íntimas construidas alrededor de una sola molécula amaderada o almizclada ideales para layering y oficina.",
    ["Prada L'Homme", "Calvin Klein CK One"]
  ),
  inf(
    "notas-tabaco-miel-ambar-perfumeria-invernal",
    C.CON,
    "notas tabaco miel ambar en perfumes",
    "Notas de Tabaco, Miel y Ámbar: Por Qué Dominan el Invierno",
    "La diferencia entre hoja de tabaco dulce aromática y humo de ceniza, y cómo interactúa con la miel en clima frío.",
    ["Jean Paul Gaultier Le Male Elixir", "Dolce & Gabbana The One EDP"]
  ),
  inf(
    "como-influye-color-del-liquido-en-perfumes",
    C.CON,
    "por que cambia de color un perfume vainilla",
    "Por Qué Oscurece el Líquido de un Perfume con Vainilla con el Tiempo",
    "Explicación de la oxidación natural de la vainillina hacia tonos ámbar oscuro y por qué suele volver el aroma aún más redondo.",
    ["Lattafa Khamrah", "Dior Hypnotic Poison"]
  ),
  inf(
    "guia-notas-florales-rosa-jazmin-peonia-nardo",
    C.CON,
    "diferencia rosa jazmin peonia nardo perfumes",
    "Rosa, Jazmín, Peonía y Nardo: Guía Rápida de Flores en Perfumería",
    "Cómo reconocer el perfil luminoso, cremoso o empolvado de cada flor blanca y roja antes de elegir tu próximo perfume.",
    ["Dior J'adore EDP", "Giorgio Armani My Way"]
  ),

  // --- Cluster DEC (24 informational guides) ---
  inf(
    "caducan-los-perfumes-cuantos-anos-dura-abierto",
    C.DEC,
    "caducan los perfumes cuantos anos duran",
    "¿Caducan los Perfumes? Cuántos Años Dura un Frasco Abierto y Cerrado",
    "Vida útil real según familia olfativa (3 a 10+ años) y por qué la fecha orientativa de la caja no significa caducidad inmediata.",
    ["Organizador Acrílico Giratorio 360°", "Estuche Rígido EVA Viaje Perfumes"]
  ),
  inf(
    "que-significa-simbolo-pao-24m-36m-perfume",
    C.DEC,
    "que significa 36m pao en perfumes",
    "Qué Significa el Símbolo PAO (24M / 36M) en la Caja de tu Perfume",
    "Normativa cosmética europea del Period After Opening y cómo interpretarla correctamente para no tirar perfumes en perfecto estado.",
    ["Cajas Oscuras UV Perfumes", "Bleu de Chanel EDP"]
  ),
  inf(
    "senales-perfume-rancio-oxidado-estropeado",
    C.DEC,
    "como saber si un perfume esta vencido o picado",
    "5 Señales Inequívocas de que un Perfume Está Oxidado o Picado",
    "Olor avinagrado en salida, turbidez, evaporación anómala y sedimentos: aprende a distinguir un perfume dañado de uno madurado.",
    ["Tiras Olfativas Papel Secante Pack 200", "Organizador Cerrado Antipolvo"]
  ),
  inf(
    "por-que-guardar-perfumes-en-el-bano-los-arruina",
    C.DEC,
    "por que no guardar perfumes en el bano",
    "Por Qué Guardar tus Perfumes en el Cuarto de Baño Arruina la Fórmula",
    "Los ciclos diarios de vapor a 35 °C y luz fluorescente degradan los aceites esenciales hasta 3 veces más rápido.",
    ["Organizador Cerrado Antipolvo Perfumes", "Bandeja Tocador Mármol y Latón"]
  ),
  inf(
    "temperatura-humedad-oscuridad-ideal-conservar-perfumes",
    C.DEC,
    "como conservar perfumes para que duren anos",
    "Cómo Conservar Perfumes Durante Más de 5 Años sin Perder Fijación",
    "Rangos exactos de temperatura (15–20 °C), humedad relativa y posición vertical del frasco para preservar notas delicadas.",
    ["Caja Organizadora Madera con Tapa", "Organizador Acrílico Giratorio 360°"]
  ),
  inf(
    "conviene-guardar-perfumes-en-la-nevera-mito",
    C.DEC,
    "se pueden guardar los perfumes en la nevera",
    "¿Conviene Guardar los Perfumes en la Nevera? Cuándo Sí y Cuándo No",
    "Riesgos de condensación y precipitación de resinas en frigoríficos domésticos frente a ambientes frescos estables.",
    ["Caja Organizadora Madera con Tapa", "Dolce & Gabbana Light Blue"]
  ),
  inf(
    "guardar-perfume-en-caja-original-vs-vitrina-luz",
    C.DEC,
    "guardar perfume en su caja o fuera",
    "Guardar Perfumes en su Caja Original vs Vitrina: Impacto de la Luz UV",
    "Cuánto degrada la radiación solar directa y cómo exhibir tu colección en casa sin sacrificar la estabilidad química.",
    ["Vitrina Cerrada Antipolvo Perfumes", "Organizador Acrílico Escalonado"]
  ),
  inf(
    "como-saber-si-un-perfume-es-original-o-falso",
    C.DEC,
    "como saber si un perfume es original o falso",
    "Cómo Saber Si un Perfume Es Original o Falso: Checklist de 9 Puntos",
    "Celofán termosellado, código de lote grabado, tubo capilar invisible, simetría del cristal y peso del tapón paso a paso.",
    ["Dior Sauvage EDP", "Lattafa Khamrah"]
  ),
  inf(
    "que-es-codigo-de-lote-batch-code-perfume",
    C.DEC,
    "que es batch code perfume como leerlo",
    "Qué Es el Código de Lote (Batch Code) de un Perfume y Dónde Está",
    "Cómo verificar la fecha exacta de fabricación de Dior, Chanel, Versace, Lattafa o Carolina Herrera y qué confirma realmente.",
    ["Dior Sauvage EDP", "Chanel Coco Mademoiselle"]
  ),
  inf(
    "por-que-tubo-interior-spray-casi-invisible-original",
    C.DEC,
    "tubo atomizador perfume original vs copia",
    "El Detalle del Tubo Interior y el Atomizador en Perfumes Originales",
    "Índice de refracción del polietileno de alta pureza, longitud justa al ángulo inferior y por qué las copias suelen delatarse ahí.",
    ["Bleu de Chanel EDP", "Versace Eros EDP"]
  ),
  inf(
    "riesgos-dermatologicos-perfumes-falsificados-copias",
    C.DEC,
    "riesgos usar perfumes falsificados piel",
    "Riesgos Dermatológicos de Usar Perfumes Falsificados Sin Control",
    "Metanol, ftalatos no regulados y dermatitis de contacto: por qué siempre es más seguro un perfume económico original o árabe.",
    ["Nautica Voyage", "Lattafa Fakhar Black"]
  ),
  inf(
    "como-rellenar-atomizador-viaje-carga-inferior",
    C.DEC,
    "como rellenar atomizador perfume carga inferior",
    "Cómo Rellenar un Atomizador de Viaje de Carga Inferior sin Derramar",
    "Tutorial paso a paso para acoplar válvulas de 4 mm en Travalo y evitar romper el vástago de tu frasco original.",
    ["Travalo Classic HD 5 ml", "Lisapack Atomizador Carga Inferior"]
  ),
  inf(
    "como-hacer-decants-en-casa-jeringa-sin-oxidar",
    C.DEC,
    "como hacer decants de perfume en casa",
    "Cómo Hacer Decants de Perfume en Casa con Jeringa sin Oxidarlos",
    "Por qué la extracción por succión con jeringa preserva las notas de salida mucho mejor que pulverizar dentro de un embudo.",
    ["Jeringas 5 ml con Adaptador Perfume", "Kit Viales Vidrio 5 ml con Jeringa"]
  ),
  inf(
    "por-que-se-evaporan-decants-como-sellar-teflon",
    C.DEC,
    "por que se evapora mi decant sellar teflon",
    "Por Qué se Evaporan los Decants y Cómo Sellarlos con Cinta PTFE",
    "El truco profesional de dos vueltas de teflón en la rosca del vial de vidrio para mantener intactos tus 5 o 10 ml durante meses.",
    ["Cinta PTFE Sellado Viales", "Frascos Decant Vidrio 10 ml Pack"]
  ),
  inf(
    "cuantos-ml-perfume-permiten-avion-equipaje-mano",
    C.DEC,
    "se puede llevar perfume en equipaje de mano avion",
    "Llevar Perfumes en Avión (Equipaje de Mano): Norma TSA y AENA",
    "Límite de 100 ml por envase, bolsa transparente de 1 litro y cómo evitar fugas por el cambio de presión en cabina.",
    ["Travalo Classic HD 5 ml", "Estuche Rígido EVA Viaje Perfumes"]
  ),
  inf(
    "por-que-gotea-o-escupe-chorro-atomizador-perfume",
    C.DEC,
    "atomizador perfume escupe chorro como arreglar",
    "Por Qué el Atomizador de tu Perfume Escupe Chorro y Cómo Limpiarlo",
    "Resinas secas en el micro-orificio de la boquilla: solución en 3 minutos con agua tibia o alcohol isopropílico sin dañar el frasco.",
    ["Kit Viales Vidrio 10 ml", "Jeringas 5 ml con Adaptador Perfume"]
  ),
  inf(
    "como-sacar-perfume-frasco-spray-roto",
    C.DEC,
    "como sacar perfume de frasco con spray roto",
    "Cómo Rescatar tu Perfume Si Se Rompió el Atomizador del Frasco",
    "Tres soluciones seguras para recuperar hasta el último mililitro en un frasco de vidrio nuevo sin astillar el cuello metálico.",
    ["Frascos Decant Vidrio 10 ml Pack", "Jeringas 5 ml con Adaptador Perfume"]
  ),
  inf(
    "como-transportar-perfumes-mudanza-viajes-largos",
    C.DEC,
    "como transportar perfumes en mudanza o maleta",
    "Cómo Embalar y Transportar Perfumes en Mudanzas o Maletas",
    "Posición vertical, sellado del cuello, amortiguación térmica y protección contra golpes para colecciones grandes.",
    ["Estuche Rígido EVA Viaje Perfumes", "Neceser Acolchado Frascos"]
  ),
  inf(
    "como-limpiar-cuello-atomizador-residuos-resinosos",
    C.DEC,
    "limpiar boquilla atomizador perfume obstruido",
    "Cómo Limpiar el Cuello y la Boquilla del Atomizador sin Contaminar",
    "Mantenimiento sencillo cada trimestre para perfumes con alto contenido de vainilla y aceites que forman costras pegajosas.",
    ["Lattafa Khamrah", "Dior Sauvage Elixir"]
  ),
  inf(
    "como-influye-altitud-presion-cabina-frascos-perfume",
    C.DEC,
    "presion avion fugas frasco perfume",
    "Por Qué Fuga un Perfume en Avión: Física de Presión en Cabina",
    "La bolsa de aire interna al expandirse a 2.400 metros de altitud de cabina y cómo prevenir derrames en tu equipaje.",
    ["Travalo Classic HD 5 ml", "Cinta PTFE Sellado Viales"]
  ),
  inf(
    "que-hacer-con-perfume-original-no-te-gusta",
    C.DEC,
    "que hacer con perfume que no me gusta",
    "Qué Hacer con un Perfume Original que Ya No Te Gusta (Sin Tirarlo)",
    "Layering inteligente, intercambios en comunidad, decants para amigos y usos seguros en textiles sin malgastar tu dinero.",
    ["Kit Viales Vidrio 5 ml con Jeringa", "Lattafa Qaed Al Fursan"]
  ),
  inf(
    "como-organizar-coleccion-perfumes-tocador-espacio",
    C.DEC,
    "como organizar coleccion perfumes casa",
    "Cómo Organizar tu Colección de Perfumes por Estación y Frecuencia",
    "Criterios prácticos de orden visual, rotación de frascos antiguos y protección contra polvo y calor doméstico.",
    ["Organizador Acrílico Giratorio 360°", "Expositor Escalonado 3 Niveles Acrílico"]
  ),
  inf(
    "como-verificar-perfumes-arabes-originales-holograma",
    C.DEC,
    "como saber si un perfume arabe lattafa es original",
    "Cómo Identificar Perfumes Árabes Originales (Hologramas Lattafa y Armaf)",
    "Sellos 3D holográficos, tipografía en relieve, código de fabricación de Emiratos y errores típicos de imitaciones baratas.",
    ["Lattafa Khamrah", "Armaf Club de Nuit Intense Man"]
  ),
  inf(
    "como-regalar-un-perfume-acertar-sin-conocer-gustos",
    C.DEC,
    "como elegir perfume para regalar y acertar",
    "Cómo Regalar un Perfume y Acertar Sin Conocer su Colección Exacta",
    "Matriz práctica por estilo de vestir, edad y versatilidad segura junto con la ventaja de los estuches con miniatura de prueba.",
    ["Bleu de Chanel EDP", "Chanel Chance Eau Tendre"]
  ),

  // --- Cluster ARA (16 informational guides) ---
  inf(
    "que-es-maceracion-perfumes-arabes-mito-realidad",
    C.ARA,
    "que es macerar un perfume arabe cuanto tiempo",
    "Maceración de Perfumes Árabes Recién Abiertos: Mito vs Química Real",
    "Por qué muchos frascos de Lattafa o Armaf mejoran en suavidad y fijación 3 a 6 semanas después de los primeros 10 sprays.",
    ["Lattafa Khamrah", "Lattafa Asad"]
  ),
  inf(
    "por-que-los-perfumes-arabes-duran-mas-y-son-baratos",
    C.ARA,
    "por que perfumes arabes son baratos y duran mucho",
    "Por Qué los Perfumes Árabes Duran Tanto y Cuestan Mucho Menos",
    "Menos gasto en publicidad de celebridades, alta proporción de fijadores ambarados y producción a gran escala en Dubái.",
    ["Lattafa Khamrah", "Armaf Club de Nuit Intense Man"]
  ),
  inf(
    "como-entender-concentraciones-perfumes-arabes-edp-oil",
    C.ARA,
    "concentracion perfumes arabes edp vs aceite",
    "Cómo Leer las Concentraciones en Perfumes Árabes (EDP, Extrait y Attar)",
    "Diferencias reales entre el spray con alcohol de 100 ml y los aceites concentrados árabes sin alcohol en proyección y horas.",
    ["Swiss Arabian Jamila Perfume Oil", "Afnan Supremacy Not Only Intense"]
  ),
  inf(
    "cuantos-sprays-usar-con-perfumes-arabes-intensos",
    C.ARA,
    "cuantos sprays ponerse de perfume arabe",
    "Cuántos Sprays Usar con Perfumes Árabes Dulces o con Oud",
    "Guía de dosificación para evitar saturar en interiores con bombas de vainilla, especias y madera de agar.",
    ["Lattafa Oud for Glory", "Al Haramain Amber Oud Gold Edition"]
  ),
  inf(
    "perfumes-arabes-en-verano-como-elegir-frescos",
    C.ARA,
    "perfumes arabes frescos para calor como elegir",
    "Cómo Elegir Perfumes Árabes Frescos para Verano Sin que Agobien",
    "Más allá del oud y la vainilla: notas cítricas, pomelo, lima y acordes acuáticos de casas de Emiratos para altas temperaturas.",
    ["Afnan Turathi Blue", "Rasasi Hawas for Him"]
  ),
  inf(
    "historia-perfumeria-emiratos-lattafa-armaf-rasasi",
    C.ARA,
    "casas perfumes arabes dubai cuales son",
    "Guía de Casas Árabes: Lattafa, Armaf, Afnan, Rasasi y Al Haramain",
    "Qué estilo caracteriza a cada perfumería de Emiratos Árabes Unidos y en qué familia olfativa sobresale cada fabricante.",
    ["Lattafa Yara", "Al Haramain Detour Noir"]
  ),
  inf(
    "por-que-algunos-perfumes-arabes-tienen-salida-alcoholica",
    C.ARA,
    "salida alcoholica perfumes arabes solucion",
    "Por Qué Algunos Perfumes Árabes Tienen Salida Fuerte los Primeros Días",
    "Cómo reposar el frasco en oscuridad tras los primeros sprays y esperar 15 minutos en piel para apreciar su secado real.",
    ["Armaf Club de Nuit Intense Man", "Lattafa Asad"]
  ),
  inf(
    "como-combinar-aceite-arabe-con-perfume-spray-layering",
    C.ARA,
    "combinar aceite arabe con perfume spray",
    "Cómo Combinar Aceite Árabe Roll-On con tu Perfume en Spray",
    "Técnica de fijación tradicional de Oriente Medio para multiplicar las horas de cualquier fragancia occidental.",
    ["Al-Rehab Choco Musk Roll-On", "Lattafa Khamrah"]
  ),
  inf(
    "diferencia-bakhoor-oud-perfume-arabe-tradicional",
    C.ARA,
    "que es bakhoor y oud en perfumeria arabe",
    "Qué Es el Bakhoor y Cómo Influye en el Estilo de los Perfumes Árabes",
    "La tradición aromática de maderas resinosas y cómo se traduce en acordes modernos fáciles de vestir a diario.",
    ["Swiss Arabian Shaghaf Oud", "Lattafa Bade'e Al Oud Amethyst"]
  ),
  inf(
    "guia-perfumes-arabes-para-principiantes-sin-oud",
    C.ARA,
    "perfumes arabes suaves para principiantes",
    "Guía de Perfumes Árabes para Principiantes (Fáciles y Sin Oud Fuerte)",
    "Cómo empezar en la perfumería árabe con perfiles frescos, florales cremosos o avainillados de aceptación inmediata.",
    ["Lattafa Yara", "Lattafa Fakhar Black"]
  ),
  inf(
    "por-que-lattafa-lanza-submarcas-maison-alhambra-pride",
    C.ARA,
    "diferencia lattafa pride y maison alhambra",
    "Lattafa, Lattafa Pride y Maison Alhambra: Qué Cambia Realmente",
    "Explicación de las líneas del grupo Lattafa en calidad de frasco, atomizador, presentación y durabilidad.",
    ["Lattafa Khamrah", "Maison Alhambra Kismet Magic"]
  ),
  inf(
    "como-conservar-perfumes-arabes-climas-calurosos",
    C.ARA,
    "conservar perfumes arabes clima caluroso",
    "Cómo Conservar Perfumes Árabes en Climas Calurosos y Húmedos",
    "Cuidados específicos para botellas lacadas y fórmulas ricas en resinas y vainilla en verano tropical.",
    ["Lattafa Eclaire", "Organizador Cerrado Antipolvo Perfumes"]
  ),

  // --- Cluster HOM (10 informational guides) ---
  inf(
    "guia-perfume-firma-signature-scent-hombre",
    C.HOM,
    "como elegir perfume firma hombre",
    "Cómo Elegir tu Perfume Firma Masculino para Todo el Año",
    "Criterios de versatilidad, proyección moderada y formato ahorro para tener una fragancia reconocible en cualquier ocasión.",
    ["Bleu de Chanel EDP", "Dior Sauvage EDP"]
  ),
  inf(
    "errores-hombres-al-aplicar-perfume-diario",
    C.HOM,
    "errores hombres al usar perfume",
    "6 Errores Frecuentes de los Hombres al Usar Perfume (y Cómo Corregirlos)",
    "Desde rociar sobre la barba irritada hasta abusar de perfumes nocturnos en la oficina con 30 °C.",
    ["Versace Dylan Blue", "Prada L'Homme"]
  ),
  inf(
    "como-combinar-desodorante-sin-olor-con-perfume-hombre",
    C.HOM,
    "desodorante sin olor para no mezclar perfume",
    "Por Qué Usar Desodorante Sin Aroma Mejora el Olor de tu Perfume",
    "Evita choques olfativos entre antitranspirantes perfumados fuertes y tu fragancia de diseñador.",
    ["Dior Sauvage EDP", "Montblanc Explorer"]
  ),
  inf(
    "perfume-en-barba-como-aplicar-sin-resecar",
    C.HOM,
    "se puede echar perfume en la barba",
    "¿Se Puede Aplicar Perfume en la Barba? Cuidados y Alternativas",
    "Por qué el alcohol reseca el vello facial y dónde pulverizar exactamente en cuello y clavículas si llevas barba.",
    ["Dior Homme Intense", "Bleu de Chanel EDP"]
  ),
  inf(
    "evolucion-perfumeria-masculina-frescos-a-gourmand",
    C.HOM,
    "tendencias perfumeria masculina actual",
    "De los Frescos Acuáticos a los Dulces Elixir: Guía de Estilos Masculinos",
    "Cómo entender los 4 grandes perfiles masculinos actuales (azul, amaderado, especiado-dulce y aromático limpio).",
    ["Jean Paul Gaultier Le Male Elixir", "Giorgio Armani Acqua di Giò Profondo"]
  ),
  inf(
    "como-elegir-perfume-hombre-segun-edad-estilo",
    C.HOM,
    "como elegir perfume hombre segun estilo",
    "Cómo Elegir Perfume para Hombre Según tu Estilo y Rutina Diaria",
    "Más allá de la edad: cómo alinear tu fragancia con vestimenta casual, traje de oficina o vida nocturna.",
    ["Prada L'Homme", "Versace Eros EDP"]
  ),
  inf(
    "diferencia-eau-de-toilette-vs-parfum-en-lineas-masculinas",
    C.HOM,
    "elegir edt o edp en perfumes de hombre",
    "EDT vs EDP vs Parfum en Perfumes de Hombre: Cuál Elegir en cada Línea",
    "Por qué las versiones EDP suelen ser más dulces y densas mientras las EDT brillan más en calor y salidas frescas.",
    ["Dior Sauvage EDP", "Bleu de Chanel EDP"]
  ),
  inf(
    "guia-atomizadores-perfumes-disenador-hombre",
    C.HOM,
    "mejores atomizadores perfumes disenador",
    "Atomizadores en Perfumes de Diseñador: Cómo Influyen en el Gasto",
    "Comparativa práctica de la bruma de Dior, Chanel, Versace y YSL y cómo ajustar tu número de sprays a cada válvula.",
    ["Dior Sauvage EDP", "Versace Dylan Blue"]
  ),
  inf(
    "perfume-para-primera-cita-hombre-consejos-dosis",
    C.HOM,
    "como usar perfume en una cita hombre",
    "Guía de Dosificación y Notas de Perfume para una Primera Cita",
    "Por qué una estela cálida a distancia corta funciona mucho mejor que invadir toda la mesa con 10 pulverizaciones.",
    ["Dolce & Gabbana The One EDP", "Giorgio Armani Stronger With You Intensely"]
  ),
  inf(
    "armario-perfumes-hombre-3-frascos-imprescindibles",
    C.HOM,
    "coleccion perfecta 3 perfumes hombre",
    "La Colección Inteligente de 3 Perfumes para Hombre (Todo el Año)",
    "Cómo cubrir oficina, calor extremo y noches frías con solo 3 frascos bien calculados sin malgastar dinero.",
    ["Bleu de Chanel EDP", "Versace Pour Homme"]
  ),

  // --- Cluster MUJ (10 informational guides) ---
  inf(
    "guia-perfume-firma-femenino-todo-el-ano",
    C.MUJ,
    "como elegir perfume firma mujer",
    "Cómo Encontrar tu Perfume Firma Femenino Ideal para Todo el Año",
    "Claves de equilibrio floral-almizclado, fijación de 8 horas y versatilidad día-noche para elegir tu sello personal.",
    ["Yves Saint Laurent Libre EDP", "Chanel Coco Mademoiselle"]
  ),
  inf(
    "como-hacer-que-perfume-mujer-dure-todo-el-dia",
    C.MUJ,
    "trucos perfume mujer dure todo el dia",
    "Cómo Lograr que tu Perfume Femenino Dure Toda la Jornada Sin Reaplicar",
    "Secuencia de ducha tibia, crema neutra en puntos clave y micro-spray en prendas para potenciar florales y cítricos.",
    ["CeraVe Crema Hidratante Sin Perfume", "Prada Paradoxe EDP"]
  ),
  inf(
    "armario-perfumes-mujer-3-frascos-todo-el-ano",
    C.MUJ,
    "coleccion perfecta 3 perfumes mujer",
    "Colección Inteligente de 3 Perfumes para Mujer (Día, Calor y Noche)",
    "Combina un floral limpio laboral, un fresco cítrico veraniego y un gourmand nocturno optimizando tu presupuesto anual.",
    ["Chanel Chance Eau Tendre", "Carolina Herrera Good Girl"]
  ),
  inf(
    "diferencia-perfume-floral-fresco-vs-floral-oriental",
    C.MUJ,
    "perfume floral fresco vs floral oriental mujer",
    "Floral Fresco vs Floral Oriental en Perfumería Femenina: Diferencias",
    "Cómo saber si prefieres peonía y cítricos ligeros o jazmín, cacao y vainilla con estela más envolvente.",
    ["Versace Bright Crystal", "Carolina Herrera Good Girl"]
  ),
  inf(
    "perfumes-en-embarazo-sensibilidad-olfativa-consejos",
    C.MUJ,
    "usar perfume en embarazo sensibilidad olfativa",
    "Perfumes y Sensibilidad Olfativa en el Embarazo: Consejos Prácticos",
    "Por qué cambia la percepción de olores, cómo aplicar fragancias suaves en prendas en vez de piel y notas más tolerables.",
    ["Elizabeth Arden Green Tea", "Chanel Chance Eau Tendre"]
  ),
  inf(
    "como-combinar-body-lotion-crema-con-perfume-mujer",
    C.MUJ,
    "combinar crema corporal y perfume layering",
    "Cómo Combinar Crema Corporal y Perfume para Multiplicar la Estela",
    "Cuándo usar crema sin aroma y cuándo elegir lociones de vainilla o coco que potencien tus fragancias favoritas.",
    ["Sol de Janeiro Cheirosa 62", "Burberry Goddess EDP"]
  ),
  inf(
    "errores-comunes-al-aplicar-perfume-mujer",
    C.MUJ,
    "errores comunes usar perfume mujer",
    "6 Errores que Reducen la Fijación de tu Perfume Femenino",
    "Rociar sobre joyas, pulverizar en nube al aire o guardar el tacón en el baño: corrígelos y ahorra sprays cada mes.",
    ["Carolina Herrera Good Girl", "Dior J'adore EDP"]
  ),
  inf(
    "como-llevar-perfume-en-el-bolso-sin-cargar-peso",
    C.MUJ,
    "como llevar perfume en el bolso sin romper",
    "Cómo Llevar tu Perfume en el Bolso sin Peso ni Riesgo de Rotura",
    "Atomizadores recargables de 5 ml frente a travel sprays oficiales de 10 ml para retocar tu fragancia en cualquier evento.",
    ["Travalo Classic HD 5 ml", "Yves Saint Laurent Libre EDP"]
  ),
  inf(
    "como-elegir-perfume-novia-boda-duracion",
    C.MUJ,
    "como elegir perfume de novia boda",
    "Cómo Elegir el Perfume de Novia para que Dure Toda la Celebración",
    "Pruebas con 30 días de antelación, dónde aplicar para no manchar el vestido blanco y retoque discreto con decant.",
    ["Dior J'adore EDP", "Miss Dior Eau de Parfum"]
  ),
  inf(
    "perfumes-femeninos-dulces-sin-empalagar-claves",
    C.MUJ,
    "como elegir perfume dulce sin empalagar",
    "Cómo Elegir un Perfume Dulce Elegante que No Empalague",
    "El truco de las notas de contraste (lavanda, bergamota, pimienta rosa o maderas) que equilibran la vainilla y el praliné.",
    ["Yves Saint Laurent Libre EDP", "Burberry Goddess EDP"]
  ),

  // --- Cluster ECO (10 informational guides) ---
  inf(
    "perfumes-economicos-vs-perfumes-lujo-en-que-cambia",
    C.ECO,
    "perfume barato vs perfume caro diferencias",
    "Perfume Económico vs Perfume de Lujo: Qué Cambia de Verdad",
    "Desglosamos el precio real de un frasco: marketing, cristal, licencia de marca y calidad de aceites aromáticos.",
    ["Nautica Voyage", "Bleu de Chanel EDP"]
  ),
  inf(
    "como-hacer-durar-mas-un-perfume-economico",
    C.ECO,
    "como hacer durar mas un perfume barato",
    "Cómo Hacer que un Perfume Económico Dure el Doble de Horas",
    "Hidratación previa, aplicación en zonas textiles estratégicas y retoque inteligente con vial de 5 ml.",
    ["Nautica Voyage", "Travalo Classic HD 5 ml"]
  ),
  inf(
    "perfumes-de-equivalencia-vs-originales-economicos",
    C.ECO,
    "perfumes equivalencia vs originales economicos",
    "Perfumes de Equivalencia vs Originales Económicos y Árabes",
    "Por qué un perfume original de 20–35 €/$ suele ofrecer mejor evolución, seguridad cosmética y presentación que las copias a granel.",
    ["Lattafa Fakhar Black", "Montblanc Explorer"]
  ),
  inf(
    "cuando-comprar-perfumes-mas-baratos-amazon-ofertas",
    C.ECO,
    "cuando comprar perfumes mas baratos amazon",
    "Cuándo Comprar Perfumes Más Baratos en Amazon sin Caer en Falsos",
    "Cómo revisar el vendedor oficial, comparar precio por mililitro y aprovechar formatos ahorro de 150 y 200 ml.",
    ["Versace Dylan Blue 200 ml", "Calvin Klein CK One 200 ml"]
  ),
  inf(
    "colonias-de-litro-y-eau-fraiche-cuando-convienen",
    C.ECO,
    "diferencia colonia eau fraiche perfume",
    "Colonias Frescas y Eau Fraîche: Cuándo Convienen para el Diario",
    "Rendimiento real de concentraciones bajas después del baño y cómo complementarlas con un EDP para salir.",
    ["Calvin Klein CK One", "Elizabeth Arden Green Tea"]
  ),
  inf(
    "por-que-el-formato-cofre-regalo-suele-salir-mas-barato",
    C.ECO,
    "conviene comprar estuche de perfume",
    "Por Qué los Estuches de Regalo de Perfumes Suelen Ahorrar Dinero",
    "Comparamos el costo por mililitro de un frasco suelto frente a cofres con miniatura de viaje y gel de baño.",
    ["Estuche Versace Eros con Travel Spray", "Cofre Montblanc Explorer"]
  ),
  inf(
    "perfumes-clasicos-anos-90-que-siguen-valiendo-pena",
    C.ECO,
    "perfumes clasicos baratos que valen la pena",
    "Perfumes Clásicos Accesibles que Siguen Rindiendo Hoy",
    "Por qué joyas atemporales como Cool Water, CK One, Hugo Boss Bottled o Green Tea mantienen su excelente costo-beneficio.",
    ["Davidoff Cool Water", "Hugo Boss Bottled"]
  ),
  inf(
    "como-elegir-primer-perfume-con-presupuesto-ajustado",
    C.ECO,
    "primer perfume economico consejos elegir",
    "Cómo Elegir tu Primer Perfume Original con Presupuesto Ajustado",
    "Tres reglas para comprar un frasco versátil de 4 estaciones que puedas usar en clase, trabajo y fines de semana.",
    ["Montblanc Legend Spirit", "Ariana Grande Cloud"]
  ),
  inf(
    "body-mist-vs-eau-de-toilette-cual-conviene",
    C.ECO,
    "diferencia body mist y eau de toilette",
    "Body Mist vs Eau de Toilette: Duración, Sprays y Cuál Conviene",
    "Comparamos concentración, alcohol, versatilidad en piel/ropa y costo real mensual entre brumas corporales y EDT.",
    ["Sol de Janeiro Cheirosa 62", "Versace Bright Crystal"]
  ),
  inf(
    "como-evaluar-precio-por-mililitro-antes-de-comprar",
    C.ECO,
    "precio por mililitro perfume como comparar",
    "Cómo Comparar el Precio por Mililitro en Amazon Antes de Comprar",
    "Aprende a detectar cuándo un frasco de 100 ml cuesta casi lo mismo que uno de 50 ml y evita pagar sobreprecio.",
    ["Versace Eros 200 ml", "Armaf Club de Nuit Intense Man 150 ml"]
  ),
  inf(
    "cuantos-sprays-tiene-un-perfume-de-200-ml-calculo",
    C.REND,
    "cuantas pulverizaciones tiene perfume 200 ml",
    "Cuántas Pulverizaciones Tiene un Perfume de 200 ml y Cuánto Dura",
    "Cálculo completo de aplicaciones, vida útil en años y cuándo merece la pena invertir en un frasco jumbo de 200 ml.",
    ["Versace Eros 200 ml", "Calvin Klein CK One 200 ml"]
  ),
  inf(
    "diferencia-perfume-con-alcohol-vs-sin-alcohol-piel-sensible",
    C.CON,
    "perfumes sin alcohol ventajas piel sensible",
    "Perfumes con Alcohol vs Sin Alcohol: Rendimiento y Piel Sensible",
    "Cómo cambian la evaporación, la proyección y la tolerancia dermatológica entre bases etílicas, acuosas y oleosas.",
    ["Swiss Arabian Jamila Perfume Oil", "Al-Rehab Choco Musk Roll-On"]
  ),
  inf(
    "como-limpiar-frasco-perfume-vacio-reutilizar-reciclar",
    C.DEC,
    "como limpiar y reciclar frascos perfume vacios",
    "Cómo Limpiar, Reutilizar o Reciclar Frascos de Perfume Vacíos",
    "Guía práctica para separar cuello metálico, reciclar cristal correctamente o reutilizar botellas recargables sin mezclar aromas.",
    ["Prada Paradoxe Refill 100 ml", "Dior Sauvage Refill 300 ml"]
  ),
  inf(
    "como-leer-notas-de-corazon-y-fondo-para-elegir-bien",
    C.FIJ,
    "como elegir perfume segun secado fondo",
    "Por Qué Debes Elegir un Perfume por sus Notas de Fondo y No su Salida",
    "La salida dura menos de 20 minutos mientras el secado te acompaña 8 horas: guía práctica para no equivocarte al probar.",
    ["Tiras Olfativas Papel Secante Pack 200", "Bleu de Chanel EDP"]
  ),
];

// Verify exact raw totals before scheduling
console.assert(TRANSACTIONAL.length === 160, `Expected 160 tx, got ${TRANSACTIONAL.length}`);
console.assert(INFORMATIONAL.length === 140, `Expected 140 info, got ${INFORMATIONAL.length}`);

// ============================================================================
// SCHEDULE WAVE 1 (60 INDEXED ON 2026-12-21) & VAULT (240 AT 2/DAY 2026-12-22..2027-04-20)
// ============================================================================
const ALL_CLUSTERS = Object.values(C);
// Wave 1 targets: 60 total = 20 image TX + 14 non-image TX + 26 INFO, balanced 7-8 per cluster
const wave1 = [];
const wave1Slugs = new Set();

// 1) All 20 flagship image TX MUST be in Wave 1
for (const item of TRANSACTIONAL) {
  if (item.requiresImage) {
    wave1.push(item);
    wave1Slugs.add(item.slug);
  }
}

const countClusterInWave1 = (cid) => wave1.filter((x) => x.cluster === cid).length;

// 2) Add 14 non-image TX prioritizing underrepresented clusters + ensuring all 5 subtypes appear in Wave 1
const MUST_WAVE1_SINGLE = [
  "dior-sauvage-elixir-analisis-duracion-sprays",
  "lattafa-asad-perfume-arabe-analisis",
  "chanel-coco-mademoiselle-edp-analisis",
];
for (const slug of MUST_WAVE1_SINGLE) {
  const found = TRANSACTIONAL.find((x) => x.slug === slug);
  if (found && !wave1Slugs.has(found.slug)) {
    wave1.push(found);
    wave1Slugs.add(found.slug);
  }
}

const nonImgTx = TRANSACTIONAL.filter((x) => !wave1Slugs.has(x.slug));
const subtypePriority = { "top-ranking": 1, brand: 2, "product-type": 3, "vs-comparison": 4, "single-product": 5 };
nonImgTx.sort((a, b) => subtypePriority[a.transactionalSubtype] - subtypePriority[b.transactionalSubtype]);

while (wave1.length < 34) {
  // Pick cluster with smallest current count in wave1 that still has available non-image TX
  const sortedClusters = [...ALL_CLUSTERS].sort((a, b) => countClusterInWave1(a) - countClusterInWave1(b));
  let picked = false;
  for (const cid of sortedClusters) {
    const cand = nonImgTx.find((x) => x.cluster === cid && !wave1Slugs.has(x.slug));
    if (cand) {
      wave1.push(cand);
      wave1Slugs.add(cand.slug);
      picked = true;
      break;
    }
  }
  if (!picked) break;
}

// 3) Add 26 INFO prioritizing clusters with smallest wave1 count so every cluster has 7-8 items on Day 1!
while (wave1.length < 60) {
  const sortedClusters = [...ALL_CLUSTERS].sort((a, b) => countClusterInWave1(a) - countClusterInWave1(b));
  let picked = false;
  for (const cid of sortedClusters) {
    const cand = INFORMATIONAL.find((x) => x.cluster === cid && !wave1Slugs.has(x.slug));
    if (cand) {
      wave1.push(cand);
      wave1Slugs.add(cand.slug);
      picked = true;
      break;
    }
  }
  if (!picked) break;
}

// Assign Wave 1 releaseAt & seoStatus
for (const item of wave1) {
  item.seoStatus = "indexed";
  item.releaseAt = LAUNCH_DATE;
}

// Remaining 240 Vault items: schedule 2 per day from 2026-12-22 for 120 consecutive days
// Rule: never schedule 2 items from the same cluster on the same day; alternate TX + INFO
const vaultTx = TRANSACTIONAL.filter((x) => !wave1Slugs.has(x.slug));
const vaultInfo = INFORMATIONAL.filter((x) => !wave1Slugs.has(x.slug));

// Round-robin sort queues by cluster so clusters are maximally spread out
function roundRobinByCluster(list) {
  const buckets = new Map(ALL_CLUSTERS.map((c) => [c, []]));
  for (const x of list) buckets.get(x.cluster).push(x);
  const out = [];
  let remaining = list.length;
  while (remaining > 0) {
    for (const c of ALL_CLUSTERS) {
      const b = buckets.get(c);
      if (b.length > 0) {
        out.push(b.shift());
        remaining--;
      }
    }
  }
  return out;
}

const txQueue = roundRobinByCluster(vaultTx);
const infoQueue = roundRobinByCluster(vaultInfo);

function addDaysIso(baseIso, days) {
  const d = new Date(`${baseIso}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

const vaultScheduled = [];
for (let day = 1; day <= 120; day++) {
  const dateIso = addDaysIso(LAUNCH_DATE, day);
  // Pick first item from txQueue (or infoQueue if txQueue empty)
  const first = txQueue.shift() || infoQueue.shift();
  first.seoStatus = "vault";
  first.releaseAt = dateIso;
  vaultScheduled.push(first);

  // Pick second item from infoQueue (or txQueue if infoQueue empty) ensuring cluster !== first.cluster
  let second = null;
  const primaryPool = infoQueue.length > 0 ? infoQueue : txQueue;
  const diffIdx = primaryPool.findIndex((x) => x.cluster !== first.cluster);
  if (diffIdx >= 0) {
    second = primaryPool.splice(diffIdx, 1)[0];
  } else {
    const fallbackPool = primaryPool === infoQueue ? txQueue : infoQueue;
    const diffIdx2 = fallbackPool.findIndex((x) => x.cluster !== first.cluster);
    if (diffIdx2 >= 0) {
      second = fallbackPool.splice(diffIdx2, 1)[0];
    } else {
      second = primaryPool.shift() || fallbackPool.shift();
    }
  }
  second.seoStatus = "vault";
  second.releaseAt = dateIso;
  vaultScheduled.push(second);
}

// Resolve any residual same-day cluster collision (e.g. final day) by swapping with an earlier safe day
for (let i = 0; i < vaultScheduled.length; i += 2) {
  const a = vaultScheduled[i];
  const b = vaultScheduled[i + 1];
  if (a.cluster === b.cluster) {
    for (let j = 0; j < vaultScheduled.length; j += 2) {
      if (j === i) continue;
      const c = vaultScheduled[j];
      const d = vaultScheduled[j + 1];
      if (d.cluster !== a.cluster && c.cluster !== b.cluster && d.cluster !== c.cluster) {
        const tmpDate = b.releaseAt;
        b.releaseAt = d.releaseAt;
        d.releaseAt = tmpDate;
        vaultScheduled[i + 1] = d;
        vaultScheduled[j + 1] = b;
        break;
      }
    }
  }
}

const finalList = [...wave1, ...vaultScheduled];

// Assign IDs, secondaryKeywords, searchIntentSummary, status, and safe relatedClusterSlugs (releaseAt <= own)
const byCluster = new Map(ALL_CLUSTERS.map((c) => [c, []]));
for (const item of finalList) byCluster.get(item.cluster).push(item);

finalList.forEach((item, idx) => {
  item.id = idx + 1;
  item.secondaryKeywords = [
    `${item.primaryKeyword} precio`,
    `${item.primaryKeyword} duracion`,
    `${item.primaryKeyword} amazon`,
  ];
  item.searchIntentSummary =
    item.type === "transactional"
      ? `Intención comercial (${item.transactionalSubtype}) centrada en ${item.primaryKeyword} con modelos reales en Amazon ES/US.`
      : `Intención informativa práctica resolviendo ${item.primaryKeyword} con datos técnicos y cálculo de rendimiento.`;

  // Pick up to 4 related slugs strictly with releaseAt <= item.releaseAt
  const sameClusterEligible = byCluster
    .get(item.cluster)
    .filter((other) => other.slug !== item.slug && other.releaseAt <= item.releaseAt);
  const crossClusterEligible = wave1.filter(
    (other) => other.slug !== item.slug && other.cluster !== item.cluster && other.releaseAt <= item.releaseAt
  );

  // Prefer pillar items (requiresImage or top-ranking) + same cluster siblings
  const picked = [];
  for (const cand of sameClusterEligible) {
    if (picked.length >= 3) break;
    picked.push(cand.slug);
  }
  for (const cand of crossClusterEligible) {
    if (picked.length >= 4) break;
    if (!picked.includes(cand.slug)) picked.push(cand.slug);
  }
  item.relatedClusterSlugs = picked;
  item.status = "pending";
});

// Write compact 1-line-per-JSON-object file
const out = "[\n" + finalList.map((o) => JSON.stringify(o)).join(",\n") + "\n]\n";
fs.writeFileSync(OUT_PATH, out, "utf8");
console.log(`Generated ${finalList.length} items -> ${OUT_PATH}`);
