"use client"

import { MasterclassPage, type MasterclassConfig, type MasterclassContent, type MasterclassEditable, type MasterclassSession } from "@/components/masterclass-page"
import { TESTIMONIALS, type Lang } from "@/lib/seminar-testimonials"

/* ==========================================================================
 * Settings you can edit. Any value left as `null` is simply not shown.
 * ========================================================================== */

/**
 * One Stripe payment link per date (must charge 299 €, book included).
 * TODO: both dates still point to the former single link; replace each with its own link.
 * Set `soldOut: true` to show a date as "Complet" and disable it.
 */
const SESSIONS: MasterclassSession[] = [
  {
    id: "2027-01-18",
    paymentUrl: "https://buy.stripe.com/6oU4gzcBkczT8xSgmc0co01?client_reference_id=masterclass-2027-01-18",
    soldOut: false,
  },
  {
    id: "2027-02-23",
    paymentUrl: "https://buy.stripe.com/6oU4gzcBkczT8xSgmc0co01?client_reference_id=masterclass-2027-02-23",
    soldOut: false,
  },
]

/** Seats per session, e.g. 12. */
const SEATS_PER_SESSION: number | null = 10

/** Number of salespeople and leaders trained so far, e.g. 400. */
const TRAINED_COUNT: number | null = null

/** Name of the testimonial shown right under the hero (removed from the main list). */
const FEATURED_TESTIMONIAL = "Sonia Mancy"

const PRACTICAL: MasterclassConfig["practical"] = {
  address: null,
  lunchIncluded: null,
}

const EDITABLE: Record<Lang, MasterclassEditable> = {
  fr: {
    promise: null,
    guaranteeCondition: null,
    faq: { readBefore: null, changeDate: null, invoice: null },
  },
  en: {
    promise: null,
    guaranteeCondition: null,
    faq: { readBefore: null, changeDate: null, invoice: null },
  },
}

/* ========================================================================== */

const CONTENT: Record<Lang, MasterclassContent> = {
  fr: {
    eyebrow: "Décision, une journée de travail avec Pierre · Transformer les conversations commerciales en décisions d'achat",
    title: ["Vos prospects sont intéressés.", "Alors pourquoi n'achètent-ils pas\u00a0?"],
    lead: [
      "Votre travail n'est pas de convaincre quelqu'un d'acheter. C'est de comprendre ce qui le fait décider.",
      "Une journée pour repenser tout ce que vous pensiez savoir sur la vente.",
    ],
    meta: ["18 janvier ou 23 février 2027", "Paris", "8 heures"],
    price: "299 €, livre Sales Unlocked inclus, remis le jour J",
    seats: (n: number) => `${n} places par session`,
    guaranteeShort: "Satisfait ou remboursé",
    author: {
      name: "Pierre Gaubil",
      credentials: [
        "Auteur de Sales Unlocked et Startup Unlocked",
        "300+ startups accompagnées",
        "Entrepreneur, plusieurs exits",
      ],
    },
    problemTitle: "Vous ne perdez pas vos ventes au moment où vos prospects disent non.",
    problemLead: [
      "Vous les perdez bien avant. Lorsque vous prenez leurs déclarations pour des décisions, leurs intérêts pour des intentions et vos hypothèses pour des faits.",
      "Et vous ne le savez même pas.",
    ],
    practiceTitle: "Trois convictions qui changent tout.",
    questions: [
      {
        title: "Arrêtez de vendre. Commencez à comprendre.",
        body: "La plupart des commerciaux se concentrent sur ce qu'ils doivent dire ensuite. Les meilleurs se concentrent sur ce qu'ils ne savent pas encore.",
      },
      {
        title: "Votre CRM ne sait pas où en sont vos deals.",
        body: "Votre pipeline reflète ce que croient vos commerciaux. Pas forcément ce que vos prospects ont réellement décidé.",
      },
      {
        title: "Un bon commercial sait quand NE PAS vendre.",
        body: "Qualifier, ce n'est pas chercher des raisons de poursuivre un deal. C'est savoir s'il existe une vraie opportunité qui vaut la peine d'être poursuivie.",
      },
    ],
    outcomes: {
      title:
        "Une journée pour apprendre à identifier les opportunités que vous pouvez réellement gagner, comprendre ce qui empêche vos prospects de décider et savoir exactement comment faire avancer chaque vente.",
      subtitle: "Le lendemain, vous ne vendrez plus de la même façon.",
      intro: "Vous aurez une méthode pour :",
      items: [
        { label: "Mieux qualifier.", body: "Savoir rapidement si une opportunité mérite votre temps." },
        {
          label: "Débloquer vos ventes.",
          body: "Identifier ce qui empêche réellement votre prospect de prendre une décision.",
        },
        { label: "Trouver l'urgence.", body: "Faire émerger les raisons pour lesquelles votre prospect doit agir." },
        { label: "Mieux préparer vos rendez-vous.", body: "Savoir ce que vous devez découvrir et pourquoi." },
        { label: "Piloter vos opportunités.", body: "Ne plus confondre votre perception d'un deal avec sa réalité." },
      ],
      closing: "Moins de relances inutiles. Moins de temps perdu. Des décisions plus rapides.",
    },
    method: {
      title: "Vous ne repartez pas avec des notes. Vous repartez avec une méthode de travail.",
      lead: [
        "La plupart des formations commerciales vous apprennent des techniques. Le lendemain, vous retournez dans votre entreprise et reprenez vos anciennes habitudes.",
        "La journée de travail avec Pierre « Décision » est construite différemment.",
      ],
      pillars: [
        {
          title: "Une méthode pour savoir quoi faire.",
          body: "Une discipline de vente structurée autour de la construction de la décision d'achat, et non de la progression dans un pipeline.",
        },
        {
          title: "Un livre pour approfondir.",
          body: "Sales Unlocked, remis lors de cette journée de travail avec Pierre, formalise l'intégralité de la méthode pour vous permettre d'y revenir à tout moment.",
        },
        {
          title: "Un logiciel pour l'appliquer.",
          body: "Switch, un logiciel conçu spécifiquement pour mettre cette méthode en œuvre dans vos véritables conversations commerciales.",
        },
      ],
      closing:
      "L'objectif n'est pas de devenir un meilleur commercial pendant huit heures. C'est de changer durablement votre façon de travailler.",
  },
  whyNow: {
    title: "Pourquoi maintenant ?",
    question: "Combien de temps consacrez-vous à des ventes que vous ne gagnerez jamais ?",
    paragraphs: [
      "Des heures de préparation. Des démonstrations. Des propositions commerciales. Des relances. Des semaines à attendre une décision qui ne viendra pas.",
      "À 299 €, cette journée n'a pas besoin de transformer l'intégralité de vos performances commerciales pour être rentabilisée.",
    ],
    closing: "Il suffit parfois d'identifier une mauvaise opportunité plus tôt ou de débloquer une seule vente.",
  },
    audience: {
      title: "Pour qui ?",
      groups: [
        "Les fondateurs qui vendent encore.",
        "Les dirigeants commerciaux qui s'interrogent sur le fonctionnement de leurs équipes.",
        "Les commerciaux fatigués de courir après des deals qui ne mènent nulle part.",
      ],
      warning: "Si vous cherchez des astuces de closing, ce n'est pas pour vous.",
    },
    blockers: {
      title: "Venez avec vos deals bloqués. Repartez en sachant quoi faire.",
      lead: "Pendant cette journée, vous apprendrez à lire autrement vos opportunités pour savoir quoi approfondir, comment avancer et quand renoncer.",
      headers: ["Ce que vous apprendrez", "Le problème que vous résolvez"] as [string, string],
      rows: [
        ["Distinguer les faits des suppositions", "Arrêter de perdre des deals qu'on croyait gagnés"],
        ["Comprendre les décisions", "Réduire les cycles de vente interminables"],
        ["Qualifier radicalement", "Ne plus perdre de temps avec les mauvais prospects"],
        ["Construire de l'impact", "Réduire la pression sur les remises"],
        ["Savoir renoncer", "Concentrer les commerciaux sur les bonnes opportunités"],
      ] as [string, string][],
    },
    program: {
      eyebrow: "Le programme",
      title: "Pourquoi les meilleurs vendeurs ne vendent pas",
      lead: "Une journée pour transformer les conversations commerciales en décisions d'achat.",
      frequency: "Le séminaire a lieu une fois par mois, avec le même programme à chaque session.",
      hours: "9h – 17h",
      parts: [
        {
          label: "Matin",
          slots: [
            { time: "09h00", title: "Ouverture", detail: "Vendre, ce n'est pas convaincre" },
            {
              time: "09h20",
              title: "La méthode",
              detail: "Les quatre données de la vente",
              benefit: "Savoir à tout moment ce que vous savez vraiment d'un deal, et ce qui vous manque.",
            },
            { time: "10h20", title: "Savoir comment on vend", detail: "Le Sales Playbook" },
            { time: "11h30", title: "Le prospect", detail: "Est-il fait pour nous ?" },
            { time: "12h10", title: "Les conversations", detail: "Quoi documenter, et dans quel ordre" },
          ],
        },
        {
          label: "Après-midi",
          slots: [
            {
              time: "14h00",
              title: "Porte 1",
              detail: "Est-ce que je reste ?",
              benefit: "Décider vite si un prospect mérite votre temps.",
            },
            {
              time: "15h00",
              title: "Porte 2",
              detail: "Est-ce que je peux vendre ?",
              benefit: "Savoir si vous pouvez gagner avant d'y passer des semaines.",
            },
            {
              time: "16h00",
              title: "Porte 3 et momentum",
              detail: "Impact, adoption, décision",
              benefit: "Obtenir une décision sans brader votre prix.",
            },
            { time: "16h30", title: "La preuve et clôture", detail: "Ce qui est vraiment établi" },
          ],
        },
      ] as { label: string; slots: { time: string; title: string; detail: string; benefit?: string }[] }[],
    },
    testimonialsTitle: "Ils y étaient.",
    testimonialsShowAll: "Voir tous les témoignages",
    testimonialsShowLess: "Réduire",
    trained: (n: number) => `${n} commerciaux et dirigeants formés`,
    practicalTitle: "Infos pratiques",
    practicalLabels: { place: "Lieu", hours: "Horaires", lunch: "Déjeuner", group: "Groupe", book: "Livre" },
    practicalValues: {
      defaultPlace: "Paris",
      hours: "9h – 17h",
      lunchIncluded: "Inclus",
      lunchNotIncluded: "Non inclus",
      group: (n: number) => `${n} participants maximum`,
      book: "Sales Unlocked, remis sur place",
    },
    faqTitle: "Questions fréquentes",
    faqQuestions: {
      book: "Le livre est-il inclus ?",
      readBefore: "Faut-il avoir lu le livre avant ?",
      changeDate: "Puis-je changer de date ?",
      guarantee: "Comment fonctionne la garantie ?",
      invoice: "Recevrai-je une facture ?",
      notFor: "Pour qui ce n'est pas fait ?",
    },
    faqBookAnswer: "Oui. Le livre Sales Unlocked vous est remis le jour J.",
    closingTitle: "Et si vous arrêtiez enfin de courir après vos prospects ?",
    closingLead: "Une journée pour changer définitivement votre manière d'aborder la vente.",
    closing: "Une journée avec Pierre Gaubil. Le 18 janvier ou le 23 février 2027, à Paris.",
    cta: "Je réserve ma place",
    chooseDate: "Choisissez votre date",
    soldOut: "Complet",
    sessions: {
      "2027-01-18": { label: "Lundi 18 janvier 2027", detail: "Paris · 9h – 17h" },
      "2027-02-23": { label: "Mardi 23 février 2027", detail: "Paris · 9h – 17h" },
    } as Record<string, { label: string; detail: string }>,
    newTab: "ouvre un nouvel onglet",
    guaranteeTitle: "Satisfait ou remboursé",
    guarantee: "Je crois tellement à ce séminaire que si vous n'êtes pas satisfait, je vous rembourse la journée.",
  },
  en: {
    eyebrow: "Decision, a working day with Pierre · Turn sales conversations into buying decisions",
    title: ["Your prospects are interested.", "So why aren't they buying?"],
    lead: [
      "Your job isn't to convince someone to buy. It's to understand what makes them decide.",
      "One day to rethink everything you thought you knew about selling.",
    ],
    meta: ["January 18 or February 23, 2027", "Paris", "8 hours"],
    price: "€299, Sales Unlocked book included, handed to you on the day",
    seats: (n: number) => `${n} seats per session`,
    guaranteeShort: "Satisfied or refunded",
    author: {
      name: "Pierre Gaubil",
      credentials: [
        "Author of Sales Unlocked and Startup Unlocked",
        "300+ startups advised",
        "Entrepreneur, several exits",
      ],
    },
    problemTitle: "You don't lose your deals when your prospects say no.",
    problemLead: [
      "You lose them long before. When you take their statements for decisions, their interest for intent, and your assumptions for facts.",
      "And you don't even know it.",
    ],
    practiceTitle: "Three convictions that change everything.",
    questions: [
      {
        title: "Stop selling. Start understanding.",
        body: "Most salespeople focus on what they should say next. The best ones focus on what they still don't know.",
      },
      {
        title: "Your CRM doesn't know where your deals stand.",
        body: "Your pipeline reflects what your salespeople believe. Not necessarily what your prospects have actually decided.",
      },
      {
        title: "A good salesperson knows when NOT to sell.",
        body: "Qualifying isn't about finding reasons to pursue a deal. It's about knowing whether there's a real opportunity worth pursuing.",
      },
    ],
    outcomes: {
      title:
        "One day to learn how to spot the opportunities you can actually win, understand what stops your prospects from deciding, and know exactly how to move each sale forward.",
      subtitle: "The next day, you won't sell the same way.",
      intro: "You'll have a method to:",
      items: [
        { label: "Qualify better.", body: "Know quickly whether an opportunity deserves your time." },
        { label: "Unblock your sales.", body: "Identify what's really stopping your prospect from making a decision." },
        { label: "Find the urgency.", body: "Bring out the reasons your prospect needs to act." },
        { label: "Prepare your meetings better.", body: "Know what you need to find out, and why." },
        { label: "Steer your opportunities.", body: "Stop confusing how a deal feels with how it actually is." },
      ],
      closing: "Fewer pointless follow-ups. Less wasted time. Faster decisions.",
    },
    method: {
      title: "You don't leave with notes. You leave with a way of working.",
      lead: [
        "Most sales training teaches you techniques. The next day, you go back to your company and slip into your old habits.",
        'The "Decision" working day with Pierre is built differently.',
      ],
      pillars: [
        {
          title: "A method to know what to do.",
          body: "A sales discipline built around how the buying decision takes shape, not around moving deals through a pipeline.",
        },
        {
          title: "A book to go deeper.",
          body: "Sales Unlocked, handed to you on the day, sets out the whole method so you can come back to it at any time.",
        },
        {
          title: "Software to apply it.",
          body: "Switch, software designed specifically to put this method to work in your real sales conversations.",
        },
      ],
      closing:
      "The goal isn't to become a better salesperson for eight hours. It's to change the way you work for good.",
  },
  whyNow: {
    title: "Why now?",
    question: "How much time do you spend on deals you'll never win?",
    paragraphs: [
      "Hours of preparation. Demos. Proposals. Follow-ups. Weeks waiting for a decision that never comes.",
      "At €299, this day doesn't need to transform your entire sales performance to pay for itself.",
    ],
    closing: "Sometimes all it takes is spotting a bad opportunity sooner, or unblocking a single deal.",
  },
    audience: {
      title: "Who should attend?",
      groups: [
        "Founders who still sell.",
        "Sales leaders who question how their teams operate.",
        "Salespeople who are tired of chasing deals that go nowhere.",
      ],
      warning: "If you're looking for closing tricks, this isn't for you.",
    },
    blockers: {
      title: "Bring your stuck deals. Leave knowing what to do.",
      lead: "During this day, you'll learn to read your opportunities differently, so you know what to dig into, how to move forward, and when to walk away.",
      headers: ["What you'll learn", "The problem it solves"] as [string, string],
      rows: [
        ["Separate facts from assumptions", "Stop losing deals you thought you'd won"],
        ["Understand decisions", "Shorten never-ending sales cycles"],
        ["Qualify radically", "Stop wasting time on the wrong prospects"],
        ["Build impact", "Reduce pressure on discounts"],
        ["Know when to walk away", "Focus salespeople on the right opportunities"],
      ] as [string, string][],
    },
    program: {
      eyebrow: "The programme",
      title: "Why the best salespeople don't sell",
      lead: "One day to turn sales conversations into buying decisions.",
      frequency: "The seminar runs once a month, with the same programme at every session.",
      hours: "9am – 5pm",
      parts: [
        {
          label: "Morning",
          slots: [
            { time: "9:00", title: "Opening", detail: "Selling isn't convincing" },
            {
              time: "9:20",
              title: "The method",
              detail: "The four data points of a sale",
              benefit: "Know at any moment what you really know about a deal, and what's missing.",
            },
            { time: "10:20", title: "Knowing how you sell", detail: "The Sales Playbook" },
            { time: "11:30", title: "The prospect", detail: "Are they right for us?" },
            { time: "12:10", title: "Conversations", detail: "What to document, and in what order" },
          ],
        },
        {
          label: "Afternoon",
          slots: [
            {
              time: "14:00",
              title: "Door 1",
              detail: "Do I stay?",
              benefit: "Decide fast whether a prospect deserves your time.",
            },
            {
              time: "15:00",
              title: "Door 2",
              detail: "Can I sell?",
              benefit: "Know whether you can win before spending weeks on it.",
            },
            {
              time: "16:00",
              title: "Door 3 and momentum",
              detail: "Impact, adoption, decision",
              benefit: "Get a decision without discounting your price.",
            },
            { time: "16:30", title: "Proof and wrap-up", detail: "What's actually established" },
          ],
        },
      ] as { label: string; slots: { time: string; title: string; detail: string; benefit?: string }[] }[],
    },
    testimonialsTitle: "They were there.",
    testimonialsShowAll: "See all testimonials",
    testimonialsShowLess: "Show less",
    trained: (n: number) => `${n} salespeople and leaders trained`,
    practicalTitle: "Practical details",
    practicalLabels: { place: "Venue", hours: "Hours", lunch: "Lunch", group: "Group", book: "Book" },
    practicalValues: {
      defaultPlace: "Paris",
      hours: "9am – 5pm",
      lunchIncluded: "Included",
      lunchNotIncluded: "Not included",
      group: (n: number) => `${n} participants maximum`,
      book: "Sales Unlocked, handed to you on site",
    },
    faqTitle: "Frequently asked questions",
    faqQuestions: {
      book: "Is the book included?",
      readBefore: "Do I need to read the book beforehand?",
      changeDate: "Can I change my date?",
      guarantee: "How does the guarantee work?",
      invoice: "Will I receive an invoice?",
      notFor: "Who is this not for?",
    },
    faqBookAnswer: "Yes. The Sales Unlocked book is handed to you on the day.",
    closingTitle: "What if you finally stopped chasing your prospects?",
    closingLead: "One day to permanently change the way you approach selling.",
    closing: "A day with Pierre Gaubil. January 18 or February 23, 2027, in Paris.",
    cta: "Book my place",
    chooseDate: "Choose your date",
    soldOut: "Sold out",
    sessions: {
      "2027-01-18": { label: "Monday, January 18, 2027", detail: "Paris · 9am – 5pm" },
      "2027-02-23": { label: "Tuesday, February 23, 2027", detail: "Paris · 9am – 5pm" },
    } as Record<string, { label: string; detail: string }>,
    newTab: "opens a new tab",
    guaranteeTitle: "Satisfied or refunded",
    guarantee: "I believe in this seminar so much that if you're not satisfied, I'll refund the day.",
  },
}

const featured = TESTIMONIALS.find((item) => item.name === FEATURED_TESTIMONIAL)

const SALES_MASTERCLASS: MasterclassConfig = {
  id: "sales-unlocked",
  sessions: SESSIONS,
  seatsPerSession: SEATS_PER_SESSION,
  trainedCount: TRAINED_COUNT,
  practical: PRACTICAL,
  editable: EDITABLE,
  content: CONTENT,
  featured,
  testimonials: TESTIMONIALS.filter((item) => item !== featured),
}

export function SeminarPage() {
  return <MasterclassPage config={SALES_MASTERCLASS} />
}
