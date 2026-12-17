import type { MockRunnerUiLocale } from "./runner-ui-locale-types";
import { localeCopyOrEn } from "./locale-copy-fallback";

export type CivicAboutBlockLabels = {
  whatIsHeading: (examName: string) => string;
  labelAdministeredBy: string;
  labelOfficialSite: string;
  labelOfficialFormat: string;
  labelOfficialResources: string;
  headingWhoFor: string;
  headingHowToPrepare: string;
  howToPrepareVerifyLead: (certifier: string) => string;
  labelBuiltFor: string;
  labelTopicsOnTest: string;
  labelPlannedTopicsOnTest: string;
  statTimedMcq: (questionCount: number) => string;
  statPacingMinutes: (durationMinutes: number) => string;
  statReadinessTarget: (passPercent: number) => string;
  statFullAnswerReview: string;
  statNotifyWhenLaunch: string;
  headingAboutFreePractice: (practiceTestLabel: string) => string;
  headingAboutPlannedPractice: (practiceTestLabel: string) => string;
  deckWaitlistLink: (deckName: string) => string;
  deckIncludedLink: (deckName: string) => string;
  headingOfficialFacts: (examName: string) => string;
  leadOfficialFacts: string;
  howToPrepareLive: (certifier: string, practiceLabel: string) => string;
  deckDownloadNote: string;
};

const EN: CivicAboutBlockLabels = {
  whatIsHeading: (examName) => `What is the ${examName} exam?`,
  labelAdministeredBy: "Administered by:",
  labelOfficialSite: "official site ↗",
  labelOfficialFormat: "Official format:",
  labelOfficialResources: "Official resources:",
  headingWhoFor: "Who this exam is for",
  headingHowToPrepare: "How to prepare",
  howToPrepareVerifyLead: (certifier) =>
    `Confirm current fees, eligibility, and scheduling with ${certifier} before you book the real exam.`,
  labelBuiltFor: "Built for:",
  labelTopicsOnTest: "Topics on this practice test:",
  labelPlannedTopicsOnTest: "Planned topics on this practice test:",
  statTimedMcq: (n) => `${n} timed multiple-choice questions`,
  statPacingMinutes: (m) => `${m}-minute pacing target`,
  statReadinessTarget: (p) => `UniPrep2Go readiness target: ${p}% with topic breakdown`,
  statFullAnswerReview: "Full answer review after you submit",
  statNotifyWhenLaunch: "Notify when the bank launches",
  headingAboutFreePractice: (label) => `About this free ${label}`,
  headingAboutPlannedPractice: (label) => `About the planned free ${label}`,
  deckWaitlistLink: (name) => `Join the ${name} Anki waitlist`,
  deckIncludedLink: (name) => `Exam Pass includes the ${name} Anki deck — see product page`,
  headingOfficialFacts: (examName) => `Official ${examName} facts`,
  leadOfficialFacts:
    "Structure and domain weights candidates verify against the certifying body before exam day.",
  howToPrepareLive: (certifier, practiceLabel) =>
    `Start with this free timed diagnostic to see which ${practiceLabel} domains are weak, then review the published ${certifier} outline on the official site and drill missed topics with the linked Anki deck before exam day.`,
  deckDownloadNote:
    "When this exam includes an Anki deck, the same Exam Pass delivers the .apkg download.",
};

const FR: CivicAboutBlockLabels = {
  whatIsHeading: (examName) =>
    examName === "examen civique"
      ? "Qu'est-ce que l'examen civique ?"
      : `Qu'est-ce que l'examen ${examName} ?`,
  labelAdministeredBy: "Organisé par :",
  labelOfficialSite: "site officiel ↗",
  labelOfficialFormat: "Format officiel :",
  labelOfficialResources: "Ressources officielles :",
  headingWhoFor: "À qui s'adresse cet examen",
  headingHowToPrepare: "Comment se préparer",
  howToPrepareVerifyLead: (certifier) =>
    `Vérifiez frais, éligibilité et inscription auprès de ${certifier} avant de réserver l'examen réel.`,
  labelBuiltFor: "Public visé :",
  labelTopicsOnTest: "Thèmes de ce test d'entraînement :",
  labelPlannedTopicsOnTest: "Thèmes prévus sur ce test :",
  statTimedMcq: (n) => `${n} questions à choix multiples chronométrées`,
  statPacingMinutes: (m) => `Objectif de rythme : ${m} minutes`,
  statReadinessTarget: (p) => `Objectif UniPrep2Go : ${p} % avec rapport par thème`,
  statFullAnswerReview: "Revue complète des réponses après envoi",
  statNotifyWhenLaunch: "Être averti au lancement de la banque",
  headingAboutFreePractice: (label) => `À propos de ce ${label} gratuit`,
  headingAboutPlannedPractice: (label) => `À propos du ${label} gratuit prévu`,
  deckWaitlistLink: (name) => `Liste d'attente du paquet Anki « ${name} »`,
  deckIncludedLink: (name) => `L'Exam Pass inclut le paquet Anki « ${name} » — voir la fiche produit`,
  headingOfficialFacts: (examName) => `Faits officiels : ${examName}`,
  leadOfficialFacts:
    "Structure et poids des domaines à confirmer auprès de l'organisme certificateur avant le jour J.",
  howToPrepareLive: (certifier, practiceLabel) =>
    `Commencez par ce diagnostic gratuit chronométré pour repérer vos thèmes faibles sur ${practiceLabel}, puis relisez le programme publié par ${certifier} sur le site officiel et travaillez les lacunes avec le paquet Anki lié avant l'examen.`,
  deckDownloadNote:
    "Si un paquet Anki est inclus, le même Exam Pass permet le téléchargement .apkg.",
};

const ES: CivicAboutBlockLabels = {
  whatIsHeading: (examName) => `¿Qué es el examen ${examName}?`,
  labelAdministeredBy: "Organiza:",
  labelOfficialSite: "sitio oficial ↗",
  labelOfficialFormat: "Formato oficial:",
  labelOfficialResources: "Recursos oficiales:",
  headingWhoFor: "A quién va dirigido",
  headingHowToPrepare: "Cómo prepararse",
  howToPrepareVerifyLead: (certifier) =>
    `Confirme tasas, requisitos y fechas con ${certifier} antes de reservar el examen real.`,
  labelBuiltFor: "Dirigido a:",
  labelTopicsOnTest: "Temas de este simulacro:",
  labelPlannedTopicsOnTest: "Temas previstos en este simulacro:",
  statTimedMcq: (n) => `${n} preguntas tipo test cronometradas`,
  statPacingMinutes: (m) => `Ritmo objetivo: ${m} minutos`,
  statReadinessTarget: (p) => `Objetivo UniPrep2Go: ${p} % con informe por tema`,
  statFullAnswerReview: "Revisión completa de respuestas al enviar",
  statNotifyWhenLaunch: "Avisarme cuando esté la batería",
  headingAboutFreePractice: (label) => `Sobre esta prueba gratuita: ${label}`,
  headingAboutPlannedPractice: (label) => `Sobre el ${label} gratuito previsto`,
  deckWaitlistLink: (name) => `Lista de espera del mazo Anki « ${name} »`,
  deckIncludedLink: (name) => `El Exam Pass incluye el mazo Anki « ${name} » — ver producto`,
  headingOfficialFacts: (examName) => `Datos oficiales: ${examName}`,
  leadOfficialFacts:
    "Estructura y pesos temáticos que conviene verificar con el organismo certificador antes del día del examen.",
  howToPrepareLive: (certifier, practiceLabel) =>
    `Empiece con este diagnóstico gratuito cronometrado para ver temas débiles en ${practiceLabel}, revise el programa de ${certifier} en el sitio oficial y repase con el mazo Anki vinculado antes del examen.`,
  deckDownloadNote:
    "Si el simulacro incluye un mazo Anki, el mismo Exam Pass permite descargar el .apkg.",
};

const DE: CivicAboutBlockLabels = {
  whatIsHeading: (examName) => `Was ist die Prüfung ${examName}?`,
  labelAdministeredBy: "Durchgeführt von:",
  labelOfficialSite: "offizielle Website ↗",
  labelOfficialFormat: "Offizielles Format:",
  labelOfficialResources: "Offizielle Quellen:",
  headingWhoFor: "Für wen diese Prüfung ist",
  headingHowToPrepare: "So bereiten Sie sich vor",
  howToPrepareVerifyLead: (certifier) =>
    `Prüfen Sie Gebühren, Zulassung und Termine bei ${certifier}, bevor Sie die echte Prüfung buchen.`,
  labelBuiltFor: "Zielgruppe:",
  labelTopicsOnTest: "Themen dieser Übungssimulation:",
  labelPlannedTopicsOnTest: "Geplante Themen dieser Übung:",
  statTimedMcq: (n) => `${n} zeitgesteuerte Multiple-Choice-Fragen`,
  statPacingMinutes: (m) => `Zeitziel: ${m} Minuten`,
  statReadinessTarget: (p) => `UniPrep2Go-Ziel: ${p} % mit Themenauswertung`,
  statFullAnswerReview: "Vollständige Antwortauswertung nach Abgabe",
  statNotifyWhenLaunch: "Benachrichtigung bei Bank-Start",
  headingAboutFreePractice: (label) => `Über diesen kostenlosen ${label}`,
  headingAboutPlannedPractice: (label) => `Über den geplanten kostenlosen ${label}`,
  deckWaitlistLink: (name) => `Warteliste für Anki-Deck « ${name} »`,
  deckIncludedLink: (name) => `Exam Pass enthält Anki-Deck « ${name} » — Produktseite`,
  headingOfficialFacts: (examName) => `Offizielle Fakten: ${examName}`,
  leadOfficialFacts:
    "Aufbau und Themengewichte vor dem Prüfungstag beim Zertifizierer prüfen.",
  howToPrepareLive: (certifier, practiceLabel) =>
    `Starten Sie mit diesem kostenlosen Diagnosetest, um schwache Bereiche bei ${practiceLabel} zu erkennen, nutzen Sie dann den veröffentlichten Rahmen von ${certifier} auf der offiziellen Seite und schließen Sie Lücken mit dem verknüpften Anki-Deck.`,
  deckDownloadNote:
    "Wenn ein Anki-Deck enthalten ist, liefert derselbe Exam Pass den .apkg-Download.",
};

const NL: CivicAboutBlockLabels = {
  whatIsHeading: (examName) => `Wat is het examen ${examName}?`,
  labelAdministeredBy: "Uitgevoerd door:",
  labelOfficialSite: "officiële site ↗",
  labelOfficialFormat: "Officieel format:",
  labelOfficialResources: "Officiële bronnen:",
  headingWhoFor: "Voor wie dit examen is",
  headingHowToPrepare: "Zo bereid je je voor",
  howToPrepareVerifyLead: (certifier) =>
    `Controleer kosten, voorwaarden en planning bij ${certifier} voordat je het echte examen boekt.`,
  labelBuiltFor: "Bedoeld voor:",
  labelTopicsOnTest: "Onderwerpen op deze oefentest:",
  labelPlannedTopicsOnTest: "Geplande onderwerpen op deze test:",
  statTimedMcq: (n) => `${n} meerkeuzevragen met tijdslimiet`,
  statPacingMinutes: (m) => `Tempodoel: ${m} minuten`,
  statReadinessTarget: (p) => `UniPrep2Go-doel: ${p} % met themarapport`,
  statFullAnswerReview: "Volledige antwoordcontrole na inzenden",
  statNotifyWhenLaunch: "Melding wanneer de bank live gaat",
  headingAboutFreePractice: (label) => `Over deze gratis ${label}`,
  headingAboutPlannedPractice: (label) => `Over de geplande gratis ${label}`,
  deckWaitlistLink: (name) => `Wachtlijst Anki-deck « ${name} »`,
  deckIncludedLink: (name) => `Exam Pass bevat Anki-deck « ${name} » — productpagina`,
  headingOfficialFacts: (examName) => `Officiële feiten: ${examName}`,
  leadOfficialFacts:
    "Structuur en domeingewichten controleren bij de certificerende instantie vóór de examendag.",
  howToPrepareLive: (certifier, practiceLabel) =>
    `Begin met deze gratis getimede oefendiagnose voor zwakke domeinen bij ${practiceLabel}, bekijk daarna het programma van ${certifier} op de officiële site en oefen gemiste onderwerpen met het gekoppelde Anki-deck.`,
  deckDownloadNote:
    "Als een Anki-deck is inbegrepen, levert dezelfde Exam Pass de .apkg-download.",
};

const IT: CivicAboutBlockLabels = {
  whatIsHeading: (examName) => `Che cos'è l'esame ${examName}?`,
  labelAdministeredBy: "Gestito da:",
  labelOfficialSite: "sito ufficiale ↗",
  labelOfficialFormat: "Formato ufficiale dell'esame:",
  labelOfficialResources: "Risorse ufficiali:",
  headingWhoFor: "A chi è rivolto l'esame",
  headingHowToPrepare: "Come prepararsi",
  howToPrepareVerifyLead: (certifier) =>
    `Verifica costi, requisiti e date con ${certifier} prima di prenotare l'esame reale.`,
  labelBuiltFor: "Pensato per:",
  labelTopicsOnTest: "Argomenti di questa simulazione:",
  labelPlannedTopicsOnTest: "Argomenti previsti in questa simulazione:",
  statTimedMcq: (n) => `${n} domande a scelta multipla a tempo`,
  statPacingMinutes: (m) => `Ritmo obiettivo: ${m} minuti`,
  statReadinessTarget: (p) => `Obiettivo UniPrep2Go: ${p} % con report per tema`,
  statFullAnswerReview: "Revisione completa delle risposte dopo l'invio",
  statNotifyWhenLaunch: "Avvisami al lancio della banca",
  headingAboutFreePractice: (label) => `Informazioni su questo ${label} gratuito`,
  headingAboutPlannedPractice: (label) => `Informazioni sul ${label} gratuito previsto`,
  deckWaitlistLink: (name) => `Lista d'attesa mazzo Anki « ${name} »`,
  deckIncludedLink: (name) => `L'Exam Pass include il mazzo Anki « ${name} » — scheda prodotto`,
  headingOfficialFacts: (examName) => `Dati ufficiali: ${examName}`,
  leadOfficialFacts:
    "Struttura e pesi dei domini da verificare con l'ente certificatore prima del giorno d'esame.",
  howToPrepareLive: (certifier, practiceLabel) =>
    `Inizia con questa diagnostica gratuita a tempo per individuare temi deboli in ${practiceLabel}, poi rivedi il programma di ${certifier} sul sito ufficiale e ripassa con il mazzo Anki collegato.`,
  deckDownloadNote:
    "Se è incluso un mazzo Anki, lo stesso Exam Pass consente il download .apkg.",
};

const PT: CivicAboutBlockLabels = {
  whatIsHeading: (examName) => `O que é o exame ${examName}?`,
  labelAdministeredBy: "Organizado por:",
  labelOfficialSite: "site oficial ↗",
  labelOfficialFormat: "Formato oficial:",
  labelOfficialResources: "Recursos oficiais:",
  headingWhoFor: "Para quem é este exame",
  headingHowToPrepare: "Como preparar",
  howToPrepareVerifyLead: (certifier) =>
    `Confirme taxas, elegibilidade e marcações com ${certifier} antes de reservar o exame real.`,
  labelBuiltFor: "Destinado a:",
  labelTopicsOnTest: "Temas deste simulacro:",
  labelPlannedTopicsOnTest: "Temas previstos neste simulacro:",
  statTimedMcq: (n) => `${n} perguntas de escolha múltipla cronometradas`,
  statPacingMinutes: (m) => `Ritmo alvo: ${m} minutos`,
  statReadinessTarget: (p) => `Meta UniPrep2Go: ${p} % com relatório por tema`,
  statFullAnswerReview: "Revisão completa das respostas após envio",
  statNotifyWhenLaunch: "Avisar quando o banco estiver disponível",
  headingAboutFreePractice: (label) => `Sobre este ${label} gratuito`,
  headingAboutPlannedPractice: (label) => `Sobre o ${label} gratuito planeado`,
  deckWaitlistLink: (name) => `Lista de espera do baralho Anki « ${name} »`,
  deckIncludedLink: (name) => `O Exam Pass inclui o baralho Anki « ${name} » — ver produto`,
  headingOfficialFacts: (examName) => `Factos oficiais: ${examName}`,
  leadOfficialFacts:
    "Estrutura e pesos dos domínios a confirmar com a entidade certificadora antes do dia do exame.",
  howToPrepareLive: (certifier, practiceLabel) =>
    `Comece com este diagnóstico gratuito cronometrado para ver domínios fracos em ${practiceLabel}, reveja o programa de ${certifier} no site oficial e treine com o baralho Anki ligado antes do exame.`,
  deckDownloadNote:
    "Se houver baralho Anki incluído, o mesmo Exam Pass permite o download .apkg.",
};

const CS: CivicAboutBlockLabels = {
  whatIsHeading: (examName) =>
    examName.trimStart().toLowerCase().startsWith("zkouška ")
      ? `Co je ${examName}?`
      : `Co je zkouška ${examName}?`,
  labelAdministeredBy: "Pořádá:",
  labelOfficialSite: "oficiální web ↗",
  labelOfficialFormat: "Oficiální formát:",
  labelOfficialResources: "Oficiální zdroje:",
  headingWhoFor: "Pro koho je zkouška",
  headingHowToPrepare: "Jak se připravit",
  howToPrepareVerifyLead: (certifier) =>
    `Před rezervací skutečné zkoušky ověřte poplatky, podmínky a termíny u ${certifier}.`,
  labelBuiltFor: "Určeno pro:",
  labelTopicsOnTest: "Témata tohoto tréninkového testu:",
  labelPlannedTopicsOnTest: "Plánovaná témata tohoto testu:",
  statTimedMcq: (n) => `${n} časovaných otázek s výběrem odpovědi`,
  statPacingMinutes: (m) => `Cílové tempo: ${m} minut`,
  statReadinessTarget: (p) => `Cíl UniPrep2Go: ${p} % s přehledem témat`,
  statFullAnswerReview: "Úplná kontrola odpovědí po odeslání",
  statNotifyWhenLaunch: "Upozornit při spuštění banky",
  headingAboutFreePractice: (label) => `O této bezplatné zkoušce z reálií: ${label}`,
  headingAboutPlannedPractice: (label) => `O plánovaném bezplatném ${label}`,
  deckWaitlistLink: (name) => `Pořadník balíčku Anki « ${name} »`,
  deckIncludedLink: (name) => `Exam Pass zahrnuje balíček Anki « ${name} » — stránka produktu`,
  headingOfficialFacts: (examName) => `Oficiální údaje: ${examName}`,
  leadOfficialFacts:
    "Strukturu a váhy oblastí ověřte u certifikátora před dnem zkoušky.",
  howToPrepareLive: (certifier, practiceLabel) =>
    `Začněte tímto bezplatným časovaným testem, odhalte slabá témata u ${practiceLabel}, projděte osnovu ${certifier} na oficiálním webu a procvičte chyby s propojeným balíčkem Anki.`,
  deckDownloadNote:
    "Pokud je součástí balíček Anki, stejný Exam Pass umožní stažení .apkg.",
};

const PL: CivicAboutBlockLabels = {
  whatIsHeading: (examName) => `Czym jest egzamin ${examName}?`,
  labelAdministeredBy: "Organizator:",
  labelOfficialSite: "strona urzędu ↗",
  labelOfficialFormat: "Format urzędowy:",
  labelOfficialResources: "Źródła urzędowe:",
  headingWhoFor: "Dla kogo jest ten egzamin",
  headingHowToPrepare: "Jak się przygotować",
  howToPrepareVerifyLead: (certifier) =>
    `Przed rezerwacją egzaminu potwierdź opłaty, warunki i terminy u ${certifier}.`,
  labelBuiltFor: "Dla kogo:",
  labelTopicsOnTest: "Tematy tego testu treningowego:",
  labelPlannedTopicsOnTest: "Planowane tematy tego testu:",
  statTimedMcq: (n) => `${n} pytań jednokrotnego wyboru na czas`,
  statPacingMinutes: (m) => `Docelowe tempo: ${m} minut`,
  statReadinessTarget: (p) => `Cel UniPrep2Go: ${p} % z raportem tematów`,
  statFullAnswerReview: "Pełny przegląd odpowiedzi po wysłaniu",
  statNotifyWhenLaunch: "Powiadom, gdy bank będzie gotowy",
  headingAboutFreePractice: (label) => `O tym bezpłatnym teście wiedzy obywatelskiej: ${label}`,
  headingAboutPlannedPractice: (label) => `O planowanym bezpłatnym ${label}`,
  deckWaitlistLink: (name) => `Lista oczekujących talii Anki « ${name} »`,
  deckIncludedLink: (name) => `Exam Pass obejmuje talię Anki « ${name} » — strona produktu`,
  headingOfficialFacts: (examName) => `Oficjalne fakty: ${examName}`,
  leadOfficialFacts:
    "Strukturę i wagi dziedzin sprawdź u podmiotu certyfikującego przed dniem egzaminu.",
  howToPrepareLive: (certifier, practiceLabel) =>
    `Zacznij od bezpłatnej diagnostyki na czas, zobacz słabe obszary w ${practiceLabel}, przejrzyj program ${certifier} na stronie urzędowej i powtórz z powiązaną talią Anki.`,
  deckDownloadNote:
    "Gdy dołączona jest talia Anki, ten sam Exam Pass umożliwia pobranie .apkg.",
};

const DA: CivicAboutBlockLabels = {
  whatIsHeading: (examName) => `Hvad er ${examName}?`,
  labelAdministeredBy: "Udbydes af:",
  labelOfficialSite: "officiel hjemmeside ↗",
  labelOfficialFormat: "Officielt format:",
  labelOfficialResources: "Officielle kilder:",
  headingWhoFor: "Hvem prøven er til",
  headingHowToPrepare: "Sådan forbereder du dig",
  howToPrepareVerifyLead: (certifier) =>
    `Bekræft gebyrer, krav og tilmelding hos ${certifier}, før du booker den rigtige prøve.`,
  labelBuiltFor: "Målgruppe:",
  labelTopicsOnTest: "Emner på denne øvelsesprøve:",
  labelPlannedTopicsOnTest: "Planlagte emner på denne prøve:",
  statTimedMcq: (n) => `${n} tidsbegrænsede multiple-choice-spørgsmål`,
  statPacingMinutes: (m) => `Tempomål: ${m} minutter`,
  statReadinessTarget: (p) => `UniPrep2Go-mål: ${p} % med emnerapport`,
  statFullAnswerReview: "Fuld gennemgang af svar efter aflevering",
  statNotifyWhenLaunch: "Giv besked når banken er klar",
  headingAboutFreePractice: (label) => `Om denne gratis ${label}`,
  headingAboutPlannedPractice: (label) => `Om den planlagte gratis ${label}`,
  deckWaitlistLink: (name) => `Venteliste til Anki-kort « ${name} »`,
  deckIncludedLink: (name) => `Exam Pass inkluderer Anki-kort « ${name} » — produktside`,
  headingOfficialFacts: (examName) => `Officielle fakta: ${examName}`,
  leadOfficialFacts:
    "Struktur og emnevægte bør bekræftes hos certificeringsorganet inden prøvedagen.",
  howToPrepareLive: (certifier, practiceLabel) =>
    `Start med denne gratis tidsstyrede diagnosticering for at se svage emner i ${practiceLabel}, gennemgå ${certifier}s offentlige program på den officielle side, og øv huller med det linkede Anki-sæt.`,
  deckDownloadNote: "Når et Anki-sæt følger med, giver samme Exam Pass .apkg-download.",
};

const FI: CivicAboutBlockLabels = {
  whatIsHeading: (examName) => `Mikä on ${examName}?`,
  labelAdministeredBy: "Järjestää:",
  labelOfficialSite: "virallinen sivusto ↗",
  labelOfficialFormat: "Virallinen muoto:",
  labelOfficialResources: "Viralliset lähteet:",
  headingWhoFor: "Kenelle koe on tarkoitettu",
  headingHowToPrepare: "Näin valmistaudut",
  howToPrepareVerifyLead: (certifier) =>
    `${certifier} — varmista sieltä maksut, kelpoisuus ja ajankohdat ennen oikean kokeen varausta.`,
  labelBuiltFor: "Kohderyhmä:",
  labelTopicsOnTest: "Aiheet tässä harjoitustestissä:",
  labelPlannedTopicsOnTest: "Suunnitellut aiheet tässä testissä:",
  statTimedMcq: (n) => `${n} aikarajoitettua monivalintakysymystä`,
  statPacingMinutes: (m) => `Tavoiteaika: ${m} minuuttia`,
  statReadinessTarget: (p) => `UniPrep2Go-tavoite: ${p} % aiheraportin kanssa`,
  statFullAnswerReview: "Täysi vastausten läpikäynti lähetyksen jälkeen",
  statNotifyWhenLaunch: "Ilmoita kun kysymyspankki on valmis",
  headingAboutFreePractice: (label) =>
    `Tietoa tästä ilmaisesta ${label}${label.endsWith("harjoitustesti") ? "stä" : ""}`,
  headingAboutPlannedPractice: (label) => `Tietoa suunnitellusta ilmaisesta ${label}`,
  deckWaitlistLink: (name) => `Anki-paketin « ${name} » jonotuslista`,
  deckIncludedLink: (name) => `Exam Pass sisältää Anki-paketin « ${name} » — tuotesivu`,
  headingOfficialFacts: (examName) => `Viralliset tiedot: ${examName}`,
  leadOfficialFacts:
    "Rakenne ja aihepainot kannattaa varmistaa sertifioijalta ennen koepäivää.",
  howToPrepareLive: (certifier, practiceLabel) =>
    `Aloita ilmaisella aikarajatulla testillä ja näe heikot aiheet: ${practiceLabel}. Tarkista ${certifier}n julkaistu ohjelma viralliselta sivulta ja harjoittele linkitetyllä Anki-paketilla.`,
  deckDownloadNote:
    "Jos mukana on Anki-paketti, sama Exam Pass toimittaa .apkg-latauksen.",
};

const NB: CivicAboutBlockLabels = {
  whatIsHeading: (examName) => `Hva er ${examName}?`,
  labelAdministeredBy: "Arrangert av:",
  labelOfficialSite: "offisiell nettside ↗",
  labelOfficialFormat: "Offisielt format:",
  labelOfficialResources: "Offisielle kilder:",
  headingWhoFor: "Hvem prøven er for",
  headingHowToPrepare: "Slik forbereder du deg",
  howToPrepareVerifyLead: (certifier) =>
    `Bekreft gebyrer, krav og påmelding hos ${certifier} før du booker den ekte prøven.`,
  labelBuiltFor: "Målgruppe:",
  labelTopicsOnTest: "Temaer på denne øvingstesten:",
  labelPlannedTopicsOnTest: "Planlagte temaer på denne testen:",
  statTimedMcq: (n) => `${n} tidsbegrensede flervalgsoppgaver`,
  statPacingMinutes: (m) => `Tempomål: ${m} minutter`,
  statReadinessTarget: (p) => `UniPrep2Go-mål: ${p} % med emnerapport`,
  statFullAnswerReview: "Full gjennomgang av svar etter innsending",
  statNotifyWhenLaunch: "Gi beskjed når banken er klar",
  headingAboutFreePractice: (label) => `Om denne gratis ${label}`,
  headingAboutPlannedPractice: (label) => `Om den planlagte gratis ${label}`,
  deckWaitlistLink: (name) => `Venteliste for Anki-kort « ${name} »`,
  deckIncludedLink: (name) => `Exam Pass inkluderer Anki-kort « ${name} » — produktside`,
  headingOfficialFacts: (examName) => `Offisielle fakta: ${examName}`,
  leadOfficialFacts:
    "Struktur og temavekter bør bekreftes hos sertifiseringsorganet før prøvedagen.",
  howToPrepareLive: (certifier, practiceLabel) =>
    `Start med denne gratis tidsstyrte testen for å se svake temaer i ${practiceLabel}, gå gjennom ${certifier}s program på den offisielle siden, og øv med det koblede Anki-settet.`,
  deckDownloadNote:
    "Når et Anki-sett følger med, gir samme Exam Pass .apkg-nedlasting.",
};

const SV: CivicAboutBlockLabels = {
  whatIsHeading: (examName) => `Vad är ${examName}?`,
  labelAdministeredBy: "Anordnas av:",
  labelOfficialSite: "officiell webbplats ↗",
  labelOfficialFormat: "Officiellt format:",
  labelOfficialResources: "Officiella källor:",
  headingWhoFor: "Vem provet är för",
  headingHowToPrepare: "Så förbereder du dig",
  howToPrepareVerifyLead: (certifier) =>
    `Bekräfta avgifter, behörighet och bokning hos ${certifier} innan du bokar det riktiga provet.`,
  labelBuiltFor: "Avsett för:",
  labelTopicsOnTest: "Ämnen i detta övningsprov:",
  labelPlannedTopicsOnTest: "Planerade ämnen i detta prov:",
  statTimedMcq: (n) => `${n} tidsbegränsade flervalsfrågor`,
  statPacingMinutes: (m) => `Tempomål: ${m} minuter`,
  statReadinessTarget: (p) => `UniPrep2Go-mål: ${p} % med ämnesrapport`,
  statFullAnswerReview: "Fullständig svarsgenomgång efter inlämning",
  statNotifyWhenLaunch: "Meddela när frågebanken är klar",
  headingAboutFreePractice: (label) => `Om detta gratis ${label}`,
  headingAboutPlannedPractice: (label) => `Om det planerade gratis ${label}`,
  deckWaitlistLink: (name) => `Väntelista för Anki-kortlek « ${name} »`,
  deckIncludedLink: (name) => `Exam Pass inkluderar Anki-kortlek « ${name} » — produktsida`,
  headingOfficialFacts: (examName) => `Officiella fakta: ${examName}`,
  leadOfficialFacts:
    "Struktur och ämnesvikter bör verifieras hos certifieraren före provdagen.",
  howToPrepareLive: (certifier, practiceLabel) =>
    `Börja med detta gratis tidsatta diagnostiska testet för att se svaga områden i ${practiceLabel}, gå igenom ${certifier}s program på den officiella webbplatsen och öva med den länkade Anki-kortleken.`,
  deckDownloadNote:
    "När en Anki-kortlek ingår levererar samma Exam Pass .apkg-nedladdningen.",
};

const TABLE: Partial<Record<MockRunnerUiLocale, CivicAboutBlockLabels>> = {
  fr: FR,
  es: ES,
  de: DE,
  nl: NL,
  it: IT,
  pt: PT,
  cs: CS,
  pl: PL,
  da: DA,
  fi: FI,
  nb: NB,
  sv: SV,
};

export function getCivicAboutBlockLabels(
  locale: MockRunnerUiLocale,
): CivicAboutBlockLabels | null {
  if (locale === "en") return null;
  return localeCopyOrEn(locale, TABLE, EN);
}