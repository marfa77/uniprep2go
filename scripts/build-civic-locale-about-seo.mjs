/**
 * One-shot builder for src/data/civic-locale-about-seo.json (run after FAQ edits).
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const faqDir = path.join(root, "src/data/civic-locale-faqs");
const outPath = path.join(root, "src/data/civic-locale-about-seo.json");

const SLUGS = [
  "ccse-espana-readiness-check",
  "naturalisation-francaise-readiness-check",
  "luxembourg-vivre-ensemble-readiness-check",
  "belgium-wallonie-citoyennete-readiness-check",
  "naturalisation-suisse-readiness-check",
  "leben-in-deutschland-readiness-check",
  "swiss-citizenship-readiness-check",
  "belgium-flanders-mo-readiness-check",
  "naturalizzazione-svizzera-readiness-check",
  "portugal-nacionalidade-readiness-check",
  "czech-citizenship-readiness-check",
  "polish-citizenship-readiness-check",
  "denmark-indfoedsretsproeven-readiness-check",
  "finland-kansalaisuuskoe-readiness-check",
  "norway-statsborgerproven-readiness-check",
  "sweden-medborgarskapsprov-readiness-check",
];

const VERIFY_CERTIFIER = {
  "ccse-espana-readiness-check": "Instituto Cervantes",
  "naturalisation-francaise-readiness-check":
    "Centres agréés (CCI Paris Île-de-France, France Éducation international)",
  "luxembourg-vivre-ensemble-readiness-check": "Ministère de l'Éducation nationale (Luxembourg)",
  "belgium-wallonie-citoyennete-readiness-check": "Fédération Wallonie-Bruxelles",
  "naturalisation-suisse-readiness-check": "Confédération suisse (cadre fédéral)",
  "leben-in-deutschland-readiness-check": "BAMF",
  "swiss-citizenship-readiness-check": "Schweiz (Kanton/Gemeinde)",
  "belgium-flanders-mo-readiness-check": "Agentschap Integratie & Inburgering (Vlaanderen)",
  "naturalizzazione-svizzera-readiness-check": "Confederazione svizzera (quadro federale)",
  "portugal-nacionalidade-readiness-check": "Portugal (nacionalidade)",
  "czech-citizenship-readiness-check": "Česká republika",
  "polish-citizenship-readiness-check": "Rząd RP",
  "denmark-indfoedsretsproeven-readiness-check": "Udlændinge- og Integrationsministeriet",
  "finland-kansalaisuuskoe-readiness-check": "Maahanmuuttovirasto (Migri)",
  "norway-statsborgerproven-readiness-check": "UDI",
  "sweden-medborgarskapsprov-readiness-check": "UHR / Migrationsverket",
};

function pickFaq(faqs, pred) {
  return faqs.find((f) => pred(f.question))?.answer;
}

function pickWhatIs(faqs) {
  return (
    pickFaq(faqs, (q) => /^(what is|qu'est-ce|qué es|¿qué es|was ist|wat is|che cos|o que é|co je|czym jest|hvad er|mikä on|hva er|vad är|heeft belgië|wat is maatschappelijke)/i.test(q.trim())) ??
    faqs[0]?.answer
  );
}

function pickFormat(faqs) {
  const hit = faqs.find((f) =>
    /format|formato|formát|formaat|muoto|prüfungsformat|slagingregel|officieel|offisiell|virallinen muoto|officiellt format/i.test(
      f.question,
    ),
  );
  return hit?.answer;
}

function pickAdmin(faqs) {
  return pickFaq(faqs, (q) => /administr|organis|organiza|gestito|beminde|verwaltet|quem admin|who admin|wer organis|qui organis|kdo spravuje|führt|arrang|järjestää/i.test(q));
}

const HOW_TO_PREPARE = {
  fr: (c, p) =>
    `Commencez par ce diagnostic gratuit chronométré pour repérer vos thèmes faibles sur ${p}, puis relisez le programme publié par ${c} sur le site officiel et travaillez les lacunes avec le paquet Anki lié avant l'examen.`,
  es: (c, p) =>
    `Empiece con este diagnóstico gratuito cronometrado para ver temas débiles en ${p}, revise el programa de ${c} en el sitio oficial y repase con el mazo Anki vinculado antes del examen.`,
  de: (c, p) =>
    `Starten Sie mit diesem kostenlosen Diagnosetest, schwache Bereiche bei ${p} erkennen, dann den veröffentlichten Rahmen von ${c} auf der offiziellen Seite nutzen und Lücken mit dem verknüpften Anki-Deck schließen.`,
  nl: (c, p) =>
    `Begin met deze gratis getimede oefendiagnose voor zwakke domeinen bij ${p}, bekijk daarna het programma van ${c} op de officiële site en oefen gemiste onderwerpen met het gekoppelde Anki-deck.`,
  it: (c, p) =>
    `Inizia con questa diagnostica gratuita a tempo per individuare temi deboli in ${p}, poi rivedi il programma di ${c} sul sito ufficiale e ripassa con il mazzo Anki collegato.`,
  pt: (c, p) =>
    `Comece com este diagnóstico gratuito cronometrado para ver domínios fracos em ${p}, reveja o programa de ${c} no site oficial e treine com o baralho Anki ligado.`,
  cs: (c, p) =>
    `Začněte tímto bezplatným časovaným testem, uvidíte slabá témata u ${p}, projděte program ${c} na oficiálních stránkách a procvičte mezery s propojeným Anki balíčkem.`,
  pl: (c, p) =>
    `Zacznij od bezpłatnej diagnozy na czas, by zobaczyć słabe dziedziny w ${p}, potem przejrzyj program ${c} na stronie urzędowej i powtórz z powiązaną talią Anki.`,
  da: (c, p) =>
    `Start med denne gratis tidsstyrede diagnose for at se svage emner i ${p}, gennemgå ${c}s offentlige program på den officielle side, og øv huller med det linkede Anki-sæt.`,
  fi: (c, p) =>
    `Aloita ilmaisella aikarajatulla testillä ja näe heikot aiheet: ${p}. Tarkista ${c}n julkaistu ohjelma viralliselta sivulta ja harjoittele linkatulla Anki-paketilla.`,
  nb: (c, p) =>
    `Start med denne gratis tidsstyrte testen for å se svake temaer i ${p}, gå gjennom ${c}s program på den offisielle siden, og øv med det koblede Anki-settet.`,
  sv: (c, p) =>
    `Börja med detta gratis tidsbegränsade test för att se svaga ämnen i ${p}, gå igenom ${c}s program på den officiella webbplatsen och öva med det länkade Anki-kortet.`,
};

const ENTRY_OVERRIDES = {
  "naturalisation-suisse-readiness-check": {
    whatIs:
      "La naturalisation ordinaire en Suisse exige des connaissances civiques fédérales en français, mais il n'existe pas de QCM national unique : cantons et communes organisent leurs contrôles locaux.",
    officialFormat:
      "Pas de format fédéral QCM unique — le format dépend du canton et de la commune (entretien, test écrit ou oral). Vérifiez auprès de votre commune.",
  },
  "belgium-wallonie-citoyennete-readiness-check": {
    officialFormat:
      "Pas de QCM wallon unique aujourd'hui — parcours d'intégration, français (souvent vers A2) et dossier communal. Un test fédéral reste une proposition en discussion.",
  },
  "swiss-citizenship-readiness-check": {
    whatIs:
      "Die ordentliche Einbürgerung in der Schweiz verlangt staatskundliches Basiswissen auf Bundesebene; ein einheitlicher bundesweiter MCQ existiert nicht — Kanton und Gemeinde legen das konkrete Format fest.",
    officialFormat:
      "Kein einheitliches bundesweites MCQ-Format — Ablauf und Prüfungsform hängen von Kanton und Gemeinde ab.",
  },
  "naturalizzazione-svizzera-readiness-check": {
    whatIs:
      "La naturalizzazione ordinaria in Svizzera richiede conoscenze civiche federali in italiano, ma non esiste un MCQ nazionale unico: cantone e comune definiscono il controllo locale.",
    officialFormat:
      "Nessun formato MCQ federale unico — formato e colloquio dipendono da cantone e comune.",
  },
  "belgium-flanders-mo-readiness-check": {
    officialFormat:
      "Officieel (test na de cursus): minstens 70 % op de hele test en minstens 80 % op vragen over waarden en normen; standaardtest 41 vragen / tot 120 minuten met 11 sokkelvragen (Reglement MO, vanaf 1 mei 2026).",
  },
  "polish-citizenship-readiness-check": {
    officialFormat:
      "Brak jednolitego urzędowego testu wiedzy obywatelskiej w 2026 — weryfikuj aktualne przepisy i wymogi językowe Państwowej Komisji (PaF B1).",
  },
};

const FR_CIVIQUE = {
  whatIs:
    "L'examen civique est une épreuve obligatoire depuis 2026 pour certaines demandes de naturalisation et de premiers titres de séjour. Il vérifie vos connaissances sur l'histoire, les institutions, les droits et la vie en société en France.",
  officialFormat:
    "40 QCM · 45 min max · 32/40 · attestations sans date limite de validité (vérifiez votre centre).",
  administeredBy:
    "Centres agréés (CCI Paris Île-de-France, France Éducation international) sous cadre ministériel",
  howToPrepare:
    "1) Lire le livret du citoyen et les fiches sur formation-civique.interieur.gouv.fr. 2) Passer les 25 questions gratuites ici pour repérer vos thèmes faibles. 3) Enchaîner des séries chronométrées 40 questions / 45 min. 4) Réviser avec le paquet Anki 200 cartes sur le même Exam Pass.",
  mockAboutIntro:
    "Questions d'entraînement UniPrep2Go inspirées du livret du citoyen — contrôle de préparation indépendant, pas de matériel officiel d'examen.",
  verifyCertifier: VERIFY_CERTIFIER["naturalisation-francaise-readiness-check"],
};

const out = {};

for (const slug of SLUGS) {
  if (slug === "naturalisation-francaise-readiness-check") {
    out[slug] = FR_CIVIQUE;
    continue;
  }
  const faqPath = path.join(faqDir, `${slug}.json`);
  if (!fs.existsSync(faqPath)) {
    console.error(`missing faq ${slug}`);
    process.exit(1);
  }
  const data = JSON.parse(fs.readFileSync(faqPath, "utf8"));
  const locale = data.locale;
  const certifier = VERIFY_CERTIFIER[slug];
  const practiceLabel = data.practiceTestLabel;
  const howFn = HOW_TO_PREPARE[locale];
  if (!howFn) {
    console.error(`no howToPrepare template for ${locale}`);
    process.exit(1);
  }
  const base = {
    whatIs: pickWhatIs(data.examFaqs) ?? data.audience,
    officialFormat: pickFormat(data.examFaqs),
    administeredBy: pickAdmin(data.examFaqs),
    howToPrepare: howFn(certifier, practiceLabel),
    mockAboutIntro: data.questionSourceNote,
    verifyCertifier: certifier,
  };
  out[slug] = { ...base, ...ENTRY_OVERRIDES[slug] };
}

fs.writeFileSync(outPath, `${JSON.stringify(out, null, 2)}\n`);
console.log(`wrote ${outPath} (${Object.keys(out).length} slugs)`);