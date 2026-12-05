import type { Dict } from "./en";

export const nl: Dict = {
  langName: "Nederlands",
  meta: {
    home: {
      title: "Huurbaken | Verkoop uw verhuurde woning, huurders blijven",
      description:
        "Huurbaken koopt verhuurde woningen en panden in heel Nederland, met de huurders erin. Schriftelijk bod binnen 48 uur. Geen makelaarskosten.",
    },
    how: {
      title: "Hoe het werkt | Huurbaken",
      description:
        "Van adres tot notaris in vier stappen. Schriftelijk bod binnen 48 uur, overdracht vanaf 4 weken. Uw huurders blijven.",
    },
    buy: {
      title: "Wat we kopen | Huurbaken",
      description:
        "Eengezinswoningen, appartementen, hele panden en portefeuilles, verhuurd, overal in Nederland. Wij kopen met de huurders erin.",
    },
    about: {
      title: "Over ons | Huurbaken",
      description:
        "Huurbaken koopt sinds 2014 verhuurde woningen. Wij kopen met eigen geld, dus zonder financieringsvoorbehoud.",
    },
    offer: {
      title: "Bod aanvragen | Huurbaken",
      description:
        "Stuur het adres van uw verhuurde woning en ontvang binnen 48 uur een gratis schriftelijk bod. Vrijblijvend.",
    },
  },

  nav: {
    how: "Hoe het werkt",
    buy: "Wat we kopen",
    about: "Over ons",
    offer: "Bod aanvragen",
    menu: "Menu",
    skip: "Naar de inhoud",
    language: "Taal",
    home: "Huurbaken home",
    homeLink: "Home",
    faq: "FAQ",
  },

  trust: ["Schriftelijk bod binnen 48 uur", "Uw huurders blijven", "Geen makelaarskosten", "Geen financieringsvoorbehoud"],

  propertyTypes: [
    { key: "house", label: "Woning" },
    { key: "apartment", label: "Appartement" },
    { key: "building", label: "Heel pand" },
    { key: "portfolio", label: "Portefeuille" },
    { key: "other", label: "Iets anders" },
  ],

  form: {
    step: "Stap {n} van 2",
    addressTitle: "Waar staat het pand?",
    contactTitle: "Hoe bereiken we u?",
    postcode: "Postcode",
    houseNumber: "Huisnummer",
    addition: "Toevoeging",
    optional: "optioneel",
    type: "Soort pand",
    name: "Uw naam",
    phone: "Telefoonnummer",
    email: "E-mailadres",
    message: "Wat moeten we nog weten?",
    messageHint: "Aantal woningen, hoe lang de huurders er wonen, wanneer u wilt verkopen.",
    next: "Bod aanvragen",
    submit: "Verstuur aanvraag",
    sending: "Versturen…",
    back: "Adres wijzigen",
    note: "Gratis en vrijblijvend. Kost ongeveer een minuut.",
    privacy: "We gebruiken uw gegevens alleen om u een bod te doen. We delen ze nooit.",
    errors: {
      required: "Vul dit veld in.",
      postcode: "Vul een postcode in, bijvoorbeeld 1017 CT.",
      houseNumber: "Vul het huisnummer in, bijvoorbeeld 42.",
      email: "Vul een volledig e-mailadres in, bijvoorbeeld naam@voorbeeld.nl.",
      phone: "Vul een telefoonnummer in van minstens 10 cijfers.",
      summary: "Controleer de velden die rood zijn gemarkeerd.",
      network: "Uw aanvraag is niet verstuurd. Probeer het opnieuw, of bel ons op 020 123 45 67.",
    },
    success: {
      title: "Bedankt, {name}.",
      body: "We bellen u binnen één werkdag. Dit gebeurt er daarna:",
      steps: [
        "We bellen om te vragen naar de huurcontracten en de huur.",
        "U ontvangt binnen 48 uur een schriftelijk bod.",
        "U beslist. Vrijblijvend.",
      ],
      again: "Nog een adres sturen",
    },
    testNote: "Testversie: aanvragen worden nog nergens naartoe gestuurd.",
  },

  cta: {
    title: "Stuur het adres. Binnen 48 uur een bod.",
    body: "Gratis en vrijblijvend. Uw huurders hoeven niets te weten tot u beslist.",
  },

  footer: {
    tagline: "Verhuurd verkopen, zonder omwegen.",
    about: "Wij kopen verhuurde woningen en panden in Nederland, met de huurders erin.",
    pages: "Pagina's",
    contact: "Contact",
    phone: "020 123 45 67",
    phoneHref: "+31201234567",
    email: "info@huurbaken.nl",
    hours: "Ma–vr, 8.30–17.30 uur",
    address: "Amsterdam",
    kvk: "KvK 12345678",
    fictional: "Huurbaken is een fictief bedrijf. Deze website is een testproject met voorbeeldinhoud.",
  },

  faqTitle: "Wat verhuurders ons vragen",

  home: {
    label: "Voor verhuurders",
    title: "De meeste kopers willen het leeg.",
    titleAccent: "Wij niet.",
    titleLines: ["De meeste kopers", "willen het leeg."],
    accentOwnLine: true,
    sub: "Huurbaken koopt verhuurde woningen en panden in heel Nederland, met de huurders erin. Stuur ons het adres en u ontvangt binnen 48 uur een schriftelijk bod.",
    law: {
      label: "De wet",
      title: "Koop breekt geen huur.",
      body: "Het staat in de wet (artikel 7:226 Burgerlijk Wetboek): als een verhuurde woning wordt verkocht, gaat het huurcontract over op de nieuwe eigenaar. Dezelfde huur, dezelfde afspraken, dezelfde borg. Uw huurders hoeven niet te verhuizen, en u hoeft ze dat ook niet te vragen.",
      problem: "Het lastige is een koper vinden die dat wil. De meeste willen het niet.",
      cols: ["", "De gewone manier", "Verkopen aan Huurbaken"],
      rows: [
        ["Wie koopt", "Vooral mensen die er zelf willen wonen, dus het moet leeg", "Wij kopen met de huurders erin"],
        ["Bezichtigingen", "Vreemden door het huis van uw huurders", "Geen. Eén bezoek voor de overdracht, op een moment dat uw huurders schikt"],
        ["Tijd tot een bod", "Weken tot maanden", "Schriftelijk bod binnen 48 uur"],
        ["Makelaarskosten", "Meestal 1–2% van de prijs", "Geen"],
        ["Kan de koop afketsen?", "Ja, als de hypotheek van de koper niet doorgaat", "Nee. Wij kopen met eigen geld"],
      ],
    },
    numbers: [
      { value: "48", unit: "uur", label: "tot een schriftelijk bod" },
      { value: "4", unit: "weken", label: "snelste overdracht bij de notaris" },
      { value: "€0", unit: "", label: "makelaarskosten" },
      { value: "0", unit: "", label: "huurders die moeten verhuizen" },
    ],
    steps: {
      title: "Drie stappen. Geen bezichtigingen.",
      items: [
        { title: "Stuur het adres", body: "Postcode en huisnummer. Meer hebben we niet nodig om te beginnen." },
        { title: "Ontvang een schriftelijk bod", body: "We bellen u, bekijken de huurcontracten en de huur, en sturen binnen 48 uur een bod." },
        { title: "Teken bij de notaris", body: "Op een datum die u past, vanaf 4 weken. Wij betalen de notariskosten." },
      ],
      link: "Bekijk het hele proces",
    },
    buy: {
      title: "Van één appartement tot een hele portefeuille",
      body: "Eengezinswoningen, appartementen, panden met meerdere woningen, winkels met bovenwoningen. Overal in Nederland, ook als er onderhoud nodig is.",
      link: "Bekijk wat we kopen",
    },
    quotes: {
      title: "Verhuurders die aan ons verkochten",
      items: [
        {
          quote: "Mijn huurster woont er al 22 jaar. Elke makelaar zei dat ik moest wachten tot ze vertrok. Huurbaken kocht het met haar erin, en ze betaalt nog steeds dezelfde huur.",
          name: "Marja Hoekstra",
          detail: "Verkocht een woning in Haarlem",
        },
        {
          quote: "Negen appartementen in één pand. Eén bod, één afspraak bij de notaris, klaar in vijf weken.",
          name: "Erik Brouwer",
          detail: "Verkocht een pand in Rotterdam",
        },
        {
          quote: "Na de nieuwe huurregels klopten mijn sommen niet meer. Het bod kwam binnen twee dagen en ze lieten zien hoe ze aan de prijs kwamen.",
          name: "Fatima El Amrani",
          detail: "Verkocht twee appartementen in Utrecht",
        },
      ],
    },
    faq: [
      { q: "Moeten mijn huurders vertrekken?", a: "Nee. Het huurcontract gaat over op ons, met dezelfde huur en afspraken. Na de overdracht sturen we uw huurders een brief met onze contactgegevens." },
      { q: "Is het bod bindend?", a: "Niet voor u. Het bod is gratis en u mag nee zeggen. Zegt u ja, dan tekenen we een koopovereenkomst en plannen we de notaris." },
      { q: "Hoe bepalen jullie de prijs?", a: "We kijken naar de huur, het huurcontract, de staat van het pand en recente verkopen in de buurt. In het bod staat hoe we aan het bedrag komen." },
      { q: "Wat kost het mij?", a: "Niets. Geen makelaarskosten, en wij betalen de notaris- en overdrachtskosten. Rust er een hypotheek op het pand, dan wordt die afgelost uit de koopprijs." },
    ],
  },

  how: {
    label: "Hoe het werkt",
    title: "Van adres tot notaris in vier stappen.",
    sub: "De meeste verkopen zijn binnen zes weken rond. Dit gebeurt er, en dit hebben we van u nodig.",
    steps: [
      {
        time: "2 minuten",
        title: "U stuurt het adres",
        body: "Vul de postcode en het huisnummer in, en hoe we u kunnen bereiken. Meer dan één pand? Zet het in het bericht, of stuur later een lijst.",
      },
      {
        time: "Binnen 1 werkdag",
        title: "Wij bellen u",
        body: "We vragen naar de huurders, de huur, wanneer de huurcontracten zijn ingegaan en de staat van het pand. Misschien vragen we om kopieën van de contracten. Nog geen bezoek.",
      },
      {
        time: "Binnen 48 uur",
        title: "U ontvangt een schriftelijk bod",
        body: "De prijs, de kosten die wij betalen en de eerste mogelijke overdrachtsdatum, met uitleg hoe we aan de prijs komen. Het bod is 14 dagen geldig. U mag nee zeggen.",
      },
      {
        time: "Vanaf 4 weken",
        title: "Overdracht bij de notaris",
        body: "Kies uw eigen notaris of wij stellen er een voor. We komen één keer kijken voor de overdracht, op een moment dat uw huurders schikt. Het geld staat op de dag van overdracht op uw rekening.",
      },
    ],
    needs: {
      title: "Wat we u vragen",
      items: [
        "De huurcontracten",
        "De huidige huur en servicekosten per woning",
        "De hoogte van de borg",
        "Het energielabel, als dat er is",
        "Bij appartementen: de stukken van de VvE",
        "Onderhoudsproblemen die u kent",
      ],
      note: "Nog niet alles bij de hand? Geen probleem. We kunnen beginnen met alleen het adres.",
    },
    tenants: {
      title: "Wat er verandert voor uw huurders",
      body: "Niets in hun contract. Dezelfde huur, dezelfde afspraken, dezelfde borg. Na de overdracht sturen we ze een brief met onze contactgegevens en waar ze voortaan de huur betalen. Reparaties gaan naar ons.",
      points: ["Zelfde contract", "Zelfde huur", "Zelfde borg", "Eén brief van ons"],
    },
    faq: [
      { q: "Hoe lang is het bod geldig?", a: "14 dagen. Heeft u meer tijd nodig, vraag het ons." },
      { q: "Mag ik de overdrachtsdatum kiezen?", a: "Ja. Vanaf 4 weken nadat u akkoord geeft, of later als u dat wilt. Sommige verhuurders wachten tot januari vanwege de belasting." },
      { q: "Moeten jullie binnen kijken?", a: "Eén keer, voor de overdracht, op een moment dat uw huurders schikt. Het bod zelf baseren we op de stukken en het adres." },
      { q: "Wat als een huurder achterloopt met de huur?", a: "Vertel het ons als we bellen. We kopen nog steeds. We houden er rekening mee in de prijs en nemen de zaak over." },
    ],
  },

  buy: {
    label: "Wat we kopen",
    title: "Wij kopen wat andere kopers laten liggen.",
    sub: "Verhuurde woningen en panden overal in Nederland, van één appartement tot een hele portefeuille, met de huurders erin.",
    types: [
      { key: "house", title: "Eengezinswoningen", body: "Tussenwoningen, hoekwoningen, twee-onder-een-kap. Vrije sector of sociale huur." },
      { key: "apartment", title: "Appartementen", body: "Eén appartement in een gebouw met een VvE, of een boven- of benedenwoning." },
      { key: "building", title: "Hele panden", body: "Een pand met meerdere verhuurde woningen, ook grachtenpanden die zijn opgesplitst." },
      { key: "portfolio", title: "Portefeuilles", body: "Meerdere panden in één keer, ook in verschillende steden. Eén bod voor alles, of per pand." },
      { key: "mixed", title: "Winkels met bovenwoningen", body: "Een winkel of kantoor op de begane grond met verhuurde woningen erboven." },
      { key: "work", title: "Woningen met achterstallig onderhoud", body: "Oude keuken, vocht, vragen over de fundering. Wij rekenen het mee. U hoeft niets eerst op te knappen." },
    ],
    reasons: {
      title: "Waarom verhuurders aan ons verkopen",
      items: [
        { title: "Nieuwe huurregels", body: "Sinds de Wet betaalbare huur in juli 2024 inging, geldt voor veel woningen een maximale huur. Voor sommige verhuurders kloppen de sommen niet meer." },
        { title: "Belasting", body: "Door wijzigingen in box 3 is verhuren voor veel particulieren minder aantrekkelijk geworden." },
        { title: "Met pensioen", body: "U heeft 30 jaar huurders beheerd en wilt stoppen." },
        { title: "Erfenis", body: "U heeft een verhuurde woning geërfd en wilt geen verhuurder zijn. Meerdere erfgenamen? We regelen het met u allemaal." },
        { title: "Groot onderhoud op komst", body: "Een nieuw dak, funderingsherstel of het energielabel. U verkoopt liever dan dat u ervoor betaalt." },
        { title: "Een lastige huursituatie", body: "Achterstallige huur of een conflict. Wij nemen het pand over zoals het is." },
      ],
    },
    where: {
      title: "Waar we kopen",
      body: "Overal in Nederland. De meeste aankopen doen we in en rond deze steden:",
      cities: ["Amsterdam", "Rotterdam", "Den Haag", "Utrecht", "Haarlem", "Leiden", "Eindhoven", "Groningen", "Arnhem", "Nijmegen", "Zwolle", "Maastricht"],
    },
    not: {
      title: "Wat we niet kopen",
      body: "Lege woningen (daar krijgt u via een makelaar meer voor), vakantiewoningen en vastgoed buiten Nederland.",
    },
  },

  about: {
    label: "Over ons",
    title: "Verhuurde woningen kopen. Dat is alles wat we doen.",
    sub: "Huurbaken is in 2014 in Amsterdam begonnen door twee oud-vastgoedbeheerders. Ze spraken steeds verhuurders die niet konden verkopen vanwege de huurders. Dus gingen ze die woningen zelf kopen.",
    name: {
      title: "Waarom de naam Huurbaken?",
      body: "Een baken is een vast punt aan de Nederlandse kust waar schepen op varen. Bij de verkoop van een verhuurd pand komt veel kijken. Wij willen daarin het vaste punt zijn.",
    },
    facts: [
      { value: "2014", label: "opgericht in Amsterdam" },
      { value: "12", label: "provincies waar we kopen" },
      { value: "14", label: "mensen in het team" },
      { value: "100%", label: "eigen geld, geen bank nodig" },
    ],
    values: {
      title: "Hoe we werken",
      items: [
        { title: "We kopen met eigen geld", body: "In onze contracten staat geen financieringsvoorbehoud. Als we tekenen, kopen we." },
        { title: "We leggen de prijs uit", body: "In elk bod staat hoe we aan het bedrag komen: huur, contract, staat van het pand en verkopen in de buurt." },
        { title: "We houden de huurcontracten aan", body: "We werken huurders na de koop niet weg. We nemen de contracten en het onderhoud over." },
      ],
    },
    team: {
      title: "Met wie u praat",
      items: [
        { initials: "SV", name: "Sanne Visser", role: "Medeoprichter, aankoop" },
        { initials: "JB", name: "Joris Bakker", role: "Medeoprichter, financiën" },
        { initials: "NJ", name: "Noor Jansen", role: "Contact met huurders" },
        { initials: "DS", name: "Daan Smit", role: "Juridisch en notaris" },
      ],
    },
  },

  offer: {
    label: "Bod aanvragen",
    title: "Ontvang binnen 48 uur een schriftelijk bod.",
    sub: "Gratis en vrijblijvend. Vul het adres in en hoe we u kunnen bereiken. We bellen u binnen één werkdag.",
    nextTitle: "Wat er daarna gebeurt",
    next: [
      "We bellen u binnen één werkdag.",
      "U ontvangt binnen 48 uur een schriftelijk bod.",
      "U beslist. Zegt u ja, dan plannen we de notaris.",
    ],
    callTitle: "Liever bellen?",
  },

  notFound: {
    title: "Deze pagina bestaat niet.",
    body: "De link is misschien oud of verkeerd getypt.",
    home: "Naar de homepage",
  },
};
