/**
 * Round 5 PR reviewer fixes: civic-locale-about-seo.json + exam-facts overrides.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");

const ABOUT_PATCH = {
  "ccse-espana-readiness-check": {
    mockAboutIntro:
      "Diagnóstico cronometrado del CCSE para la nacionalidad española — luego repase los temas débiles con el mazo Anki CCSE España de 343 cartas. Examen oficial del Cervantes: 25 preguntas en 5 tareas, 45 minutos, 15 de 25; las erróneas no restan. Esta simulación: 60 preguntas en 45 minutos con el mismo 60 %. El DELE A2 es otro examen.",
    howToPrepare:
      "1) Confirme que necesita el CCSE y el DELE A2 (o las exenciones aplicables). 2) Estudie el manual CCSE oficial del Cervantes y los exámenes de muestra — 25 preguntas / 60 %. 3) Practique Constitución, instituciones, CCAA, cultura/geografía y trámites. 4) Haga esta simulación de 60 preguntas (versión gratuita de 25) con informe por tema. 5) Complete varias series cronometradas oficiales de 25 preguntas antes del día del examen. Use el paquete Anki DELE + CCSE para repetición espaciada.",
  },
  "naturalisation-francaise-readiness-check": {
    mockAboutIntro:
      "Simulateur aligné sur l'examen civique obligatoire depuis le 1ᵉʳ janvier 2026 : 40 questions à choix multiples, 45 minutes maximum, 32 bonnes réponses pour réussir. Commencez par 25 questions gratuites avec rapport par thème.",
    howToPrepare:
      "1) Confirmez que votre dossier passe par l'examen civique écrit (depuis janv. 2026) et quelle preuve de français il faut (souvent B2). 2) Étudiez les institutions de la République, les repères historiques, Marianne/Tricolore/Devise, et droits/devoirs. 3) Passez ce diagnostic de 60 questions / 60 minutes (25 gratuites) pour un score par thème. 4) Enchaînez plusieurs séries de 40 questions / 45 min / 80 %. 5) Gardez-vous prêt pour l'assimilation orale si un entretien figure encore dans votre dossier. Couplez avec le paquet Anki Examen civique (200 cartes).",
  },
  "luxembourg-vivre-ensemble-readiness-check": {
    mockAboutIntro:
      "Même format que l'examen officiel : 40 QCM en français en 60 minutes — 10 sur les droits fondamentaux, 20 sur les institutions de l'État et des communes, 10 sur l'histoire et l'intégration européenne — tirées d'une banque de 168 questions vérifiées avec la Constitution de 2023. Score par module et explication pour chaque mauvaise option. Cible 28/40 (chiffre cité par les sites de préparation ; le règlement n'en publie pas). Le Sproochentest est distinct.",
    howToPrepare:
      "1) Sur Guichet.lu, choisissez examen, cours ou exemption pour votre dossier. 2) Si vous passez l'examen, travaillez d'abord les institutions — la moitié du sujet. 3) Faites cette simulation de 40 questions / 60 minutes (25 gratuites) avec score par module. 4) Renforcez les modules faibles avec la paire Anki Vivre ensemble (239 FR + 239 EN, sous-paquets par module officiel, point clé sur chaque carte), puis visez 32/40+ avant réservation. 5) Gardez le Sproochentest sur la bonne piste parallèle.",
  },
  "belgium-wallonie-citoyennete-readiness-check": {
    mockAboutIntro:
      "Diagnostic chronométré en français sur la citoyenneté wallonne : 60 questions tirées d'une banque de 120. Transparence : la Wallonie n'a pas de QCM civique officiel. Le parcours gratuit (pages lues le 22 nov. 2026) comprend au moins 60 h de formation citoyenneté et au moins 400 h de français, sauf dispense A2. wallonie.be (maj. 23 juill. 2026) : 18 mois à partir de l'ordonnance du titre de séjour, prolongeable. Le site du CRI indique aussi 36 mois sur son schéma — confirmez l'échéance auprès du CRI.",
    howToPrepare:
      "1) Confirmez votre contrat de parcours avec le CRI, dont la formation citoyenneté de 60 h et la dispense A2 le cas échéant. 2) Passez cette simulation de 60 questions (tirées de 120, 25 gratuites) pour repérer les thèmes faibles. 3) Travaillez les lacunes avec le paquet Anki Citoyenneté wallonne (165 cartes). 4) Si un test fédéral est adopté, basculez sur la banque officielle.",
  },
  "naturalisation-suisse-readiness-check": {
    mockAboutIntro:
      "Diagnostic civique fédéral chronométré en français. Pas de QCM national unique en français — confirmez le format de votre canton ; cette page couvre seulement les thèmes fédéraux. Travaillez les ratés avec le paquet Anki français Naturalisation suisse (207 cartes) via l'Exam Pass.",
    howToPrepare:
      "1) Demandez à votre commune comment elle évalue (entretien, écrit, les deux). 2) Maîtrisez les thèmes fédéraux : Conseil fédéral, Parlement, initiative/référendum, histoire, géographie, système social, procédure. 3) Ajoutez les faits cantonaux/communaux. 4) Passez ce contrôle FR gratuit de 60 questions pour le scoring thématique. 5) Entraînez-vous à l'oral si votre commune privilégie l'entretien. Couplez avec le Swiss Citizenship Anki Bundle (DE / FR / IT).",
  },
  "leben-in-deutschland-readiness-check": {
    mockAboutIntro:
      "Zeitgesteuerter Staatsbürgerkunde-Diagnosetest für Einbürgerungstest / Leben in Deutschland. Hinweis zum Format: offizieller BAMF-Test 33 Fragen / 60 Minuten / 17 richtig; dieser Check 60 / 60 / 55 % zur Schwächenthemen-Erkennung. Sprachniveau B1 ist separat.",
    howToPrepare:
      "1) Laden Sie den offiziellen BAMF-Fragenkatalog und die Fragen Ihres Bundeslandes herunter. 2) Üben Sie Verfassung, Geschichte, Gesellschaft und Bundesländer, bis 17/33 sicher sitzen. 3) Bereiten Sie den B1-Deutschnachweis parallel vor. 4) Nutzen Sie diesen 60-Fragen-/60-Minuten-Check (gratis 25 Fragen) für Themenergebnisse. 5) Absolvieren Sie mehrere offizielle 33-Fragen-Sätze unter Zeitdruck. Ergänzen Sie mit dem Citizenship-&-Naturalization-Anki-Bündel.",
  },
  "swiss-citizenship-readiness-check": {
    mockAboutIntro:
      "Zeitgesteuerter Diagnosetest zur föderalen Staatskunde für die ordentliche Einbürgerung. In der Schweiz gibt es keinen bundesweiten Wissens-MCQ; Kanton und Gemeinde legen die echte Prüfung fest — diese Seite deckt nur Bundesthemen ab. Schwächen mit dem deutschen Anki-Deck Einbürgerung Schweiz (207 Karten) im Exam Pass nacharbeiten.",
    howToPrepare:
      "1) Fragen Sie Ihre Gemeinde genau, wie sie prüft (Gespräch, Schrift, beides). 2) Beherrschen Sie Bundesthemen: Bundesrat, Parlament, Volksinitiative/Referendum, Geschichte, Geografie, Sozialsystem, Verfahren. 3) Ergänzen Sie Kantons-/Gemeindefakten (Hauptort, Exekutive, lokale Rechte). 4) Machen Sie diesen 60-Fragen-DE-Check (gratis 25 Fragen) für föderales Themen-Scoring. 5) Üben Sie lautes Beantworten im Gesprächsstil Ihrer Gemeinde. Kombinieren Sie mit dem Swiss Citizenship Anki Bundle (DE / FR / IT).",
  },
  "belgium-flanders-mo-readiness-check": {
    mockAboutIntro:
      "Nederstalige, getimede diagnostiek voor maatschappelijke oriëntatie in Vlaanderen, samengesteld uit 300 unieke items over instellingen, geschiedenis/EU, rechten en dagelijks leven. Eerlijkheid: geen landelijke Belgische naturalisatie-MCQ zoals BAMF/Life in the UK — officiële AgII-standaardtest is 41 digitale MCQ / 120 minuten na de cursus van ~60 uur (test 60 % + proces 40 %). Gebruik deze pagina voor MO-thema's; bevestig AgII/gemeente-regels voor uw dossier.",
    howToPrepare:
      "1) Meld u aan voor het juiste Vlaamse inburgerings- en MO-traject. 2) Geef prioriteit aan Nederlands (NT2) en MO-cursusvereisten uit uw contract. 3) Bouw kennis op over Belgische/Vlaamse instellingen, rechten, geschiedenis, EU en dagelijks leven. 4) Gebruik deze 60-vragen-check (25 gratis) om zwakke domeinen te zien. 5) Schakel over naar een federaal officiële bank als die wordt ingevoerd. Combineer NT2 met het live Nederlandse A2-inburgerings-Anki-deck; oefen MO-civics met het 300-kaarten Flanders MO-Anki-deck na deze gratis check.",
  },
  "naturalizzazione-svizzera-readiness-check": {
    mockAboutIntro:
      "Diagnostica civica federale a tempo in italiano. Nessun MCQ nazionale unico in italiano — confermate il formato del cantone; questa pagina copre solo i temi federali. Ripassate i punti deboli con il mazzo Anki Naturalizzazione svizzera (207 carte) nell'Exam Pass.",
    howToPrepare:
      "1) Chiedete al Comune come valuta (colloquio, scritto, entrambi). 2) Padroneggiate i temi federali: Consiglio federale, Parlamento, iniziativa/referendum, storia, geografia, sistema sociale, procedura. 3) Aggiungete i fatti cantonali/comunali. 4) Fate questo controllo IT gratuito da 60 domande per lo scoring tematico. 5) Allenatevi all'orale se il Comune privilegia il colloquio. Abbinate allo Swiss Citizenship Anki Bundle (DE / FR / IT).",
  },
  "portugal-nacionalidade-readiness-check": {
    officialFormat:
      "NOVO / PENDENTE: o formato oficial do teste cívico de nacionalidade ainda não está publicado de forma estável (número de perguntas, tempo, nota de corte). Simulacro UniPrep2Go: 60 perguntas / 45 min / 70 % — apenas diagnóstico.",
    mockAboutIntro:
      "Diagnóstico cívico cronometrado para o requisito de conhecimento da nacionalidade de 2026. O formato oficial do exame ainda aguardava regulamentação de execução — trate isto como prática temática, não como prova oficial do IRN. A língua A2 é separada (a isenção CPLP de língua não dispensa os conhecimentos cívicos).",
    howToPrepare:
      "1) Verifique se o teste cívico é exigido na data da sua candidatura e que isenções se aplicam. 2) Mantenha o CIPLE A2 (ou escolaridade em português) no prazo — a língua continua a ser um gargalo. 3) Estude os cinco temas cívicos: Estado/direitos, nacionalidade/participação, história/geografia/UE, sociedade/serviços. 4) Use este teste especulativo de 60 perguntas (25 gratuitas) para ver domínios fracos. 5) Mude para o banco oficial quando a Justiça o publicar. Reforce com o baralho Anki Portugal Nacionalidade.",
  },
  "czech-citizenship-readiness-check": {
    mockAboutIntro:
      "Časovaná diagnostika v češtině pro témata reálií občanství — pak opravte slabá témata propojeným živým balíčkem Anki. Formát: oficiální zkouška z reálií je 30 otázek / 30 minut / 60 % z publikované databanky NPI; tento test je 60 / 45 / 70 %. Upřednostněte tento bezplatný časovaný test + oficiální modelový test před třetístrannými „100+ AI“ bankami bez formátu NPI. Trvalý pobyt obvykle vyžaduje jazyk (A2), ne reálie.",
    howToPrepare:
      "1) Ověřte, zda potřebujete reálie (občanství), nebo jen jazyk (často A2 pro trvalý pobyt). 2) Prostudujte oficiální databanku NPI (~300 položek) — jedna živá otázka z každého tématu. 3) Procvičujte instituce (Poslanecká sněmovna 200/81, prezident, Czech POINT, Úřad práce, tísňová čísla, Schengen, koruna ne euro). 4) Absolvujte tento 60otázkový test (25 zdarma) pro hodnocení podle témat a opravte slabá místa. 5) Před registrací udělejte časovaný model NPI (30 otázek / 30 minut). Slabá témata doplňte balíčkem Anki České občanství; pro jazyk Czech CCE Anki.",
  },
  "polish-citizenship-readiness-check": {
    mockAboutIntro:
      "Polska dziś nie wymaga testu wiedzy obywatelskiej w formie MCQ. Ten polskojęzyczny test na czas ćwiczy proponowane tematy civic, podczas gdy PaF B1 pozostaje żywą barierą egzaminacyjną.",
    howToPrepare:
      "Scenariusz A (obecne przepisy): priorytet PaF B1 — przypadki, aspekt, pismo formalne, próby na czas, mowa. Scenariusz B (na przyszłość): podnieś język w kierunku B2, poznaj Konstytucję 1997 i kluczowe instytucje państwa, śledź wiadomości Sejm/prezydenta, odpowiadaj na pytanie „Dlaczego Polska?” na głos i rób ten 60-pytaniowy test (25 gratis), by zobaczyć słabe dziedziny. Uzupełnij talią Anki Polskie obywatelstwo oraz Polski Certyfikat dla języka.",
  },
  "denmark-indfoedsretsproeven-readiness-check": {
    mockAboutIntro:
      "Tidsstyret dansk videnstest-diagnosticering for Indfødsretsprøven. Formatnote: officiel prøve er 45 spørgsmål / 45 minutter / 80 % plus ≥4/5 værdier; denne check er 60 / 45 / 70 % uden den dobbelte gate. Sprog (Prøve i Dansk) er separat.",
    howToPrepare:
      "1) Bekræft, at du skal til Indfødsretsprøven (ikke kun sprogbevis). 2) Studer officielle prøvesæt og den dobbelte værdigate — samlet bestå er ikke nok, hvis værdierne fejler. 3) Øv Folketing, monarki vs. regering, velfærd, helligdage og geografi/EU. 4) Tag denne 60-spørgsmåls-test (25 gratis) og reparer svage områder. 5) Sid et 45-spørgsmåls sæt i officiel tid før tilmelding. Brug Anki-sættet Indfødsretsprøven på svage emner.",
  },
  "finland-kansalaisuuskoe-readiness-check": {
    mockAboutIntro:
      "Suomenkielinen ajoitettu harjoitustesti Suomen uuteen kansalaisuuskokeeseen (hakemukset 1.3.2027 alkaen, hakijat 18–64-v.). Jokainen kierros arpoo 60 kysymystä 120:n pankista: valtio ja demokratia, historia ja EU, oikeudet sekä palvelut ja arki — pidempi kuin monet ilmaiset 15–20 kysymyksen testit. Parina 120 kortin Anki-paketti samasta pankista. Vahvista lopullinen Migri-muoto, kun Helsingin yliopiston oppimateriaali julkaistaan — itsenäinen harjoitus, ei Maahanmuuttoviraston materiaalia.",
    howToPrepare:
      "1) Tarkista, koskeeko hakemuspäiväsi sääntöä 1.3.2027 ja mahdolliset vapautukset. 2) Seuraa migri.fi:stä HY-oppimateriaalia ja opiskele se ensin. 3) Rakenna osaamista eduskunnasta, hallituksesta, oikeuksista, tasa-arvosta, historiasta, EU-jäsenyydestä (1995) ja palveluista (Kela, poliisi, työvoimapalvelut). 4) Tee tämä 60 kysymyksen testi (25 ilmaiseksi) ja korjaa heikot aiheet. 5) Harjoittele linkitetyllä 120 kortin suomenkielisellä Anki-paketilla (sama pankki). 6) Kun viralliset näytekysymykset julkaistaan, priorisoi Migriä.",
  },
  "norway-statsborgerproven-readiness-check": {
    mockAboutIntro:
      "Tidsbegrenset norsk samfunnskunnskapsdiagnostikk. Formatnote: offisiell Statsborgerprøven er 36 spørsmål / 60 minutter / 24/32; denne testen er 60 / 45 / 70 %. B1-norsk er et separat krav.",
    howToPrepare:
      "1) Bekreft at du trenger Statsborgerprøven for UDI-løpet ditt. 2) Studer offisielle prøver og regelen 32 tellende / 75 %. 3) Øv Storting, regjering, rettigheter, historie, EØS/Schengen og tjenester. 4) Ta denne 60-spørsmåls-testen (25 gratis) og reparer svake temaer. 5) Gjennomfør et 36-spørsmåls / 60-minutters sett før eksamen. Bruk Anki-settet Statsborgerprøven.",
  },
  "sweden-medborgarskapsprov-readiness-check": {
    mockAboutIntro:
      "Tidsstyrt svenskt samhällskunskapsprov för den nya Medborgarskapsprov-vägen. Bekräfta aktuellt UHR/Migrationsverket-format före provdagen — denna sida är oberoende tematräning, inte ett officiellt prov.",
    howToPrepare:
      "1) Verifiera om Medborgarskapsprov krävs för ditt ansökningsdatum — förslag kan ändras. 2) Håll språk- och bosättningsunderlag aktuella enligt dagens regler. 3) Bygg kunskap om Riksdag, regering, rättigheter, historia, EU/nordiskt sammanhang och tjänster på svenska. 4) Använd detta spekulativa 60-frågors test (25 gratis) för svaga ämnen. 5) När ett officiellt provbank publiceras, byt till det formatet. Använd Anki-kortet Medborgarskapsprov på svaga teman.",
  },
};

const aboutPath = path.join(root, "src/data/civic-locale-about-seo.json");
const about = JSON.parse(fs.readFileSync(aboutPath, "utf8"));
for (const [slug, patch] of Object.entries(ABOUT_PATCH)) {
  about[slug] = { ...about[slug], ...patch };
}
fs.writeFileSync(aboutPath, `${JSON.stringify(about, null, 2)}\n`);

const FACTS_PATCH = {
  "naturalisation-francaise": {
    fr: {
      exam_facts: {
        exam_name: "Examen civique (France)",
        administered_by:
          "Centres agréés (CCI Paris Île-de-France, France Éducation international) sous cadre ministériel",
        delivery:
          "40 questions à choix multiples en français sur support numérique, 45 minutes maximum, 32 bonnes réponses sur 40 requises (80 %)",
      },
      domain_weights: [
        {
          domain: "Naturalisation par décret (4 domaines — F39426)",
          weight:
            "1) Grands repères histoire · 2) Principes, symboles et institutions · 3) Exercice de la citoyenneté · 4) France en Europe et dans le monde",
        },
        {
          domain: "Première carte pluriannuelle / de résident (5 thèmes — F39530)",
          weight:
            "Principes et valeurs · Droits et devoirs · Histoire, géo et culture · Système institutionnel · Vivre dans la société française",
        },
        {
          domain: "Format d'épreuve (les deux parcours)",
          weight: "40 QCM · 45 min max · 32 bonnes réponses (80 %)",
        },
      ],
      high_yield_facts: [
        "L'examen civique n'est pas un examen de langue : DELF, DALF, TCF, TEF et preuves B1/B2 restent distinctes.",
        "Naturalisation par décret : programme en 4 domaines sur service-public.gouv.fr/F39426. Première carte pluriannuelle ou de résident : mêmes 40/32/45 avec 5 thèmes sur F39530.",
        "Le français requis pour la naturalisation par décret est en principe B2 — vérifiez les exceptions sur Service Public.",
        "UniPrep2Go propose des questions d'entraînement originales, pas les sujets officiels des centres agréés.",
      ],
      candidate_qa: [
        {
          q: "Le DELF remplace-t-il l'examen civique ?",
          a: "Non. Le DELF/DALF/TCF attestent le niveau de langue. L'examen civique vérifie les connaissances sur l'histoire, les institutions et la vie en société.",
        },
        {
          q: "Où vérifier le format officiel ?",
          a: "Service Public F39426 (naturalisation) et F39530 (titre de séjour) : 40 QCM, 45 min, 32 bonnes réponses. Formation officielle : formation-civique.interieur.gouv.fr.",
        },
      ],
    },
  },
  "czech-citizenship": {
    cs: {
      domain_weights: [
        {
          domain: "Občanský základ (základy občanství)",
          weight: "16 z 30 témat ve skutečné zkoušce",
        },
        {
          domain: "Geografie České republiky",
          weight: "7 z 30 témat",
        },
        {
          domain: "Historie a kultura",
          weight: "7 z 30 témat",
        },
      ],
      candidate_qa: [
        {
          q: "Kolik otázek má oficiální zkouška z reálií?",
          a: "30 otázek s výběrem odpovědi za 30 minut, úspěch 60 % (18/30), jedna otázka z každého z 30 oficiálních témat.",
        },
        {
          q: "Potřebuji reálie k trvalému pobytu?",
          a: "Obvykle ne. Trvalý pobyt typicky vyžaduje jazyk (často A2). Občanství obvykle vyžaduje B1 jazyk a reálie — ověřte výjimky na oficiálních stránkách MV ČR.",
        },
        {
          q: "Je kontrola UniPrep2Go oficiální zkouškou?",
          a: "Ne. Nezávislá diagnostika 60 otázek / 45 minut / 70 %. Pro shodu s formátem použijte oficiální interaktivní modelový test a databanku NPI.",
        },
      ],
    },
  },
  "finland-kansalaisuuskoe": {
    fi: {
      high_yield_facts: [
        "Kansalaisuuslaki (SäädK 552/2026) astuu voimaan 1.1.2027; kansalaisuuskoe koskee hakemuksia, jotka jätetään 1.3.2027 alkaen.",
        "Siirtymä: hakemukset 28.2.2027 mennessä käsitellään vanhojen sääntöjen mukaan — tarkista hakemuspäivä migri.fi-sivuilta.",
        "Koskee 18–64-vuotiaita hakijoita; alle 18-v. ja 65+ ovat testin ulkopuolella.",
        "Migri järjestää kokeen; Helsingin yliopisto kirjoittaa oppimateriaalin ja kysymykset — julkaisu noin 2026–2027 vaihteessa, ensimmäiset suoritukset noin maaliskuussa 2027.",
        "Koe suomeksi tai ruotsiksi — ei englanniksi. Digitaalinen monivalinta seitsemässä suunnitellussa paikassa (pääkaupunkiseutu, Tampere, Turku, Oulu, Vaasa, Kuopio, Rovaniemi).",
        "Vapautukset: suomen- tai ruotsinkielinen ylioppilastutkinto, Suomessa suoritettu korkeakoulututkinto suomeksi/ruotsiksi tai erittäin painavat syyt.",
        "UniPrep2Go: 60 kysymystä / 45 min / 70 % — ilmainen 25 kysymyksen aloitus — 120 kysymyksen pankista (30 per teema) sekä 120 kortin Anki-paketti samasta pankista.",
      ],
      candidate_qa: [
        {
          q: "Milloin kansalaisuuskoe alkaa?",
          a: "Hakemuksille 1.3.2027 alkaen, ellei vapautusta ole. Laki voimaan 1.1.2027.",
        },
        {
          q: "Onko virallista ilmaista kysymäpankkia?",
          a: "Ei vielä täyttä julkista ajoitettua pankkia — seuraa migri.fi ja HY-oppimateriaaleja.",
        },
        {
          q: "Mikä on läpäisyraja?",
          a: "Muutettu laki: läpäisy useimpien oikein; hallituksen esityksissä noin 70 % — vahvista migri.fi.",
        },
        {
          q: "Myykö UniPrep2Go Anki-paketin?",
          a: "Kyllä — 120 kortin suomenkielinen paketti samasta pankista kuin /mock-exams/finland-kansalaisuuskoe-readiness-check. Itsenäinen harjoitus — ei Migri-materiaalia.",
        },
      ],
    },
  },
  "luxembourg-vivre-ensemble": {
    fr: {
      high_yield_facts: [
        "Vivre ensemble voidaan täyttää joko 40 kysymyksen tunnin kokeella tai 24 tunnin hyväksytyllä kurssilla — molemmat antavat saman sertifikaatin.",
        "Vuoden 2017 asetus määrää tunnin ja neljä kieltä; virallista läpäisyrajaa ei ole julkaistu (valmennussivustot mainitsevat usein 28/40).",
        "Sproochentest (luxemburg) on erillinen kansalaisuusvaatimus — älä sekoita Vivre ensembleen.",
        "Viralliset teemat: perusoikeudet, valtio-/kunnallislaitokset, Luxemburgin historia ja Euroopan integraatio.",
        "Ilmoittautuminen kurssille tai kokeelle yleensä SFA:n kautta — vahvista ajankohdat virallisilta sivuilta.",
        "CAI-kurssisertifikaatti tai kansalaissopimuksen 6 h Luxemburg-moduuli vapauttaa vain kurssin historian moduulista (18 h / 24 h) — ei kokeesta, jossa kaikki 40 kysymystä lasketaan.",
        "UniPrep2Go:n ranskankielinen simulaatio: 40 kysymystä (25 ilmaiseksi), 60 min, jako 10/20/10, pisteytys moduuleittain — itsenäinen harjoitus.",
      ],
    },
  },
};

// Fix Luxembourg HY facts - should be French not Finnish! I made an error mixing FI into LU. Correct below.
FACTS_PATCH["luxembourg-vivre-ensemble"].fr.high_yield_facts = [
  "Vous pouvez satisfaire Vivre ensemble en réussissant l'examen de 40 questions ou en complétant le cours reconnu de 24 heures — le même type de certificat.",
  "Le règlement grand-ducal du 7 avril 2017 fixe 1 heure et quatre langues ; aucune note de passage officielle (28/40 souvent cité).",
  "Le Sproochentest (luxembourgeois) est une exigence distincte de la nationalité.",
  "Les thèmes officiels couvrent droits fondamentaux, institutions étatiques/communales, histoire du Grand-Duché et intégration européenne.",
  "L'inscription au cours ou à l'examen passe en général par le SFA — confirmez dates et centres sur les pages officielles.",
  "Un certificat de cours CAI ou le module Luxembourg de 6 h du pacte citoyen dispense seulement du module histoire du cours (18 h au lieu de 24 h), pas de l'examen où les 40 questions comptent.",
  "La simulation UniPrep2Go reprend le format officiel — 40 questions (25 gratuites), 60 minutes, répartition 10/20/10, score par module — pratique indépendante.",
];

for (const swissKey of ["naturalisation-suisse", "swiss-citizenship", "naturalizzazione-svizzera"]) {
  const locale = swissKey === "swiss-citizenship" ? "de" : swissKey === "naturalizzazione-svizzera" ? "it" : "fr";
  const hyDe =
    swissKey === "swiss-citizenship"
      ? [
          "Föderale Staatskunde ist getrennt vom fide-/Aufenthalts-Sprachnachweis.",
          "Kanton und Gemeinde können lokale Fragen oder Gespräche hinzufügen — bei Ihrer Gemeinde nachfragen.",
          "UniPrep2Go bietet deutsche, französische und italienische Bundes-Checks sowie ein dreisprachiges Anki-Bündel.",
          "Sprachdecks (Französisch/Deutsch) helfen beim Wortschatz, ersetzen aber keine Staatskunde.",
        ]
      : swissKey === "naturalizzazione-svizzera"
        ? [
            "La Staatskunde federale è separata dalle prove linguistiche fide / residenza.",
            "Cantone e comune possono aggiungere domande o colloqui locali — verificare presso il comune.",
            "UniPrep2Go offre controlli federali DE/FR/IT e un bundle Anki in tre lingue.",
            "I mazzi lingua non sostituiscono la Staatskunde svizzera.",
          ]
        : [
            "La Staatskunde fédérale est distincte des preuves de langue fide / séjour.",
            "Le canton et la commune peuvent ajouter des questions ou entretiens locaux — vérifiez auprès de votre commune.",
            "UniPrep2Go propose des contrôles fédéraux DE/FR/IT et un bundle Anki trilingue.",
            "Les decks de langue ne remplacent pas la Staatskunde suisse.",
          ];
  FACTS_PATCH[swissKey] = {
    [locale]: {
      high_yield_facts: hyDe,
    },
  };
}

const factsPath = path.join(root, "src/data/civic-locale-exam-facts-overrides.json");
const facts = JSON.parse(fs.readFileSync(factsPath, "utf8"));
for (const [key, locales] of Object.entries(FACTS_PATCH)) {
  facts[key] = facts[key] ?? {};
  for (const [loc, patch] of Object.entries(locales)) {
    facts[key][loc] = { ...facts[key][loc], ...patch };
  }
}
fs.writeFileSync(factsPath, `${JSON.stringify(facts, null, 2)}\n`);
console.log("patched about-seo and exam-facts overrides");