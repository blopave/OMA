/**
 * Equipo de OMA.KASAS.
 *
 * Las bios de cada integrante son placeholders editoriales — escritas en
 * la voz de la marca pero genéricas. Se reemplazarán cuando Juli pase
 * los textos personalizados de cada miembro.
 */

export type TeamMember = {
  slug: string;
  number: string;
  name: string;
  nickname?: string;
  role: string;
  bio: string[];
};

export type Matriculado = {
  name: string;
  matricula: string;
  scope: string;
  bio: string;
};

export const TEAM: TeamMember[] = [
  {
    slug: "juli-cutrin",
    number: "01",
    name: "Juli Cutrin",
    role: "Asesora integral — funda y conduce",
    bio: [
      "Asesora integral en negocios inmobiliarios. Lidera el equipo y conduce cada operación desde la primera reunión hasta el cierre.",
      "Cree que las decisiones inmobiliarias son, antes que nada, decisiones humanas. Con eso en la cabeza fundó OMA.KASAS.",
    ],
  },
  {
    slug: "miriam-coria",
    number: "02",
    name: "Miriam Coria",
    nickname: "Miri",
    role: "Equipo OMA",
    bio: [
      "Una de las abuelas del equipo. Acompaña los procesos en los momentos que requieren más escucha que estrategia.",
      "Su rol es deliberadamente humano. Juli lo describe como 'el ancla emocional del proceso'.",
    ],
  },
  {
    slug: "elsa-delelisi",
    number: "03",
    name: "Elsa Delelisi",
    nickname: "Elsi",
    role: "Equipo OMA",
    bio: [
      "Otra de las abuelas del equipo. Forma parte del estudio desde el día uno.",
      "Su mirada — paciente, atenta a los detalles, con la calma de quien ya vio mucho — es uno de los activos más valiosos de OMA.KASAS.",
    ],
  },
  {
    slug: "ale-montiel",
    number: "04",
    name: "Ale Montiel",
    role: "Equipo OMA",
    bio: [
      "Integrante del equipo. Aporta una mirada que complementa la de Juli y suma una voz más en cada decisión que merece pensarse en grupo.",
    ],
  },
  {
    slug: "stella-de-la-pina",
    number: "05",
    name: "Stella Maris de la Pina",
    role: "Equipo OMA",
    bio: [
      "Integrante del equipo. Acompaña los procesos donde la dimensión humana pesa tanto como la técnica.",
    ],
  },
];

export const MATRICULADOS: Matriculado[] = [
  {
    name: "Raúl Alvarez",
    matricula: "Broker matriculado CUCICBA",
    scope: "Capital Federal",
    bio: "Aporta el respaldo legal y profesional de su matrícula a las operaciones de OMA.KASAS en Capital.",
  },
  {
    name: "Ezequiel Marcelo",
    matricula: "Matrícula Provincia de Buenos Aires",
    scope: "Provincia de Buenos Aires",
    bio: "Aporta el respaldo legal y profesional de su matrícula a las operaciones de OMA.KASAS en Provincia.",
  },
];
