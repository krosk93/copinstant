import type { Dictionary } from "./es";

export const en: Dictionary = {
  localeName: "English",
  otherLocaleName: "Español",
  htmlLang: "en",
  meta: {
    home: {
      title: "Copinstant · Family-run copy shop in León",
      description:
        "Family-run copy shop in León: printing and photocopies in a flash, binding, lamination, doctoral theses and stationery. Order online and collect within the hour.",
    },
    print: {
      title: "Printing and photocopies in León · Copinstant",
      description:
        "Black & white or colour printing and photocopies, A4 and A3, with per-copy prices and rates that drop as you print more. Order online and collect in León within the hour.",
    },
    binding: {
      title: "Binding in León: spiral, thermal, PUR and sewn · Copinstant",
      description:
        "Binding for notes, projects and theses in León. Metal spiral, thermal, PUR glue and sewn binding, while you wait or within 24 hours.",
    },
    stationery: {
      title: "Stationery and office supplies in León · Copinstant",
      description:
        "Notebooks, pens, filing and office supplies. Shop online and collect in store or get it delivered to your door.",
    },
    thesis: {
      title: "Doctoral thesis printing and binding in León · Copinstant",
      description:
        "Print and bind your doctoral thesis in León: A5, A4 and 17 × 24 cm, hard or soft cover, PUR or sewn, with a pre-print check included.",
    },
    contact: {
      title: "Contact and opening hours · Copinstant León",
      description:
        "Visit us at C. Jaime Balmes, 8, Bajo, 24007 León. Phone 605 31 30 89, email copinstant@hotmail.com and store opening hours.",
    },
  },
  nav: {
    print: "Printing",
    binding: "Binding",
    stationery: "Stationery",
    thesis: "Thesis",
    contact: "Contact",
    order: "Order online",
    phone: "605 31 30 89",
    menu: "Open menu",
    close: "Close menu",
    language: "Change language",
    home: "Copinstant, home",
    topNote: "Online printing 24/7 · Pickup in 1 hour",
    topLocation: "La Palomera · León",
    main: "Main navigation",
  },
  common: {
    orderOnline: "Order online",
    uploadFiles: "Upload files",
    seePrices: "See prices",
    contact: "Contact",
    call: "Call",
    email: "Email us",
    address: "Address",
    hours: "Opening hours",
    from: "From",
    perCopy: "per copy",
    perBinding: "per binding",
    copies: "Copies",
    storePrice: "Store",
    webPrice: "Online",
    indicative: "Indicative price, VAT included.",
    openShop: "Go to the online shop",
    seeAll: "See all",
    backHome: "Back to home",
    thesisCta: "Prepare my thesis",
    moreInfo: "More information",
    external: "Opens in a new tab",
    skipToContent: "Skip to content",
    shopNote: "Online orders at imprime.copinstant.com",
  },
  family: {
    eyebrow: "Family-run business",
    title: "Local roots, trusted service.",
    description:
      "Copinstant is a family-run copy shop in La Palomera. Friendly service, clear prices and a job done properly. If you have a question or a special job, we'll help you at the counter.",
    points: ["Personal service", "Clear prices", "In La Palomera"],
    bannerTitle: "A family business, real service.",
    bannerText:
      "We're local and we treat every customer the way they deserve. Tell us what you need.",
    bannerCta: "Talk to us",
  },
  home: {
    hero: {
      eyebrow: "Family-run copy shop in León · La Palomera",
      title: "Printing, binding and stationery in León.",
      accent: "In a flash.",
      description:
        "Upload your files, we print them and you pick them up within the hour. We also bind your thesis, laminate documents and stock your desk — no queues, no hassle.",
      primary: "Upload files",
      secondary: "See prices",
      callHint: "Rather talk to us?",
      badges: ["Family-run", "Ready in 1 hour", "Home delivery", "Online 24/7"],
      stats: [
        { value: "1 h", label: "to pick up your order" },
        { value: "€0.035", label: "per B&W copy online" },
        { value: "4", label: "binding finishes" },
      ],
      imageBadge: { value: "1 h", label: "express pickup" },
      imageNote: "Copy shop in León",
      imageAlt: "Copinstant shelves filled with colourful notebooks and folders",
    },
    services: {
      eyebrow: "Services",
      title: "Everything you need, under one roof.",
      description:
        "From today's lecture notes to your final project. If it can be printed, bound or laminated, we do it here.",
      items: [
        {
          key: "print",
          number: "01",
          title: "Printing and photocopies",
          description:
            "Notes, documents, plans and posters in black & white or colour. A4 and A3, with prices that drop as you print more.",
          tags: ["B&W from €0.035", "Colour from €0.20"],
          href: "/impresion",
        },
        {
          key: "binding",
          number: "02",
          title: "Binding",
          description:
            "Metal spiral, thermal, PUR glue and sewn. For notes, projects, reports and theses with a print-shop finish.",
          tags: ["While you wait or 24 h", "From €1.50"],
          href: "/encuadernacion",
        },
        {
          key: "stationery",
          number: "03",
          title: "Stationery",
          description:
            "Notebooks, pens, filing and office supplies. Collect in store with no queue or have it delivered.",
          tags: ["Physical store", "Home delivery"],
          href: "/papeleria",
        },
        {
          key: "thesis",
          number: "04",
          title: "Doctoral theses",
          description:
            "Hard or soft cover, PUR glue or sewn binding and a pre-print check included. Your thesis, ready to submit.",
          tags: ["A5 · A4 · 17×24", "Check included"],
          href: "/tesis",
        },
      ],
    },
    calculator: {
      eyebrow: "Calculator",
      title: "Work out your print job before ordering.",
      description:
        "Choose copy type, size and quantity. We show you the price instantly, both in store and online.",
      colorLabel: "Colour",
      bwLabel: "Black & white",
      sizeLabel: "Size",
      quantityLabel: "Number of copies",
      modeLabel: "Where are you ordering?",
      storeMode: "In store",
      webMode: "Online",
      unitPrice: "Price per copy",
      total: "Estimated total",
      saving: "You save",
      note: "Indicative price, VAT included. The final quote is confirmed before printing.",
      cta: "Order online",
      emailCta: "Send by email",
      webHint: "The online price applies to orders placed in the web shop.",
      promo:
        "Got a special job? We're a family-run shop and we'll help you sort it.",
      quantityChips: ["10", "50", "100", "500"],
    },
    steps: {
      eyebrow: "How it works",
      title: "From your file to the counter in three steps.",
      description: "No endless sign-ups, no waiting around. It's that easy.",
      items: [
        {
          step: "01",
          title: "Upload your file",
          description:
            "Order in the online shop or send it to copinstant@hotmail.com. We accept PDF, Word, JPG and more.",
        },
        {
          step: "02",
          title: "We get it ready",
          description:
            "We check the file, adjust the print settings and let you know if something doesn't add up — before using any paper.",
        },
        {
          step: "03",
          title: "Pick it up in 1 hour",
          description:
            "Drop by Jaime Balmes, 8 when it's ready. Or choose home delivery if that's easier.",
        },
      ],
    },
    pricing: {
      eyebrow: "Prices",
      title: "Clear prices. No small print.",
      description:
        "Per-copy rates, VAT included. The more you print, the less you pay.",
      cards: [
        {
          title: "Black & white",
          price: "€0.035",
          unit: "per A4 copy online",
          details: ["In store from €0.04", "Single online price"],
          href: "/impresion",
          featured: false,
        },
        {
          title: "Colour",
          price: "€0.20",
          unit: "per A4 copy online",
          details: ["In store from €0.25", "Multi-copy from €0.95"],
          href: "/impresion",
          featured: true,
        },
      ],
      note: "Online prices apply to orders placed in the web shop.",
      cta: "See all rates",
    },
    thesis: {
      eyebrow: "Doctoral theses",
      title: "A thesis worthy of your work.",
      description:
        "We print and bind theses in A5, A4 and 17 × 24 cm, with hard or soft cover and PUR or sewn finishes.",
      bullets: [
        "Pre-print check included",
        "Hard or soft cover",
        "PUR glue and sewn binding",
        "Professional finish for submission",
      ],
      cta: "See thesis options",
      note: "No-obligation quote.",
      imageAlt: "Three doctoral theses bound by Copinstant",
    },
    stationery: {
      eyebrow: "Stationery",
      title: "Your neighbourhood stationery shop, online too.",
      description:
        "Notebooks, pens, filing and office supplies. Collect your order without queueing or have it delivered.",
      categories: ["Notebooks", "Writing", "Filing", "Office", "Art", "Gifts"],
      cta: "Browse the online catalogue",
      note: "Home delivery available at an extra cost.",
    },
    faq: {
      eyebrow: "FAQ",
      title: "What people ask us most.",
      items: [
        {
          q: "Can I print without signing up?",
          a: "Online orders require a free account in the web shop. If you prefer, email us your files or bring them on a USB stick and we'll print them at the counter.",
        },
        {
          q: "How long does an order take?",
          a: "Most print jobs are ready within an hour. Binding and theses may need 24 hours; we'll confirm when you place the order.",
        },
        {
          q: "Which file formats do you accept?",
          a: "PDF is ideal so everything looks exactly as you see it. We also work with Word, PowerPoint, JPG and PNG. If in doubt, email us before uploading.",
        },
        {
          q: "Do you deliver to your home?",
          a: "Yes, at an extra cost. You can also collect your order free of charge in store, with no queue.",
        },
        {
          q: "How does online pricing work?",
          a: "Black & white copies start at €0.035 and colour at €0.20. The price is calculated when you upload your file and the final quote is confirmed before printing.",
        },
        {
          q: "Do you print doctoral theses?",
          a: "Yes. In A5, A4 and 17 × 24 cm, with hard or soft cover, PUR glue or sewn binding. The price includes a short pre-print check so it looks perfect.",
        },
      ],
    },
    location: {
      eyebrow: "Find us",
      title: "In the heart of La Palomera.",
      description:
        "We're at Jaime Balmes, 8, a stone's throw from the city centre. Come and collect your order or ask us anything you need.",
      mapCta: "Get directions",
      hoursTitle: "Opening hours",
      hoursNote: "Online orders can be collected during all store opening hours.",
      orderTitle: "Ordering online?",
      orderText: "Upload your files and collect them when they're ready.",
      phoneTitle: "A quick question?",
      phoneText: "Give us a call and we'll help you right away.",
    },
    cta: {
      eyebrow: "Let's go",
      title: "Got something to print?",
      description:
        "Upload it to the online shop and collect it today at Jaime Balmes, 8. If it's urgent, call us and we'll sort it together.",
      primary: "Upload files",
      secondary: "Call 605 31 30 89",
    },
  },
  print: {
    hero: {
      eyebrow: "Printing and photocopies",
      title: "Sharp prints, at the best price in León.",
      description:
        "Photocopies, notes, plans and documents in black & white or colour. A4 and A3, with rates that drop as you print more.",
      badges: ["A4 and A3", "B&W and colour", "Ready in 1 h", "Home delivery"],
    },
    pricing: {
      eyebrow: "Rates",
      title: "Per-copy prices.",
      description:
        "Store price and online price. Choose whichever suits you best.",
      note: "VAT included. Online prices apply to orders placed in the web shop.",
    },
    extras: {
      eyebrow: "Finishing",
      title: "Lamination, scanning and cutting.",
      description:
        "The little details that make a difference. Add them to your print order.",
      laminate: "Lamination",
      scan: "Scanning",
      cut: "Cutting",
    },
    formats: {
      eyebrow: "Formats",
      title: "Paper, size and finish.",
      description:
        "We work with the usual formats and with the ones you need to stand out.",
      items: [
        {
          title: "A4 and A3",
          description:
            "The familiar size for notes and documents, and large format for plans, posters and sheets.",
        },
        {
          title: "Black & white or colour",
          description:
            "From economical drafts to full-colour presentations with print-shop quality.",
        },
        {
          title: "Standard and special paper",
          description:
            "Standard, recycled, satin or heavier stock. Ask us which suits the job best.",
        },
        {
          title: "Lamination and cutting",
          description:
            "Protect your documents with A4, A3 or ID-card lamination and finish with a custom cut.",
        },
      ],
    },
    cta: {
      eyebrow: "Ready to print",
      title: "Upload your file and we'll take it from there.",
      description:
        "Instant price, a check before printing and pickup within the hour in La Palomera.",
      primary: "Order online",
      secondary: "See binding",
    },
  },
  binding: {
    hero: {
      eyebrow: "Binding",
      title: "Your documents, bound to last.",
      description:
        "Notes, projects, reports and theses. Four finishes, while you wait or within 24 hours, with the durability of a neighbourhood print shop.",
      badges: ["Spiral", "Thermal", "PUR", "Sewn"],
    },
    types: {
      eyebrow: "Finishes",
      title: "Four ways to bind.",
      description:
        "We'll help you choose the right finish for the use, thickness and budget.",
      items: [
        {
          key: "spiral",
          title: "Metal spiral",
          description:
            "The most practical option for notes and projects. Opens 360° and lets you add or remove pages.",
          bestFor: "Notes, projects and manuals",
          price: "From €1.50",
          tag: "Most popular",
        },
        {
          key: "thermal",
          title: "Thermal",
          description:
            "A clean finish with a square spine. Elegant, lightweight and perfect for everyday documents.",
          bestFor: "Reports, portfolios and dissertations",
          price: "From €2.40",
          tag: "",
        },
        {
          key: "pur",
          title: "PUR glue",
          description:
            "Very strong and flexible. The choice for theses and books that will be read many times.",
          bestFor: "Theses and heavily used books",
          price: "On request",
          tag: "Maximum strength",
        },
        {
          key: "sewn",
          title: "Sewn",
          description:
            "Thread-sewn binding, the most elegant and durable finish for your doctoral thesis.",
          bestFor: "Doctoral theses and special editions",
          price: "On request",
          tag: "Premium finish",
        },
      ],
    },
    priceTable: {
      eyebrow: "Rates",
      title: "Spiral and thermal prices.",
      description:
        "The price depends on the number of sheets. If you have a special project, just ask.",
      spiralTitle: "Spiral binding",
      thermalTitle: "Thermal binding",
      coils: "Spiral",
      sheets: "Sheets",
      sameDay: "While you wait",
      nextDay: "24 h / online",
      count: "Bindings",
      note: "Prices per binding, VAT included. For thicker documents, ask us for a quote.",
    },
    cta: {
      eyebrow: "No surprises",
      title: "Tell us what you have and we'll tell you how to bind it.",
      description:
        "Send us the file or drop by the store. We'll recommend the finish that suits it best.",
      primary: "Order online",
      secondary: "Contact us",
    },
  },
  stationery: {
    hero: {
      eyebrow: "Stationery",
      title: "Desk supplies, just around the corner.",
      description:
        "Notebooks, pens, folders and everything you need to study or work. Shop online and collect in store.",
      badges: ["Physical store", "Home delivery", "Real advice"],
    },
    categories: {
      eyebrow: "Categories",
      title: "From notebook to filing cabinet.",
      description:
        "We stock the essentials and the things you won't find just anywhere. If you can't see it, ask us.",
      items: [
        { title: "Notebooks and pads", description: "Lined, squared, plain and in every size." },
        { title: "Writing", description: "Pens, markers, pencils and refills from the brands you know." },
        { title: "Filing and folders", description: "Folders, sleeves, dividers and boxes to keep everything in order." },
        { title: "Office", description: "Staplers, clips, calculators and everyday supplies." },
        { title: "Art and crafts", description: "Paper, paint and tools to let your creativity run wild." },
        { title: "Gifts", description: "Useful, lovely little things for teachers, colleagues or yourself." },
      ],
    },
    shipping: {
      eyebrow: "How to buy",
      title: "Three ways to take it home.",
      description: "Choose whichever suits you. We'll handle the rest.",
      items: [
        {
          title: "Collect in store",
          description: "Order online and collect at Jaime Balmes, 8 with no queue.",
        },
        {
          title: "Home delivery",
          description: "We'll deliver to your door at an extra cost. We confirm the timing when you order.",
        },
        {
          title: "Come and see",
          description: "Drop by the store and we'll advise you on the supplies you need.",
        },
      ],
    },
    cta: {
      eyebrow: "Online shop",
      title: "All your supplies, one click away.",
      description:
        "Shop in the online catalogue and collect in store or have your order delivered.",
      primary: "Go to the catalogue",
      secondary: "Contact us",
    },
  },
  thesis: {
    hero: {
      eyebrow: "Doctoral theses",
      title: "Your thesis, printed and bound as it deserves.",
      description:
        "A5, A4 and 17 × 24 cm, hard or soft cover, PUR glue or sewn. We check the file before printing so the result lives up to your work.",
      badges: ["Check included", "Hard or soft cover", "PUR and sewn", "No-obligation quote"],
    },
    formats: {
      eyebrow: "Options",
      title: "Choose the finish for your thesis.",
      description:
        "Every university and every panel has its preferences. We'll help you meet them all.",
      cards: [
        {
          title: "Formats",
          items: ["A5", "A4", "17 × 24 cm", "Other sizes on request"],
        },
        {
          title: "Covers",
          items: ["Soft cover", "Hard cover", "Matte or gloss finish", "Colour printing"],
        },
        {
          title: "Binding",
          items: ["PUR glue", "Thread-sewn", "Square spine", "Professional finish"],
        },
      ],
    },
    included: {
      eyebrow: "Included",
      title: "A check before we print.",
      description:
        "The price includes a short file check to make sure it looks great. If we spot something odd, we'll tell you before using any paper.",
      bullets: [
        "We check size, margins and orientation",
        "We make sure the pages are in order",
        "We confirm the quote before printing",
        "Finish ready to submit",
      ],
      imageAlt: "Doctoral theses with hard and soft covers",
    },
    process: {
      eyebrow: "Process",
      title: "From defence to submission.",
      steps: [
        { step: "01", title: "Send us the PDF", description: "Email us or upload the file to the online shop with your preferred format and cover." },
        { step: "02", title: "We check and quote", description: "We review the file and confirm price and timing." },
        { step: "03", title: "We print and bind", description: "We take care of every detail and let you know when it's ready to collect." },
      ],
      cta: "Request a quote",
      secondary: "Call us",
    },
    cta: {
      eyebrow: "Let's start",
      title: "Your thesis, ready to submit.",
      description:
        "Tell us the format, cover and number of copies. We'll give you a price and timing as soon as possible.",
      primary: "Request a quote",
      secondary: "Call us",
    },
  },
  contact: {
    hero: {
      eyebrow: "Contact",
      title: "Let's talk.",
      description:
        "We're a family-run business in La Palomera. A special job, a thesis or a question about your order? Email us, call us or drop by the store.",
    },
    cards: {
      phone: "Phone",
      phoneNote: "Monday to Friday, mornings and afternoons.",
      email: "Email",
      emailNote: "We'll reply as soon as we can.",
      address: "Address",
      addressNote: "C. Jaime Balmes, 8, Bajo · 24007 León",
      hours: "Opening hours",
      hoursNote: "Saturdays 10:00 to 14:00. Closed on Sundays.",
    },
    map: {
      title: "Getting here",
      description:
        "We're in the La Palomera neighbourhood, a short walk from León city centre. You can come by public transport or park nearby.",
      cta: "Open in Google Maps",
    },
    order: {
      eyebrow: "Online orders",
      title: "Rather not come to the store?",
      description:
        "Upload your files to the online shop, choose pickup or delivery and we'll let you know when it's ready.",
      cta: "Go to the online shop",
      emailCta: "Send files by email",
    },
    special: {
      title: "Special jobs",
      text: "Theses, reports, portfolios, plans or large runs. Tell us what you need and we'll prepare a no-obligation quote.",
    },
  },
  footer: {
    tagline:
      "Family-run copy shop in León. Photocopies, printing, binding and stationery. Fast, friendly and hassle-free.",
    servicesTitle: "Services",
    contactTitle: "Contact",
    hoursTitle: "Opening hours",
    legalTitle: "Legal",
    legalNotice: "Legal notice and terms",
    privacy: "Privacy",
    terms: "Purchase terms",
    madeIn: "Made in León",
    rights: "All rights reserved.",
    weekdays: "Monday to Friday",
    saturday: "Saturday",
    sunday: "Sunday",
    closed: "Closed",
    shopNote: "Online orders handled at imprime.copinstant.com",
  },
  notFound: {
    title: "This page came out blank.",
    description:
      "We couldn't find what you were looking for. Go back home or drop by the store — we'll be glad to help.",
    cta: "Back to home",
  },
};
