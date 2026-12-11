/**
 * Company data. Contact details, legal data and figures are PLACEHOLDERS until the client confirms them.
 * Swap them here and the whole site follows.
 */
export const site = {
  name: "Magniconst",
  legal: "Magniconst SRL",
  tagline: "Construcții la standarde înalte",
  phone: { label: "0700 000 000", href: "tel:+40700000000" },
  url: "https://www.exemplu.ro", // placeholder domain: link previews resolve against it
  email: "office@exemplu.ro",
  address: "Str. Exemplu 1, București",
  hours: "Luni – Vineri, 08:00 – 18:00",
  founded: 2009,
} as const;

/** Hero stack. The lead is the line the client is most likely to rewrite. */
export const hero = {
  lines: ["Construcții", "la standarde", "înalte"],
  lead: "Companie specializată în construcții civile și industriale, renovări, amenajări interioare și exterioare. Oferim soluții complete de execuție, de la structură până la finisaje, pentru proiecte rezidențiale și comerciale.",
  facts: [
    ["Domeniu", "Antreprenoriat general"],
    ["Proiecte", "Rezidențiale, comerciale și industriale"],
    ["Execuție", "De la structură la finisaje"],
    ["Servicii", "Construcții și renovări complete"],
  ],
} as const;

export const nav = [
  { href: "/#companie", label: "Companie" },
  { href: "/#servicii", label: "Servicii" },
  { href: "/#proiecte", label: "Proiecte" },
  { href: "/#contact", label: "Contact" },
] as const;

export type ServiceGroup = { code: string; title: string; body: string };

export const serviceGroups: ServiceGroup[] = [
  {
    code: "A",
    title: "Construcții și structuri",
    body: "Construcții civile și industriale, structuri din beton armat, zidării, structuri metalice, demolări și consolidări.",
  },
  {
    code: "B",
    title: "Fațade și amenajări exterioare",
    body: "Termoizolații, hidroizolații, finisaje exterioare și amenajări exterioare.",
  },
  {
    code: "C",
    title: "Instalații",
    body: "Execuție și modernizare instalații electrice, sanitare și termice.",
  },
  {
    code: "D",
    title: "Amenajări interioare și finisaje",
    body: "Compartimentări, tavane, tencuieli, zugrăveli, pardoseli și finisaje interioare.",
  },
  {
    code: "E",
    title: "Montaj și echipare finală",
    body: "Montaj uși, tâmplărie, obiecte sanitare și elemente decorative.",
  },
];

/** How the company is built to deliver. */
export const pillars = [
  {
    title: "Coordonare directă",
    body: "Fiecare proiect este condus nemijlocit de fondator. Un singur interlocutor, de la mobilizare la recepție.",
  },
  {
    title: "Echipă consolidată",
    body: "Ingineri, șefi de șantier și echipe de execuție care lucrează împreună de ani, cu procese verificate.",
  },
  {
    title: "Rețea de parteneri",
    body: "Subcontractori de specialitate mobilizați în funcție de volumul și specificul fiecărei lucrări.",
  },
] as const;

/** PLACEHOLDER figures: confirm with the client before launch. */
export const stats = [
  { value: 17, suffix: "", label: "ani de activitate" },
  { value: 120, suffix: "+", label: "proiecte finalizate" },
  { value: 85, suffix: "", label: "specialiști în echipă" },
  { value: 40, suffix: "+", label: "parteneri de specialitate" },
] as const;

export const projects = [
  { title: "Hală logistică", place: "Chiajna, Ilfov", area: "2.400 m²", time: "5 luni", kind: "Industrial", img: "Interior hală metalică, pardoseală lucioasă, lumină laterală", src: "/images/projects/w02-hala-chiajna.jpg" },
  { title: "Ansamblu rezidențial P+4", place: "Otopeni, Ilfov", area: "3.100 m²", time: "16 luni", kind: "Rezidențial", img: "Bloc în construcție cu macara, structură beton", src: "/images/projects/w06-bloc-otopeni.jpg" },
  { title: "Fit-out birouri", place: "Pipera, București", area: "640 m²", time: "10 săptămâni", kind: "Comercial", img: "Birou open-space, tavan gips-carton, iluminat liniar", src: "/images/projects/w04-birouri-pipera.jpg" },
  { title: "Ansamblu de locuințe", place: "Corbeanca, Ilfov", area: "2.200 m²", time: "11 luni", kind: "Rezidențial", img: "Locuințe finalizate, fațade albe, lemn, apus", src: "/images/projects/w01-casa-corbeanca.jpg" },
] as const;

export const projectTypes = ["Rezidențial", "Comercial", "Industrial", "Public / instituțional", "Altul"] as const;
