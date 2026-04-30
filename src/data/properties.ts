/**
 * Propiedades de la cartera de OMA.KASAS.
 *
 * Esta data es estática mientras no haya CMS. Cuando integremos Sanity (o
 * similar), este módulo se reemplaza por un fetch a la fuente, manteniendo
 * el shape del tipo `Property` para no romper consumidores.
 */

export type PropertyStatus = "vigente" | "reservada" | "vendida";

export type Property = {
  slug: string;
  number: string;
  status: PropertyStatus;
  neighborhood: string;
  title: string;
  type: string;
  area: number;
  rooms: string;
  floor: string;
  price: string;
  intro: string;
  description: string;
  features: string[];
  /** "sample" para reusar el FloorPlan de muestra; null para placeholder. */
  floorPlan: "sample" | null;
};

export const PROPERTIES: Property[] = [
  {
    slug: "palermo-soho-plaza-armenia",
    number: "01",
    status: "vigente",
    neighborhood: "Palermo Soho",
    title: "Sobre Plaza Armenia",
    type: "Departamento de 3 ambientes con balcón aterrazado",
    area: 78,
    rooms: "3 ambientes",
    floor: "Planta alta",
    price: "USD 295.000",
    intro: "Tres ambientes con balcón aterrazado, una cuadra de Plaza Armenia.",
    description:
      "Cocina integrada al living, dos dormitorios al frente con luz directa de la mañana. Todo a estrenar — el edificio se entregó en 2024 y este es el departamento que el desarrollador se había guardado para él.",
    features: [
      "Balcón aterrazado",
      "Cocina integrada al living",
      "Frente al sol del este",
      "Edificio 2024 — a estrenar",
      "Cochera fija incluida",
      "Bajas expensas",
    ],
    floorPlan: "sample",
  },
  {
    slug: "belgrano-r-casa-baja",
    number: "02",
    status: "vigente",
    neighborhood: "Belgrano R",
    title: "Casa de barrio sobre lote propio",
    type: "Casa de dos plantas con jardín y quincho",
    area: 220,
    rooms: "4 ambientes",
    floor: "2 plantas",
    price: "USD 480.000",
    intro: "Casa baja de 1940 reciclada con respeto al estilo original.",
    description:
      "Tres dormitorios, jardín al fondo y un detalle infrecuente: el quincho recibe luz por las cuatro caras. Pisos de pinotea recuperados, cocina abierta al living y un baño en planta baja que no estaba en el original — pero parece que sí.",
    features: [
      "Lote propio 8,66 × 30 m",
      "3 dormitorios",
      "Jardín y quincho",
      "Reciclada en 2022",
      "Garage para 2 autos",
      "Pisos de pinotea originales",
    ],
    floorPlan: null,
  },
  {
    slug: "villa-crespo-reloj-murillo",
    number: "03",
    status: "vigente",
    neighborhood: "Villa Crespo",
    title: "Bajo el reloj de Murillo",
    type: "Departamento de 2 ambientes luminoso",
    area: 52,
    rooms: "2 ambientes",
    floor: "3° piso",
    price: "USD 175.000",
    intro:
      "Dos ambientes luminosos en una cuadra que todavía es del barrio.",
    description:
      "Cocina recién renovada, baño completo a nuevo. La ubicación lo dice todo: Villa Crespo cambió mucho, pero esta cuadra todavía tiene almacén, panadería y vecinos que se conocen por el nombre.",
    features: [
      "Frente luminoso",
      "Cocina nueva",
      "Baño renovado",
      "Bajas expensas",
      "Apto crédito",
      "Edificio bien mantenido",
    ],
    floorPlan: null,
  },
  {
    slug: "nunez-vista-rio",
    number: "04",
    status: "vigente",
    neighborhood: "Núñez",
    title: "Sobre el río",
    type: "Monoambiente luminoso con vista despejada",
    area: 38,
    rooms: "Monoambiente",
    floor: "Piso 7",
    price: "USD 145.000",
    intro: "Monoambiente con vista despejada al río de la Plata.",
    description:
      "Edificio de los 60 con muy buena planta. Sale el sol por el este, entra todo el día. Para alguien que vive solo y le interesa más la luz que los metros.",
    features: [
      "Vista al río",
      "Sol del este, todo el día",
      "Edificio impecable",
      "Apto crédito",
      "Bajas expensas",
      "Cerca del Tren de la Costa",
    ],
    floorPlan: null,
  },
  {
    slug: "recoleta-plaza-vicente-lopez",
    number: "05",
    status: "vigente",
    neighborhood: "Recoleta",
    title: "Frente a Plaza Vicente López",
    type: "Semipiso clásico de cuatro ambientes",
    area: 145,
    rooms: "4 ambientes",
    floor: "Planta alta",
    price: "USD 720.000",
    intro:
      "Semipiso clásico sobre una de las plazas más queridas del barrio.",
    description:
      "Cuatro ambientes amplios, dos baños, dependencia de servicio. Pisos de roble originales, molduras intactas, ventanas que dan a Plaza Vicente López. Un edificio impecable con portería full time — de los que ya no se construyen.",
    features: [
      "Frente a Plaza Vicente López",
      "4 ambientes amplios",
      "Dependencia de servicio",
      "Pisos de roble originales",
      "Portería 24 hs",
      "Cocheras opcionales en el subsuelo",
    ],
    floorPlan: null,
  },
];

export function getPropertyBySlug(slug: string): Property | undefined {
  return PROPERTIES.find((p) => p.slug === slug);
}
