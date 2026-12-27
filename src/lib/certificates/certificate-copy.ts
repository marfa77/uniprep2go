import type { MockRunnerUiLocale } from "@/lib/mock-exams/runner-ui-locale-types";

type CertificateCopy = {
  /** Landing section. */
  heading: string;
  body: (percent: number) => string;
  /** Results screen. */
  earned: string;
  nameLabel: string;
  publicNote: string;
  create: string;
  open: string;
  badName: string;
  failed: string;
  notYet: (percent: number) => string;
};

/** The certificate itself is always in English; these are the words around it. */
const COPY: Record<MockRunnerUiLocale, CertificateCopy> = {
  en: {
    heading: "Pass the full test, get a certificate",
    body: (p) => `Score ${p}% or more on a full test in Exam mode and your certificate is ready at once. Put your name on it, download the PDF and add it to LinkedIn. It comes with the Exam Pass. It is our practice test certificate, not an official credential.`,
    earned: "You passed. Your certificate is ready.",
    nameLabel: "Your name, as it should appear",
    publicNote: "Anyone with the link can see your name and score.",
    create: "Get my certificate",
    open: "Open, download or add to LinkedIn",
    badName: "Enter your name in Latin, Cyrillic or Greek letters, up to 60 characters.",
    failed: "That did not work. Please try again.",
    notYet: (p) => `Score ${p}% or more on a full test in Exam mode to get your certificate.`,
  },
  fr: {
    heading: "Réussissez le test complet, recevez un certificat",
    body: (p) => `Obtenez au moins ${p} % à un test complet en mode examen : votre certificat est prêt aussitôt. Ajoutez votre nom, téléchargez le PDF et publiez-le sur LinkedIn. Il est inclus dans l’Exam Pass. C’est le certificat de notre test d’entraînement, rédigé en anglais, et non un document officiel.`,
    earned: "C’est réussi. Votre certificat est prêt.",
    nameLabel: "Votre nom, tel qu’il doit apparaître",
    publicNote: "Toute personne ayant le lien peut voir votre nom et votre score.",
    create: "Obtenir mon certificat",
    open: "Ouvrir, télécharger ou ajouter à LinkedIn",
    badName: "Saisissez votre nom en lettres latines, cyrilliques ou grecques, 60 caractères au maximum.",
    failed: "Cela n’a pas fonctionné. Veuillez réessayer.",
    notYet: (p) => `Obtenez au moins ${p} % à un test complet en mode examen pour recevoir votre certificat.`,
  },
  es: {
    heading: "Aprueba el test completo y consigue un certificado",
    body: (p) => `Con un ${p} % o más en un test completo en modo examen, tu certificado está listo al momento. Pon tu nombre, descarga el PDF y añádelo a LinkedIn. Está incluido en el Exam Pass. Es el certificado de nuestro test de práctica, en inglés, no un título oficial.`,
    earned: "Has aprobado. Tu certificado está listo.",
    nameLabel: "Tu nombre, tal como debe aparecer",
    publicNote: "Cualquier persona con el enlace puede ver tu nombre y tu puntuación.",
    create: "Obtener mi certificado",
    open: "Abrir, descargar o añadir a LinkedIn",
    badName: "Escribe tu nombre con letras latinas, cirílicas o griegas, hasta 60 caracteres.",
    failed: "No ha funcionado. Inténtalo de nuevo.",
    notYet: (p) => `Consigue un ${p} % o más en un test completo en modo examen para obtener tu certificado.`,
  },
  de: {
    heading: "Ganzen Test bestehen, Zertifikat erhalten",
    body: (p) => `Mit mindestens ${p} % in einem vollständigen Test im Prüfungsmodus ist Ihr Zertifikat sofort fertig. Tragen Sie Ihren Namen ein, laden Sie das PDF herunter und fügen Sie es bei LinkedIn hinzu. Es ist im Exam Pass enthalten. Es ist das Zertifikat unseres Übungstests auf Englisch, kein amtlicher Nachweis.`,
    earned: "Bestanden. Ihr Zertifikat ist fertig.",
    nameLabel: "Ihr Name, wie er erscheinen soll",
    publicNote: "Jeder mit dem Link kann Ihren Namen und Ihr Ergebnis sehen.",
    create: "Mein Zertifikat erstellen",
    open: "Öffnen, herunterladen oder bei LinkedIn hinzufügen",
    badName: "Geben Sie Ihren Namen in lateinischen, kyrillischen oder griechischen Buchstaben ein, höchstens 60 Zeichen.",
    failed: "Das hat nicht geklappt. Bitte versuchen Sie es noch einmal.",
    notYet: (p) => `Erreichen Sie mindestens ${p} % in einem vollständigen Test im Prüfungsmodus, um Ihr Zertifikat zu erhalten.`,
  },
  nl: {
    heading: "Haal de volledige test en krijg een certificaat",
    body: (p) => `Haal ${p}% of meer op een volledige test in de examenstand en je certificaat is meteen klaar. Zet je naam erop, download de pdf en voeg het toe aan LinkedIn. Het zit bij de Exam Pass. Het is het certificaat van onze oefentest, in het Engels, geen officieel bewijs.`,
    earned: "Geslaagd. Je certificaat is klaar.",
    nameLabel: "Je naam, zoals die erop moet staan",
    publicNote: "Iedereen met de link kan je naam en score zien.",
    create: "Mijn certificaat maken",
    open: "Openen, downloaden of toevoegen aan LinkedIn",
    badName: "Vul je naam in met Latijnse, cyrillische of Griekse letters, maximaal 60 tekens.",
    failed: "Dat is niet gelukt. Probeer het opnieuw.",
    notYet: (p) => `Haal ${p}% of meer op een volledige test in de examenstand om je certificaat te krijgen.`,
  },
  it: {
    heading: "Supera il test completo e ottieni un certificato",
    body: (p) => `Con almeno il ${p}% in un test completo in modalità esame il certificato è subito pronto. Aggiungi il tuo nome, scarica il PDF e inseriscilo su LinkedIn. È incluso nell’Exam Pass. È il certificato del nostro test di pratica, in inglese, non un titolo ufficiale.`,
    earned: "Test superato. Il tuo certificato è pronto.",
    nameLabel: "Il tuo nome, come deve apparire",
    publicNote: "Chiunque abbia il link può vedere il tuo nome e il punteggio.",
    create: "Ottieni il certificato",
    open: "Apri, scarica o aggiungi a LinkedIn",
    badName: "Inserisci il nome in lettere latine, cirilliche o greche, al massimo 60 caratteri.",
    failed: "Non ha funzionato. Riprova.",
    notYet: (p) => `Ottieni almeno il ${p}% in un test completo in modalità esame per avere il certificato.`,
  },
  pt: {
    heading: "Passe no teste completo e receba um certificado",
    body: (p) => `Com ${p}% ou mais num teste completo em modo de exame, o seu certificado fica pronto de imediato. Escreva o seu nome, descarregue o PDF e adicione-o ao LinkedIn. Está incluído no Exam Pass. É o certificado do nosso teste de prática, em inglês, e não um documento oficial.`,
    earned: "Passou. O seu certificado está pronto.",
    nameLabel: "O seu nome, tal como deve aparecer",
    publicNote: "Qualquer pessoa com o link pode ver o seu nome e a sua pontuação.",
    create: "Obter o meu certificado",
    open: "Abrir, descarregar ou adicionar ao LinkedIn",
    badName: "Escreva o seu nome em letras latinas, cirílicas ou gregas, até 60 caracteres.",
    failed: "Não funcionou. Tente novamente.",
    notYet: (p) => `Obtenha ${p}% ou mais num teste completo em modo de exame para receber o seu certificado.`,
  },
  cs: {
    heading: "Udělejte celý test a získejte certifikát",
    body: (p) => `Získejte v celém testu v režimu zkoušky alespoň ${p} % a certifikát je hned hotový. Doplňte své jméno, stáhněte PDF a přidejte ho na LinkedIn. Je součástí Exam Passu. Je to certifikát našeho cvičného testu v angličtině, ne úřední doklad.`,
    earned: "Uspěli jste. Váš certifikát je připravený.",
    nameLabel: "Vaše jméno, jak má být uvedeno",
    publicNote: "Kdokoli s odkazem uvidí vaše jméno a výsledek.",
    create: "Získat certifikát",
    open: "Otevřít, stáhnout nebo přidat na LinkedIn",
    badName: "Zadejte jméno latinkou, cyrilicí nebo řeckým písmem, nejvýše 60 znaků.",
    failed: "Nepodařilo se. Zkuste to prosím znovu.",
    notYet: (p) => `Certifikát získáte za alespoň ${p} % v celém testu v režimu zkoušky.`,
  },
  pl: {
    heading: "Zdaj pełny test i odbierz certyfikat",
    body: (p) => `Zdobądź co najmniej ${p}% w pełnym teście w trybie egzaminu, a certyfikat będzie gotowy od razu. Wpisz imię i nazwisko, pobierz PDF i dodaj go do LinkedIn. Jest częścią Exam Pass. To certyfikat naszego testu próbnego, po angielsku, a nie dokument urzędowy.`,
    earned: "Test zdany. Twój certyfikat jest gotowy.",
    nameLabel: "Imię i nazwisko, które ma się pojawić",
    publicNote: "Każdy, kto ma link, zobaczy Twoje imię, nazwisko i wynik.",
    create: "Odbierz certyfikat",
    open: "Otwórz, pobierz lub dodaj do LinkedIn",
    badName: "Wpisz imię i nazwisko alfabetem łacińskim, cyrylicą lub greckim, do 60 znaków.",
    failed: "Nie udało się. Spróbuj ponownie.",
    notYet: (p) => `Zdobądź co najmniej ${p}% w pełnym teście w trybie egzaminu, aby otrzymać certyfikat.`,
  },
  da: {
    heading: "Bestå hele testen, og få et certifikat",
    body: (p) => `Få mindst ${p} % i en hel test i eksamenstilstand, så er dit certifikat klar med det samme. Skriv dit navn, hent PDF-filen, og føj det til LinkedIn. Det følger med Exam Pass. Det er certifikatet for vores øvetest, på engelsk, og ikke et officielt bevis.`,
    earned: "Bestået. Dit certifikat er klar.",
    nameLabel: "Dit navn, som det skal stå",
    publicNote: "Alle med linket kan se dit navn og resultat.",
    create: "Få mit certifikat",
    open: "Åbn, hent eller føj til LinkedIn",
    badName: "Skriv dit navn med latinske, kyrilliske eller græske bogstaver, højst 60 tegn.",
    failed: "Det lykkedes ikke. Prøv igen.",
    notYet: (p) => `Få mindst ${p} % i en hel test i eksamenstilstand for at få dit certifikat.`,
  },
  fi: {
    heading: "Läpäise koko testi ja saat todistuksen",
    body: (p) => `Kun saat koko testistä koetilassa vähintään ${p} %, todistuksesi on heti valmis. Lisää nimesi, lataa PDF ja lisää se LinkedIniin. Se sisältyy Exam Passiin. Se on oman harjoitustestimme englanninkielinen todistus, ei virallinen asiakirja.`,
    earned: "Läpäisit testin. Todistuksesi on valmis.",
    nameLabel: "Nimesi siinä muodossa kuin sen pitää näkyä",
    publicNote: "Kaikki, joilla on linkki, näkevät nimesi ja tuloksesi.",
    create: "Hae todistus",
    open: "Avaa, lataa tai lisää LinkedIniin",
    badName: "Kirjoita nimesi latinalaisin, kyrillisin tai kreikkalaisin kirjaimin, enintään 60 merkkiä.",
    failed: "Se ei onnistunut. Yritä uudelleen.",
    notYet: (p) => `Saat todistuksen, kun saat koko testistä koetilassa vähintään ${p} %.`,
  },
  nb: {
    heading: "Bestå hele testen og få et sertifikat",
    body: (p) => `Få minst ${p} % på en hel test i eksamensmodus, så er sertifikatet klart med en gang. Skriv navnet ditt, last ned PDF-en og legg det til på LinkedIn. Det følger med Exam Pass. Det er sertifikatet for øvingstesten vår, på engelsk, og ikke et offisielt bevis.`,
    earned: "Bestått. Sertifikatet ditt er klart.",
    nameLabel: "Navnet ditt, slik det skal stå",
    publicNote: "Alle med lenken kan se navnet og resultatet ditt.",
    create: "Få sertifikatet mitt",
    open: "Åpne, last ned eller legg til på LinkedIn",
    badName: "Skriv navnet ditt med latinske, kyrilliske eller greske bokstaver, høyst 60 tegn.",
    failed: "Det gikk ikke. Prøv igjen.",
    notYet: (p) => `Få minst ${p} % på en hel test i eksamensmodus for å få sertifikatet.`,
  },
  sv: {
    heading: "Klara hela testet och få ett certifikat",
    body: (p) => `Få minst ${p} % på ett helt test i provläge så är ditt certifikat klart direkt. Skriv ditt namn, ladda ner PDF-filen och lägg till det på LinkedIn. Det ingår i Exam Pass. Det är certifikatet för vårt övningstest, på engelska, och inget officiellt intyg.`,
    earned: "Godkänt. Ditt certifikat är klart.",
    nameLabel: "Ditt namn, så som det ska stå",
    publicNote: "Alla som har länken kan se ditt namn och resultat.",
    create: "Hämta mitt certifikat",
    open: "Öppna, ladda ner eller lägg till på LinkedIn",
    badName: "Skriv ditt namn med latinska, kyrilliska eller grekiska bokstäver, högst 60 tecken.",
    failed: "Det gick inte. Försök igen.",
    notYet: (p) => `Få minst ${p} % på ett helt test i provläge för att få ditt certifikat.`,
  },
};

export function getCertificateCopy(locale: MockRunnerUiLocale | null | undefined): CertificateCopy {
  return COPY[locale ?? "en"];
}
