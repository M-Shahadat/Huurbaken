export const en = {
  langName: "English",
  meta: {
    home: {
      title: "Huurbaken | Sell your rented home with the tenants in place",
      description:
        "Huurbaken buys rented homes and buildings across the Netherlands, with the tenants in place. Written offer within 48 hours. No agent fees.",
    },
    how: {
      title: "How it works | Huurbaken",
      description:
        "From address to notary in four steps. Written offer within 48 hours, transfer from 4 weeks. Your tenants stay.",
    },
    buy: {
      title: "What we buy | Huurbaken",
      description:
        "Single homes, apartments, whole buildings and portfolios, rented out anywhere in the Netherlands. We buy with the tenants in place.",
    },
    about: {
      title: "About us | Huurbaken",
      description:
        "Huurbaken has bought rented homes since 2014. We buy with our own money, so there's no financing condition.",
    },
    offer: {
      title: "Get an offer | Huurbaken",
      description:
        "Send the address of your rented property and get a free written offer within 48 hours. No obligation.",
    },
  },

  nav: {
    how: "How it works",
    buy: "What we buy",
    about: "About us",
    offer: "Get an offer",
    menu: "Menu",
    skip: "Skip to content",
    language: "Language",
    home: "Huurbaken home",
    homeLink: "Home",
    faq: "FAQ",
  },

  trust: ["Written offer within 48 hours", "Your tenants stay", "No agent fees", "No financing condition"],

  propertyTypes: [
    { key: "house", label: "House" },
    { key: "apartment", label: "Apartment" },
    { key: "building", label: "Whole building" },
    { key: "portfolio", label: "Portfolio" },
    { key: "other", label: "Something else" },
  ],

  form: {
    step: "Step {n} of 2",
    addressTitle: "Where is the property?",
    contactTitle: "How can we reach you?",
    postcode: "Postcode",
    houseNumber: "House number",
    addition: "Addition",
    optional: "optional",
    type: "Type of property",
    name: "Your name",
    phone: "Phone number",
    email: "Email address",
    message: "Anything we should know?",
    messageHint: "Number of units, how long the tenants have lived there, when you'd like to sell.",
    next: "Get my offer",
    submit: "Send request",
    sending: "Sending…",
    back: "Change address",
    note: "Free and without obligation. Takes about a minute.",
    privacy: "We only use your details to make you an offer. We never share them.",
    errors: {
      required: "Please fill this in.",
      postcode: "Enter a Dutch postcode, like 1017 CT.",
      houseNumber: "Enter the house number, like 42.",
      email: "Enter a full email address, like name@example.com.",
      phone: "Enter a phone number with at least 10 digits.",
      summary: "Please check the fields marked in red.",
      network: "We couldn't send your request. Please try again, or call us on +31 20 123 45 67.",
    },
    success: {
      title: "Thank you, {name}.",
      body: "We'll call you within one working day. Here's what happens next:",
      steps: [
        "We call to ask about the leases and the rent.",
        "You get a written offer within 48 hours.",
        "You decide. No obligation.",
      ],
      again: "Send another address",
    },
    testNote: "Test version: requests are not sent anywhere yet.",
  },

  cta: {
    title: "Send the address. Get an offer in 48 hours.",
    body: "Free and without obligation. Your tenants don't need to know until you decide.",
  },

  footer: {
    tagline: "Sell it rented. No detours.",
    about: "We buy rented homes and buildings in the Netherlands, with the tenants in place.",
    pages: "Pages",
    contact: "Contact",
    phone: "+31 20 123 45 67",
    phoneHref: "+31201234567",
    email: "info@huurbaken.nl",
    hours: "Mon–Fri, 8:30–17:30",
    address: "Amsterdam, the Netherlands",
    kvk: "Chamber of Commerce 12345678",
    fictional: "Huurbaken is a fictional company. This website is a test project with sample content.",
  },

  faqTitle: "Questions landlords ask",

  home: {
    label: "For landlords",
    title: "Most buyers want it empty.",
    titleAccent: "We don't.",
    // Line breaks on desktop. They match how the headline wraps naturally; fixing them lets
    // the content below take exactly the headline's width.
    titleLines: ["Most buyers want", "it empty."],
    accentOwnLine: false,
    sub: "Huurbaken buys rented homes and buildings across the Netherlands, with the tenants in place. Send us the address and you get a written offer within 48 hours.",
    law: {
      label: "Dutch law",
      title: "A sale doesn't end a lease.",
      body: "It's in Dutch law (article 7:226 of the Civil Code): when a rented home is sold, the lease moves to the new owner. Same rent, same terms, same deposit. Your tenants don't have to move, and you don't have to ask them to.",
      problem: "The hard part is finding a buyer who wants that. Most don't.",
      cols: ["", "The usual way", "Selling to Huurbaken"],
      rows: [
        ["Who buys", "Mostly people who want to live there, so it has to be empty", "We buy it with the tenants in place"],
        ["Viewings", "Strangers walking through your tenants' home", "None. One visit before the transfer, at a time your tenants agree to"],
        ["Time to an offer", "Weeks to months", "Written offer within 48 hours"],
        ["Agent fee", "Usually 1–2% of the price", "None"],
        ["Can the sale fall through?", "Yes, if the buyer's mortgage is refused", "No. We buy with our own money"],
      ],
    },
    numbers: [
      { value: "48", unit: "hours", label: "to a written offer" },
      { value: "4", unit: "weeks", label: "fastest transfer at the notary" },
      { value: "€0", unit: "", label: "agent fees" },
      { value: "0", unit: "", label: "tenants who have to move" },
    ],
    steps: {
      title: "Three steps. No viewings.",
      items: [
        { title: "Send the address", body: "Postcode and house number. That's enough to start." },
        { title: "Get a written offer", body: "We call you, check the leases and rent, and send an offer within 48 hours." },
        { title: "Sign at the notary", body: "On a date that suits you, from 4 weeks. We pay the notary costs." },
      ],
      link: "See the full process",
    },
    buy: {
      title: "From one apartment to a whole portfolio",
      body: "Single homes, apartments, buildings with several units, shops with homes above. Anywhere in the Netherlands, including properties that need work.",
      link: "See what we buy",
    },
    quotes: {
      title: "Landlords who sold to us",
      items: [
        {
          quote: "My tenant has lived there for 22 years. Every agent said I had to wait until she left. Huurbaken bought it with her in it, and she still pays the same rent.",
          name: "Marja Hoekstra",
          detail: "Sold a house in Haarlem",
        },
        {
          quote: "Nine apartments in one building. One offer, one appointment at the notary, done in five weeks.",
          name: "Erik Brouwer",
          detail: "Sold a building in Rotterdam",
        },
        {
          quote: "After the new rent rules my numbers didn't work anymore. The offer came in two days and they showed how they got to the price.",
          name: "Fatima El Amrani",
          detail: "Sold two apartments in Utrecht",
        },
      ],
    },
    faq: [
      { q: "Do my tenants have to leave?", a: "No. The lease moves to us with the same rent and terms. After the transfer we send your tenants a letter with our contact details." },
      { q: "Is the offer binding?", a: "Not for you. The offer is free and you can say no. If you say yes, we sign a purchase agreement and book the notary." },
      { q: "How do you set the price?", a: "We look at the rent, the lease terms, the condition of the property and recent sales nearby. The offer shows how we got to the number." },
      { q: "What does it cost me?", a: "Nothing. No agent fee, and we pay the notary and transfer costs. If you have a mortgage on the property, it's paid off from the sale price." },
    ],
  },

  how: {
    label: "How it works",
    title: "From address to notary in four steps.",
    sub: "Most sales are done within six weeks. Here's what happens, and what we need from you.",
    steps: [
      {
        time: "2 minutes",
        title: "You send the address",
        body: "Fill in the postcode and house number, and how we can reach you. More than one property? Mention it in the message, or send a list later.",
      },
      {
        time: "Within 1 working day",
        title: "We call you",
        body: "We ask about the tenants, the rent, when the leases started and the state of the property. We may ask for copies of the leases. No visit yet.",
      },
      {
        time: "Within 48 hours",
        title: "You get a written offer",
        body: "The price, the costs we pay and the earliest transfer date, with an explanation of how we got to the price. The offer is valid for 14 days. You can say no.",
      },
      {
        time: "From 4 weeks",
        title: "Transfer at the notary",
        body: "Choose your own notary or we suggest one. We visit once before the transfer, at a time your tenants agree to. The money is in your account on the day of transfer.",
      },
    ],
    needs: {
      title: "What we'll ask for",
      items: [
        "The lease contracts",
        "Current rent and service costs per unit",
        "The deposit amounts",
        "The energy label, if there is one",
        "For apartments: the owners' association (VvE) documents",
        "Maintenance problems you know about",
      ],
      note: "Don't have everything ready? That's fine. We can start with just the address.",
    },
    tenants: {
      title: "What changes for your tenants",
      body: "Nothing in their contract. Same rent, same terms, same deposit. After the transfer we send them a letter with our contact details and where to pay the rent from then on. Repairs go to us.",
      points: ["Same lease", "Same rent", "Same deposit", "One letter from us"],
    },
    faq: [
      { q: "How long is the offer valid?", a: "14 days. If you need more time, ask us." },
      { q: "Can I choose the transfer date?", a: "Yes. From 4 weeks after you accept, or later if you prefer. Some landlords wait until January for tax reasons." },
      { q: "Do you need to see inside?", a: "Once, before the transfer, at a time your tenants agree to. The offer itself is based on the papers and the address." },
      { q: "What if a tenant is behind on rent?", a: "Tell us when we call. We still buy. We take it into account in the price and take over the case." },
    ],
  },

  buy: {
    label: "What we buy",
    title: "We buy what other buyers skip.",
    sub: "Rented homes and buildings anywhere in the Netherlands, from one apartment to a full portfolio, with the tenants in place.",
    types: [
      { key: "house", title: "Single-family homes", body: "Terraced houses, corner houses, semi-detached. On a private or social lease." },
      { key: "apartment", title: "Apartments", body: "A single apartment in a building with an owners' association (VvE), or an upstairs or downstairs flat." },
      { key: "building", title: "Whole buildings", body: "A building with several rented units, including canal houses split into flats." },
      { key: "portfolio", title: "Portfolios", body: "Several properties in one deal, also in different cities. One offer for everything, or per property." },
      { key: "mixed", title: "Shops with homes above", body: "A shop or office on the ground floor with rented homes above it." },
      { key: "work", title: "Homes that need work", body: "Old kitchens, damp, foundation questions. We price it in. You don't have to fix anything first." },
    ],
    reasons: {
      title: "Why landlords sell to us",
      items: [
        { title: "New rent rules", body: "Since the Affordable Rent Act (Wet betaalbare huur) took effect in July 2024, many homes have a maximum rent. For some landlords the numbers no longer add up." },
        { title: "Tax", body: "Changes to box 3 tax have made renting out less attractive for many private owners." },
        { title: "Retirement", body: "You've managed tenants for 30 years and want to stop." },
        { title: "Inheritance", body: "You inherited a rented home and don't want to be a landlord. More than one heir? We deal with all of you." },
        { title: "Big repairs coming", body: "A new roof, foundation work or the energy label. You'd rather sell than pay for it." },
        { title: "A difficult tenancy", body: "Late rent or a dispute. We take the property over as it is." },
      ],
    },
    where: {
      title: "Where we buy",
      body: "Everywhere in the Netherlands. Most of our purchases are in and around these cities:",
      cities: ["Amsterdam", "Rotterdam", "The Hague", "Utrecht", "Haarlem", "Leiden", "Eindhoven", "Groningen", "Arnhem", "Nijmegen", "Zwolle", "Maastricht"],
    },
    not: {
      title: "What we don't buy",
      body: "Empty homes (an agent will get you more for those), holiday homes, and property outside the Netherlands.",
    },
  },

  about: {
    label: "About us",
    title: "Buying rented homes is all we do.",
    sub: "Huurbaken was started in Amsterdam in 2014 by two former property managers. They kept meeting landlords who couldn't sell because of the tenants. So they started buying those homes themselves.",
    name: {
      title: "Why the name Huurbaken?",
      body: "Huur means rent. A baken is a beacon: the fixed marker on the Dutch coast that ships steer by. Selling a rented property has a lot of moving parts. We want to be the one fixed point in it.",
    },
    facts: [
      { value: "2014", label: "founded in Amsterdam" },
      { value: "12", label: "provinces we buy in" },
      { value: "14", label: "people on the team" },
      { value: "100%", label: "own money, no bank needed" },
    ],
    values: {
      title: "How we work",
      items: [
        { title: "We buy with our own money", body: "There's no financing condition in our contracts. If we sign, we buy." },
        { title: "We explain the price", body: "Every offer shows how we got to the number: rent, lease, condition and local sales." },
        { title: "We keep the leases", body: "We don't push tenants out after the sale. We take over the leases and the repairs." },
      ],
    },
    team: {
      title: "The people you'll talk to",
      items: [
        { initials: "SV", name: "Sanne Visser", role: "Co-founder, purchasing" },
        { initials: "JB", name: "Joris Bakker", role: "Co-founder, finance" },
        { initials: "NJ", name: "Noor Jansen", role: "Tenant contact" },
        { initials: "DS", name: "Daan Smit", role: "Legal and notary" },
      ],
    },
  },

  offer: {
    label: "Get an offer",
    title: "Get a written offer within 48 hours.",
    sub: "Free and without obligation. Fill in the address and how we can reach you. We'll call you within one working day.",
    nextTitle: "What happens next",
    next: [
      "We call you within one working day.",
      "You get a written offer within 48 hours.",
      "You decide. If you say yes, we book the notary.",
    ],
    callTitle: "Prefer to call?",
  },

  notFound: {
    title: "This page doesn't exist.",
    body: "The link may be old or mistyped.",
    home: "Go to the homepage",
  },
};

export type Dict = typeof en;
