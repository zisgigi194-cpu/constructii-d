/**
 * PLACEHOLDER BRAND. "Temelia" is a working name only, so the layout can be judged with a real word in it.
 * Swap name, phone, email, address here and the whole site follows.
 */
export const site = {
  name: "Temelia",
  legal: "Temelia Construct SRL",
  tagline: "Construcții de la A la Z",
  phone: { label: "0700 000 000", href: "tel:+40700000000" },
  url: "https://www.exemplu.ro", // placeholder domain: link previews resolve against it
  email: "ofertare@exemplu.ro",
  address: "Str. Exemplu 1, București",
  hours: "Luni – Sâmbătă, 08:00 – 18:00",
  area: "București, Ilfov și în toată țara pentru proiecte mari",
  founded: 2009,
} as const;

export const nav = [
  { href: "/#servicii", label: "Servicii" },
  { href: "/#etape", label: "De la A la Z" },
  { href: "/#pentru-cine", label: "Pentru cine" },
  { href: "/#proiecte", label: "Proiecte" },
  { href: "/#intrebari", label: "Întrebări" },
] as const;

export type Service = { name: string; detail: string };
export type ServiceGroup = { code: string; title: string; lead: string; img: string; src: string; items: Service[] };

export const serviceGroups: ServiceGroup[] = [
  {
    code: "A",
    title: "Structură",
    lead: "Partea care nu se vede și ține totul în picioare.",
    img: "Armătură și cofraje pe șantier, lumină de dimineață",
    src: "/images/services/s01-structura.jpg",
    items: [
      { name: "Proiectare și autorizare", detail: "Arhitectură, structură, avize, autorizație de construire" },
      { name: "Terasamente și fundații", detail: "Săpături, radiere, fundații continue și izolate" },
      { name: "Structuri din beton armat", detail: "Stâlpi, grinzi, planșee, scări monolite" },
      { name: "Zidărie", detail: "BCA, cărămidă, blocuri ceramice, pereți de compartimentare" },
      { name: "Structuri metalice", detail: "Hale, mezanine, copertine, extinderi" },
      { name: "Demolări și consolidări", detail: "Desfaceri controlate, cămășuieli, fibre de carbon" },
    ],
  },
  {
    code: "B",
    title: "Anvelopă și exterior",
    lead: "Casa închisă, izolată și terminată pe dinafară.",
    img: "Fațadă termoizolată cu schelă, cer acoperit",
    src: "/images/services/s02-anvelopa.jpg",
    items: [
      { name: "Acoperișuri", detail: "Șarpante din lemn, învelitori, terase, hidroizolații" },
      { name: "Fațade și termoizolații", detail: "Polistiren, vată bazaltică, tencuieli decorative" },
      { name: "Tâmplărie exterioară", detail: "Ferestre, uși de intrare, glafuri, rulouri" },
      { name: "Amenajări exterioare", detail: "Pavaje, alei, garduri, terase, drenaje" },
    ],
  },
  {
    code: "C",
    title: "Instalații",
    lead: "Tot ce curge, încălzește și se aprinde.",
    img: "Trasee de instalații pe perete înainte de tencuială",
    src: "/images/services/s03-instalatii.jpg",
    items: [
      { name: "Instalații electrice", detail: "Tablouri, trasee, prize, iluminat, împământare" },
      { name: "Instalații sanitare", detail: "Alimentare, canalizare, obiecte sanitare" },
      { name: "Instalații termice", detail: "Centrale, pompe de căldură, încălzire în pardoseală" },
      { name: "Ventilație și climatizare", detail: "Recuperatoare, aer condiționat, tubulatură" },
    ],
  },
  {
    code: "D",
    title: "Interior și finisaje",
    lead: "Suprafețele pe care le atingi în fiecare zi.",
    img: "Placare cu gresie mare format, detaliu de rost",
    src: "/images/services/s04-finisaje.jpg",
    items: [
      { name: "Tencuieli și gleturi", detail: "Tencuieli mecanizate, glet, pereți drepți la dreptar" },
      { name: "Gips-carton", detail: "Pereți, tavane casetate, scafe, nișe, iluminat ascuns" },
      { name: "Șapă și pardoseli", detail: "Șapă autonivelantă, pardoseli tehnice, rășini" },
      { name: "Gresie și faianță", detail: "Băi, bucătării, terase, plăci mari format" },
      { name: "Parchet", detail: "Parchet lemn masiv, triplustratificat, laminat, SPC" },
      { name: "Zugrăveli", detail: "Lavabile, decorative, tapet, vopsitorii" },
    ],
  },
  {
    code: "E",
    title: "Montaj și detalii",
    lead: "Ultimii doi la sută care fac diferența.",
    img: "Montaj plintă și ușă interioară, prim-plan pe mâini",
    src: "/images/services/s05-montaj.jpg",
    items: [
      { name: "Uși interioare", detail: "Montaj tocuri, foi de ușă, feronerie" },
      { name: "Scări interioare", detail: "Placare trepte, balustrade, mâna curentă" },
      { name: "Plinte, glafuri, praguri", detail: "Lemn, MDF, aluminiu, piatră" },
      { name: "Mobilier și corpuri", detail: "Montaj bucătării, dressinguri, corpuri de iluminat" },
      { name: "Mici reparații", detail: "O priză, o ușă care nu se închide, un rost refăcut" },
    ],
  },
];

/** The A to Z sequence: what gets built, in order. Used by the pinned "build stack". */
export const phases = [
  { n: "01", name: "Vizită și măsurători", note: "Venim, măsurăm, ascultăm. Fără cost.", days: "1 zi" },
  { n: "02", name: "Proiect și deviz", note: "Deviz pe articole, cantități și prețuri fixe.", days: "5–10 zile" },
  { n: "03", name: "Fundație", note: "Săpătură, armare, turnare, decofrare.", days: "2–3 săpt." },
  { n: "04", name: "Structură", note: "Stâlpi, grinzi, planșee, zidărie.", days: "4–8 săpt." },
  { n: "05", name: "Acoperiș", note: "Șarpantă, învelitoare, hidroizolație.", days: "2–3 săpt." },
  { n: "06", name: "Instalații", note: "Electrice, sanitare, termice, ventilație.", days: "2–4 săpt." },
  { n: "07", name: "Tencuieli și șapă", note: "Pereți la dreptar, pardoseli la nivel.", days: "3–4 săpt." },
  { n: "08", name: "Finisaje", note: "Gresie, faianță, parchet, zugrăveli.", days: "3–6 săpt." },
  { n: "09", name: "Detalii și predare", note: "Uși, plinte, scări, curățenie, chei.", days: "1–2 săpt." },
] as const;

export const audiences = {
  pf: {
    label: "Persoane fizice",
    title: "Casa ta, de la teren gol la cheie în ușă.",
    body: "Construcții noi, renovări complete sau doar baia. Un singur responsabil, un singur deviz, un singur telefon la care răspunde cineva.",
    points: ["Case la roșu, la gri sau la cheie", "Renovări de apartamente", "Băi și bucătării", "Mici lucrări și reparații"],
    cta: "Cere o ofertă pentru casă",
  },
  pj: {
    label: "Companii",
    title: "Spații comerciale, hale și birouri, livrate la termen.",
    body: "Lucrăm cu dezvoltatori, retaileri și administratori de clădiri. Grafic de execuție, situații de lucrări lunare, responsabil tehnic dedicat.",
    points: ["Hale și construcții industriale", "Fit-out birouri și retail", "Blocuri și ansambluri rezidențiale", "Contracte cadru de mentenanță"],
    cta: "Cere o ofertă pentru firmă",
  },
} as const;

/** Scale of work: proof that small jobs are welcome, not only big ones. */
export const scale = [
  { size: "1 priză", label: "Mică intervenție", eg: "Mutăm o priză, refacem un rost, reglăm o ușă." },
  { size: "6 m²", label: "Baie", eg: "Demontare, instalații noi, faianță, gresie, obiecte sanitare." },
  { size: "65 m²", label: "Apartament", eg: "Renovare completă, de la desfacere la zugrăveala finală." },
  { size: "180 m²", label: "Casă", eg: "Casă la cheie, P+1, cu fundație, structură și finisaje." },
  { size: "2.400 m²", label: "Hală", eg: "Structură metalică, pardoseală industrială, instalații." },
] as const;

export const projects = [
  { title: "Casă P+1 la cheie", place: "Corbeanca, Ilfov", area: "186 m²", time: "9 luni", kind: "Rezidențial", img: "Casă modernă finalizată, fațadă albă, lemn, apus", src: "/images/projects/w01-casa-corbeanca.jpg" },
  { title: "Hală logistică", place: "Chiajna, Ilfov", area: "2.400 m²", time: "5 luni", kind: "Industrial", img: "Interior hală metalică, pardoseală lucioasă, lumină laterală", src: "/images/projects/w02-hala-chiajna.jpg" },
  { title: "Renovare apartament", place: "Floreasca, București", area: "72 m²", time: "7 săptămâni", kind: "Renovare", img: "Living renovat, parchet stejar, pereți albi, lumină naturală", src: "/images/projects/w03-apartament-floreasca.jpg" },
  { title: "Fit-out birouri", place: "Pipera, București", area: "640 m²", time: "10 săptămâni", kind: "Comercial", img: "Birou open-space, tavan gips-carton, iluminat liniar", src: "/images/projects/w04-birouri-pipera.jpg" },
  { title: "Baie completă", place: "Titan, București", area: "5,8 m²", time: "12 zile", kind: "Mică lucrare", img: "Baie cu gresie mare format gri, duș walk-in", src: "/images/projects/w05-baie-titan.jpg" },
  { title: "Bloc P+4", place: "Otopeni, Ilfov", area: "3.100 m²", time: "16 luni", kind: "Rezidențial", img: "Bloc în construcție cu macara, structură beton", src: "/images/projects/w06-bloc-otopeni.jpg" },
] as const;

export const stats = [
  { value: 17, suffix: "", label: "ani pe șantier" },
  { value: 640, suffix: "+", label: "lucrări predate" },
  { value: 85, suffix: "", label: "oameni în echipe proprii" },
  { value: 5, suffix: " ani", label: "garanție scrisă" },
] as const;

export const guarantees = [
  { title: "Deviz fix", body: "Prețul din deviz e prețul final. Orice modificare se semnează înainte, nu se descoperă la final." },
  { title: "Echipe proprii", body: "Nu subcontractăm meseriile de bază. Știm cine lucrează la tine acasă în fiecare zi." },
  { title: "Termen în contract", body: "Grafic de execuție pe săptămâni și penalități asumate dacă întârziem noi." },
  { title: "Șantier curat", body: "Protejăm ce rămâne, strângem zilnic, evacuăm molozul. Vecinii nu ne țin minte." },
] as const;

export const faq = [
  { q: "Faceți și lucrări mici?", a: "Da. Montăm o ușă, refacem o baie sau schimbăm o priză. Lucrările mici primesc aceeași seriozitate ca o casă, doar durează mai puțin." },
  { q: "Cât costă vizita și devizul?", a: "Vizita și măsurătorile sunt gratuite în București și Ilfov. Devizul detaliat îl primești în 5–10 zile lucrătoare." },
  { q: "Lucrați cu firme și cu persoane fizice?", a: "Cu ambele. Pentru firme lucrăm pe contract, cu situații de lucrări lunare și factură. Pentru persoane fizice, plata se face pe etape finalizate." },
  { q: "Cine se ocupă de autorizații?", a: "Noi, dacă vrei. Avem arhitect și inginer structurist cu care lucrăm de ani de zile și ne ocupăm de avize și autorizația de construire." },
  { q: "Ce garanție oferiți?", a: "Garanție scrisă de 5 ani pentru lucrări de structură și instalații, și 2 ani pentru finisaje. Revenim gratuit pentru remedieri în perioada de garanție." },
  { q: "Pot locui în casă în timpul renovării?", a: "Depinde de lucrare. Pentru renovări pe etape organizăm șantierul pe zone, astfel încât să poți folosi o parte din locuință." },
] as const;

export const workTypes = [
  "Casă nouă",
  "Renovare completă",
  "Baie / bucătărie",
  "Acoperiș",
  "Fațadă / termoizolație",
  "Instalații",
  "Gresie / faianță",
  "Parchet",
  "Zugrăveli",
  "Gips-carton",
  "Hală / spațiu comercial",
  "Mică reparație",
] as const;
