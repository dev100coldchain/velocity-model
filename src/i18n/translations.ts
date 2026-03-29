export type Locale = "en" | "fr";

export const translations = {
  en: {
    nav: {
      bridge: "UK–Paris Express *** P R O T O T Y P E - T E S T I N G ***",
      exportCta: "Export from Bristol",
      importCta: "Import to France",
    },
    urgency: {
      label: "Velocity meter — current shipment",
      live: "Live",
      pctAvailable: "{pct}% pallet space available for this shipment",
      meterAria: "Share of pallet capacity still available for this shipment",
    },
    hero: {
      headlineLine1: "Save big with UK Craft.",
      headlineLine2: "Brewery Direct Pricing.",
      sub:
        "No distributor inefficiencies to pay for. Just transparent UK brewery direct pricing and a flat logistics fee. Actual market exchange rates for £ to €. The distributor tax is dead.",
      storageTitle: "Warehouse model",
      storageDays: "14 days",
      storageCost: "Middleman tax",
      storageBeer: "Older beer - diminishing customer value",
      velocityTitle: "Zero Drag model",
      velocityHours: "72 hours",
      velocityCheaperLead: "Middleman tax ",
      velocityCheaperEmphasis: "Offloaded!",
      velocityFresh: "Ultra-fresh - max customer value",
      ctaExport: "Export from Bristol",
      ctaImport: "Import to France",
    },
    transparency: {
      title: "Why is UK craft beer so expensive?",
      lead:
        "Traditional distributors add a big margin on top of UK brewery export pricing and let beer sit for weeks before it gets to you.",
      killed: "Offload the markup. Catch the Wave. Ride the velocity.",
      body:
        "Brewery-direct pricing. One fixed service fee. Catch the Wave — offload the distributor drag.",
    },
    dual: {
      title: "Dual-track value",
      suppliers: "For UK craft breweries",
      buyers: "For French outlets",
      supplier1:
        "Cash-positive: proforma orders; increasing volumes.",
      supplier2:
        "Administration savings: no EMCS, streamlined Duty Paid exports with optimal offset on monthly return.",
      supplier3:
        "Grow and protect brand value: Beer arrives at peak in the must-go-to destinations.",
      buyer1: "At-cost pricing: UK export direct plus transparent fixed fee by zone. French excise duty paid.",
      buyer2:
        "Ultra-freshness: 72-hours from brewery to Paris so your beer pours just like the brewery taproom.",
      buyer3:
        "You're on the Wave: Let current brewery social media and marketing do the heavy lifting.",
      ctaSupplier: "Apply to catch the Wave",
      ctaBuyer: "Reserve your pallet on the next Wave",
    },
    wave: {
      title: "How the wave works",
      subtitle: "Offload. Catch. Ride. Sync.",
      items: [
        {
          label: "OFFLOAD",
          description:
            "Remove the 50% markup. Immediate profit margin increase.",
        },
        {
          label: "CATCH",
          description:
            "Join the 72-hour Wave. Direct-from-tank freshness.",
        },
        {
          label: "RIDE",
          description:
            "Lean into the 72-hour cold-chain. No warehouses, no dwell-time.",
        },
        {
          label: "SYNC",
          description:
            "Align with UK marketing. Maximum sales velocity and relevance.",
        },
      ],
    },
    calculator: {
      title: "See how much distributor markup you can save",
      hint:
        "Compare distributor pricing (50% markup on direct price) with Zero Drag (direct price + fixed pallet fee).",
      minOrderNote:
        "Minimum order: €1,500 revenue for UK brewery (Direct UK brewery export price €)",
      exwLabel: "Direct UK brewery export price €",
      zoneLabel: "Select Zone — Zero Drag fixed pallet fee",
      zone1: "Zone 1 — Île-de-France — €449",
      zone2: "Zone 2 — La Province — €499",
      zone3: "Zone 3 — International / Paris Hub — €399",
      shippingNote:
        "Traditional distributor pricing at 50% markup on UK brewery direct export prices",
      tradLabel: "Select distributor markup — % on brewery price",
      landedTrad: "Traditional distribution margin ({markup}% × BREWERY PRICE)",
      landedZd: "Zero Drag (fixed pallet fee only — excludes direct brewery price)",
      totalSavings: "Savings vs. traditional",
      formulaNote:
        "Savings = 50% UK brewery direct export prices — i.e. the 50% distribution markup on your UK brewery direct value, LESS the Zero Drag fixed pallet fee.",
    },
    form: {
      title: "Ready to join the next 72-hour wave?",
      name: "Your name",
      email: "Email",
      role: "I am a",
      roleBrewery: "UK brewery",
      roleBar: "French bar",
      roleShop: "French bottle shop",
      company: "Company name",
      pain: "What is your biggest pain point?",
      painShipping: "High shipping costs",
      painUnreliableDelivery: "Unreliable delivery",
      painPaper: "Complexity & paperwork",
      painDistributorPrices: "High distributor prices",
      painBeerArrivingOverAMonthOld: "Beer arriving over a month old",
      painCustomerService: "Customer service",
      painStock: "Can't get the stock I want",
      volume: "Anticipated monthly volume (Euro pallets)",
      message: "Message (optional)",
      messagePlaceholder: "You are welcome to add a message here ...",
      submit: "Start the conversation",
      formSending: "Sending…",
      formEndpointMissing:
        "Form endpoint is not configured. Set VITE_APPS_SCRIPT_URL in your environment.",
      formSubmitError: "Could not send your message. Please try again.",
      thanks: "Thanks — we’ll match you on the next wave.",
    },
    footer: {
      cold: "Temperature controlled (cold chain)",
      customs: "CDS / customs integrated",
      bond: "Direct-to-bond delivery",
      tagline: "Kinetic orchestration. Priced at cost.",
    },
  },
  fr: {
    nav: {
      bridge: "UK–Paris Express *** P R O T O T Y P E - T E S T I N G ***",
      exportCta: "Exporter depuis Bristol",
      importCta: "Importer vers la France",
    },
    urgency: {
      label: "Compteur vélocité — envoi en cours",
      live: "En direct",
      pctAvailable:
        "{pct} % d’espace palette disponible pour cet envoi",
      meterAria:
        "Part de la capacité palette encore disponible pour cet envoi",
    },
    hero: {
      headlineLine1: "Économisez fort avec UK Craft.",
      headlineLine2: "Prix Direct Brasserie.",
      sub:
        "Pas d’inefficacités distributeur à payer. Prix direct brasserie UK transparent et forfait logistique fixe. Taux de change £/€ au cours du marché. La taxe du distributeur est morte.",
      storageTitle: "Modèle entrepôt",
      storageDays: "14 jours",
      storageCost: "Taxe intermédiaire",
      storageBeer: "Bière plus ancienne - valeur client en baisse",
      velocityTitle: "Modèle Zero Drag",
      velocityHours: "72 heures",
      velocityCheaperLead: "Taxe intermédiaire ",
      velocityCheaperEmphasis: "Déleste !",
      velocityFresh: "Ultra-fraîche - valeur client max",
      ctaExport: "Exporter depuis Bristol",
      ctaImport: "Importer vers la France",
    },
    transparency: {
      title: "Pourquoi la bière craft britannique est-elle si chère ?",
      lead:
        "Les distributeurs ajoutent une forte marge sur le prix d’export des brasseries UK et laissent la bière stagner des semaines avant qu’elle vous parvienne.",
      killed: "Délestez la marge. Prenez la Vague. Roulez la vélocité.",
      body:
        "Prix direct brasserie. Un seul forfait de service. Prenez la Vague — délestez la friction distributeur.",
    },
    dual: {
      title: "Valeur double piste",
      suppliers: "Pour les brasseries craft UK",
      buyers: "Pour les points de vente français",
      supplier1:
        "Trésorerie positive : proforma ; volumes croissants.",
      supplier2:
        "Économies administratives : pas d’EMCS, exports Duty Paid simplifiés avec compensation optimale sur la déclaration mensuelle.",
      supplier3:
        "Développez et protégez la valeur de marque : la bière arrive à son apogée dans les destinations incontournables.",
      buyer1:
        "Prix au coût : export direct UK + forfait transparent par zone. Les droits d’accises acquittés en France.",
      buyer2:
        "Ultra-fraîcheur : 72 h de la brasserie à Paris — votre bière coule comme au taproom de la brasserie.",
      buyer3:
        "Vous êtes sur la Vague : laissez les réseaux sociaux et le marketing des brasseries faire le gros du travail.",
      ctaSupplier: "Postuler pour prendre la Vague",
      ctaBuyer: "Réservez votre palette sur la prochaine Vague",
    },
    wave: {
      title: "Comment fonctionne la vague",
      subtitle: "Offload. Catch. Ride. Sync.",
      items: [
        {
          label: "OFFLOAD",
          description:
            "Supprimez la marge de 50 %. Hausse immédiate de la marge brute.",
        },
        {
          label: "CATCH",
          description:
            "Rejoignez la vague 72 h. Fraîcheur direct cuve.",
        },
        {
          label: "RIDE",
          description:
            "Capitalisez sur la chaîne du froid 72 h. Pas d’entrepôts, pas de temps d’immobilisation.",
        },
        {
          label: "SYNC",
          description:
            "Alignement sur le marketing UK. Vélocité commerciale et pertinence maximales.",
        },
      ],
    },
    calculator: {
      title: "Voyez combien de marge distributeur vous pouvez économiser",
      hint:
        "Comparez le prix distributeur (marge 50 % sur prix direct) au Zero Drag (prix direct + forfait palette).",
      minOrderNote:
        "Commande minimum : 1 500 € de chiffre d’affaires pour la brasserie UK (prix d’export direct brasserie UK €)",
      exwLabel: "Prix d’export direct brasserie UK €",
      zoneLabel: "Sélectionnez la zone — forfait palette fixe Zero Drag",
      zone1: "Zone 1 — Île-de-France — 449 €",
      zone2: "Zone 2 — La Province — 499 €",
      zone3: "Zone 3 — International / Paris Hub — 399 €",
      shippingNote:
        "Tarification distributeur traditionnelle à 50 % de marge sur les prix d’export direct brasserie UK",
      tradLabel: "Sélectionnez la marge distributeur — % sur le prix brasserie",
      landedTrad: "Marge distribution traditionnelle ({markup} % × PRIX BRASSERIE)",
      landedZd: "Zero Drag (forfait palette fixe uniquement — hors prix direct brasserie)",
      totalSavings: "Économies vs. traditionnel",
      formulaNote:
        "Économies = 50 % des prix d’export direct brasserie UK — soit la marge distribution 50 % sur votre valeur directe brasserie UK, MOINS le forfait palette fixe Zero Drag.",
    },
    form: {
      title: "Prêt à rejoindre la prochaine vague 72 h ?",
      name: "Votre nom",
      email: "E-mail",
      role: "Je suis",
      roleBrewery: "Brasserie UK",
      roleBar: "Bar français",
      roleShop: "Caviste français",
      company: "Nom de l’entreprise",
      pain: "Votre principale difficulté ?",
      painShipping: "Frais de transport élevés",
      painUnreliableDelivery: "Livraisons peu fiables",
      painPaper: "Complexité et paperasse",
      painDistributorPrices: "Prix distributeurs élevés",
      painBeerArrivingOverAMonthOld: "Bière arrivant avec plus d’un mois",
      painCustomerService: "Service client",
      painStock: "Je n’obtiens pas le stock que je veux",
      volume: "Volume mensuel anticipé (palettes Euro)",
      message: "Message (facultatif)",
      messagePlaceholder: "Une précision à nous transmettre ?",
      submit: "Lancer la conversation",
      formSending: "Envoi…",
      formEndpointMissing:
        "Point de terminaison du formulaire non configuré. Définissez VITE_APPS_SCRIPT_URL dans l’environnement.",
      formSubmitError: "Envoi impossible. Veuillez réessayer.",
      thanks: "Merci — nous vous mettrons en relation sur la prochaine vague.",
    },
    footer: {
      cold: "Température contrôlée (chaîne du froid)",
      customs: "CDS / douanes intégrés",
      bond: "Livraison directe vers l’entrepôt sous douane",
      tagline: "Orchestration cinétique. Tarifé au coût.",
    },
  },
} as const;
