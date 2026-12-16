"use client"

import {
  MasterclassPage,
  type MasterclassConfig,
  type MasterclassContent,
  type MasterclassEditable,
  type MasterclassSession,
} from "@/components/masterclass-page"
import { testimonials } from "@/lib/testimonials"
import type { Lang, SeminarTestimonial } from "@/lib/seminar-testimonials"

/* ==========================================================================
 * Settings you can edit. Any value left as `null` is simply not shown.
 * ========================================================================== */

/**
 * One Stripe payment link per date (must charge 299 €, book included).
 * Add each date's label in `sessions` below (FR and EN) when you add it here.
 * If this list is empty, the booking button offers to notify visitors instead.
 */
const SESSIONS: MasterclassSession[] = [
  {
    id: "2027-01-21",
    paymentUrl: "https://buy.stripe.com/cNiaEX7h07fz3dyee40co02?client_reference_id=startup-masterclass-2027-01-21",
    soldOut: false,
  },
]

const SEATS_PER_SESSION: number | null = 10

const TRAINED_COUNT: number | null = null

/**
 * The day hasn't run yet, so these quotes come from Startup Unlocked alumni.
 * Referenced by name; reorder or swap names freely.
 */
const FEATURED_TESTIMONIAL = "Loïc Lechelle"
const LISTED_TESTIMONIALS = ["Philippe Masseau", "Jérôme Bourgeois", "Charles Pellé", "Arnaud Gazet"]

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
    eyebrow: "Diagnostic, une journée de travail avec Pierre · Trouvez ce qui bloque vraiment votre entreprise",
    title: [
      "Vous savez ce qui ne fonctionne pas dans votre entreprise.",
      "Mais savez-vous pourquoi ?",
    ],
    lead: [
      "Pas assez de clients, des prix négociés, une croissance qui plafonne : ce sont des symptômes. La cause est presque toujours plus haut dans la chaîne.",
      "En une journée, vous diagnostiquez votre propre entreprise et vous repartez avec le maillon à réparer en premier.",
    ],
    meta: ["21 janvier 2027", "Paris", "8 heures"],
    price: "299 €, livre Startup Unlocked inclus, remis le jour J",
    seats: (n) => `${n} places par session`,
    guaranteeShort: "Satisfait ou remboursé",
    author: {
      name: "Pierre Gaubil",
      credentials: [
        "Auteur de Startup Unlocked et Sales Unlocked",
        "300+ startups accompagnées",
        "Entrepreneur, plusieurs exits",
      ],
    },
    problemTitle: "Votre problème n'est pas celui que vous croyez.",
    problemLead: [
      "Vous manquez de clients, alors vous lancez une campagne. Vos prix sont discutés, alors vous accordez une remise. Les résultats ne suivent pas, alors vous recrutez un commercial. À chaque fois, vous traitez ce qui se voit. La vraie cause est ailleurs, plus haut.",
      "Et vous payez pour ne pas la voir.",
    ],
    practiceTitle: "Trois convictions qui changent tout.",
    questions: [
      {
        title: "Une entreprise est un système.",
        body: "Chaque maillon dépend du précédent : pas de cible sans différence, pas de différence sans problème. Quand l'un casse, tout ce qui vient après coûte cher et ne tient pas.",
      },
      {
        title: "Le symptôme n'est jamais la cause.",
        body: "L'arbre perd ses feuilles, on l'arrose, il y avait trop d'eau sous les racines. Traiter ce qui se voit soulage un temps, puis le problème revient sous une autre forme.",
      },
      {
        title: "« Je le pense » ne prouve rien.",
        body: "Une intuition que le terrain n'a pas confirmée ne vaut pas une conviction validée. Une faiblesse avouée avec précision vaut plus qu'une force sans preuve.",
      },
    ],
    outcomes: {
      title: "Après une journée, vous ne regarderez plus votre entreprise de la même façon.",
      items: [
        "Vous savez quel maillon casse en premier : la valeur, la différence, la cible ou l'accès.",
        "Vous distinguez ce que vous savez de ce que vous supposez.",
        "Vous arrêtez de dépenser en aval d'un problème qui est en amont.",
        "Vous savez si votre cible comprend pourquoi vous, ou si elle vous compare aux autres.",
        "Vous repartez avec un plan à 30 jours : un chantier, trois actions, une mesure.",
      ],
      closing:
        "Vous ne repartez pas avec un rapport d'audit. Vous repartez avec une façon de regarder votre entreprise.",
    },
    audience: {
      title: "Pour qui ?",
      groups: [
        "Les fondateurs dont la croissance plafonne, sans qu'ils sachent dire pourquoi.",
        "Les dirigeants de PME qui veulent savoir où mettre leur prochain euro et leur prochaine heure.",
        "Les associés qui ne sont pas d'accord sur le problème à régler en premier.",
      ],
      warning:
        "Cette journée n'est pas pour vous si vous cherchez une recette de croissance, ou la confirmation que tout va bien. Elle suppose aussi que vous ayez déjà des clients : on travaille à partir d'eux.",
    },
    blockers: {
      title: "Votre entreprise plafonne. Apprenez à comprendre pourquoi.",
      headers: ["La question que vous tranchez", "Ce que la réponse explique"],
      rows: [
        [
          "Votre cible reconnaît-elle le problème que vous dites régler ?",
          "Un produit qu'il faut pousser, parce que personne ne l'attendait",
        ],
        [
          "Votre point de vue la fait-il accrocher, ou la laisse-t-il indifférente ?",
          "Des clients qui vous comparent sur le prix",
        ],
        [
          "Visez-vous les clients les plus sensibles à votre différence ?",
          "Du temps commercial perdu sur des clients qui ne resteront pas",
        ],
        [
          "Votre message est-il entendu par ceux à qui il s'adresse ?",
          "Des campagnes qui ne convertissent pas",
        ],
        ["Lequel de ces maillons casse en premier ?", "Des efforts dispersés sur dix chantiers à la fois"],
      ],
    },
    program: {
      eyebrow: "Le programme",
      title: "Quatre maillons, dans l'ordre.",
      frequency:
        "Chaque maillon suit le même déroulé : le principe, un cas réel suivi toute la journée, votre travail seul puis en binôme, et un volontaire diagnostiqué devant la salle. Pauses à 10h45 et 14h50, déjeuner de 12h30 à 13h45.",
      hours: "9h – 17h",
      parts: [
        {
          label: "Matin",
          slots: [
            {
              time: "09h00",
              title: "Ouverture",
              detail: "Le symptôme et la cause, la règle de preuve.",
              benefit: "Vous notez votre pronostic : le maillon que vous pensez cassé.",
            },
            {
              time: "09h30",
              title: "Maillon 1 · La valeur",
              detail: "Réglez-vous un vrai problème ?",
              benefit: "Vous vérifiez que votre cible le reconnaît, et qu'il lui fait assez mal pour agir.",
            },
            {
              time: "11h00",
              title: "Maillon 2 · La différence",
              detail: "Comprend-on pourquoi vous ?",
              benefit: "Vous testez si votre point de vue fait accrocher votre cible, ou la laisse indifférente.",
            },
          ],
        },
        {
          label: "Après-midi",
          slots: [
            {
              time: "13h45",
              title: "Maillon 3 · La cible",
              detail: "Savez-vous pour qui ?",
              benefit: "Vous vérifiez que vous visez les clients les plus sensibles à votre différence.",
            },
            {
              time: "15h05",
              title: "Maillon 4 · L'accès",
              detail: "Savez-vous les atteindre ?",
              benefit: "Vous vérifiez que votre message est entendu, et que vous savez d'où viennent vos clients.",
            },
            {
              time: "16h20",
              title: "Votre diagnostic",
              detail: "Dix questions, trois niveaux de preuve.",
              benefit: "Vous trouvez votre premier maillon cassé et vous écrivez votre plan à 30 jours.",
            },
          ],
        },
      ],
    },
    testimonialsTitle: "Ils ont appliqué la méthode.",
    testimonialsShowAll: "Voir tous les témoignages",
    testimonialsShowLess: "Réduire",
    trained: (n) => `${n} dirigeants formés`,
    practicalTitle: "Infos pratiques",
    practicalLabels: { place: "Lieu", hours: "Horaires", lunch: "Déjeuner", group: "Groupe", book: "Livre" },
    practicalValues: {
      defaultPlace: "Paris",
      hours: "9h – 17h",
      lunchIncluded: "Inclus",
      lunchNotIncluded: "Non inclus",
      group: (n) => `${n} participants maximum`,
      book: "Startup Unlocked, remis sur place",
    },
    practicalExtra: [
      { label: "À apporter", value: "La liste de vos dix meilleurs clients, et l'origine de vos dix derniers." },
    ],
    faqTitle: "Questions fréquentes",
    faqQuestions: {
      book: "Le livre est-il inclus ?",
      readBefore: "Faut-il avoir lu le livre avant ?",
      changeDate: "Puis-je changer de date ?",
      guarantee: "Comment fonctionne la garantie ?",
      invoice: "Recevrai-je une facture ?",
      notFor: "Pour qui ce n'est pas fait ?",
    },
    closingTitle: "Et si vous arrêtiez de réparer au mauvais endroit ?",
    closingLead:
      "Le livre Startup Unlocked vous est remis le jour J. À apporter : la liste de vos dix meilleurs clients, et l'origine de vos dix derniers.",
    faqBookAnswer: "Oui. Le livre Startup Unlocked vous est remis le jour J.",
    closing: "Jeudi 21 janvier 2027 · Paris · 9h – 17h",
    cta: "Je réserve ma place",
    chooseDate: "Choisissez votre date",
    soldOut: "Complet",
    sessions: {
      "2027-01-21": { label: "Jeudi 21 janvier 2027", detail: "Paris · 9h – 17h" },
    },
    noSessions: {
      title: "Jeudi 21 janvier 2027",
      detail: "Paris · 9h – 17h. Les inscriptions ouvrent très bientôt. Écrivez-nous pour être prévenu en priorité.",
      cta: "Être prévenu de l'ouverture",
      href: "/contact",
    },
    newTab: "ouvre un nouvel onglet",
    guaranteeTitle: "Satisfait ou remboursé",
    guarantee:
      "Si, à la fin de la journée, vous n'avez rien appris sur votre entreprise, je vous rembourse. Sans discussion.",
  },
  en: {
    eyebrow: "Diagnostic, a working day with Pierre · Find what's really holding your company back",
    title: [
      "You know what isn't working in your company.",
      "But do you know why?",
    ],
    lead: [
      "Not enough customers, prices under pressure, growth that plateaus: these are symptoms. The cause is almost always further up the chain.",
      "In one day, you diagnose your own company and leave knowing which link to fix first.",
    ],
    meta: ["January 21, 2027", "Paris", "8 hours"],
    price: "€299, Startup Unlocked book included, handed to you on the day",
    seats: (n) => `${n} seats per session`,
    guaranteeShort: "Satisfied or refunded",
    author: {
      name: "Pierre Gaubil",
      credentials: [
        "Author of Startup Unlocked and Sales Unlocked",
        "300+ startups advised",
        "Entrepreneur, several exits",
      ],
    },
    problemTitle: "Your problem isn't the one you think it is.",
    problemLead: [
      "You're short on customers, so you launch a campaign. Your prices get challenged, so you offer a discount. Results don't follow, so you hire a salesperson. Each time, you treat what you can see. The real cause is elsewhere, further up.",
      "And you're paying not to see it.",
    ],
    practiceTitle: "Three convictions that change everything.",
    questions: [
      {
        title: "A company is a system.",
        body: "Each link depends on the one before: no target without a difference, no difference without a problem. When one breaks, everything after it costs a lot and doesn't hold.",
      },
      {
        title: "The symptom is never the cause.",
        body: "The tree loses its leaves, so you water it, when there was already too much water at the roots. Treating what you see brings relief for a while, then the problem comes back in another form.",
      },
      {
        title: "“I think so” proves nothing.",
        body: "An intuition the field hasn't confirmed is not a validated conviction. A weakness admitted precisely is worth more than a strength without proof.",
      },
    ],
    outcomes: {
      title: "After one day, you won't look at your company the same way.",
      items: [
        "You know which link breaks first: value, difference, target or access.",
        "You can tell what you know from what you assume.",
        "You stop spending downstream of a problem that sits upstream.",
        "You know whether your target understands why you, or compares you to others.",
        "You leave with a 30-day plan: one project, three actions, one measure.",
      ],
      closing: "You don't leave with an audit report. You leave with a way of looking at your company.",
    },
    audience: {
      title: "Who should attend?",
      groups: [
        "Founders whose growth has plateaued, without being able to say why.",
        "SME leaders who want to know where to put their next euro and their next hour.",
        "Co-founders who disagree on which problem to fix first.",
      ],
      warning:
        "This day isn't for you if you're looking for a growth recipe, or for confirmation that everything is fine. It also assumes you already have customers: we work from them.",
    },
    blockers: {
      title: "Your company has plateaued. Learn to understand why.",
      headers: ["The question you settle", "What the answer explains"],
      rows: [
        [
          "Does your target recognize the problem you say you solve?",
          "A product you have to push, because nobody was waiting for it",
        ],
        [
          "Does your point of view grab them, or leave them indifferent?",
          "Customers who compare you on price",
        ],
        [
          "Are you targeting the customers most sensitive to your difference?",
          "Sales time lost on customers who won't stay",
        ],
        ["Is your message heard by the people it's meant for?", "Campaigns that don't convert"],
        ["Which of these links breaks first?", "Effort scattered across ten projects at once"],
      ],
    },
    program: {
      eyebrow: "The programme",
      title: "Four links, in order.",
      frequency:
        "Each link follows the same flow: the principle, a real case followed all day, your own work then in pairs, and a volunteer diagnosed in front of the room. Breaks at 10:45 and 14:50, lunch from 12:30 to 13:45.",
      hours: "9am – 5pm",
      parts: [
        {
          label: "Morning",
          slots: [
            {
              time: "9:00",
              title: "Opening",
              detail: "Symptom and cause, the rule of proof.",
              benefit: "You write down your prognosis: the link you think is broken.",
            },
            {
              time: "9:30",
              title: "Link 1 · Value",
              detail: "Do you solve a real problem?",
              benefit: "You check that your target recognizes it, and that it hurts enough to act.",
            },
            {
              time: "11:00",
              title: "Link 2 · Difference",
              detail: "Do people understand why you?",
              benefit: "You test whether your point of view grabs your target, or leaves them indifferent.",
            },
          ],
        },
        {
          label: "Afternoon",
          slots: [
            {
              time: "13:45",
              title: "Link 3 · Target",
              detail: "Do you know who it's for?",
              benefit: "You check that you're targeting the customers most sensitive to your difference.",
            },
            {
              time: "15:05",
              title: "Link 4 · Access",
              detail: "Do you know how to reach them?",
              benefit: "You check that your message is heard, and that you know where your customers come from.",
            },
            {
              time: "16:20",
              title: "Your diagnosis",
              detail: "Ten questions, three levels of proof.",
              benefit: "You find your first broken link and write your 30-day plan.",
            },
          ],
        },
      ],
    },
    testimonialsTitle: "They applied the method.",
    testimonialsShowAll: "See all testimonials",
    testimonialsShowLess: "Show less",
    trained: (n) => `${n} leaders trained`,
    practicalTitle: "Practical details",
    practicalLabels: { place: "Venue", hours: "Hours", lunch: "Lunch", group: "Group", book: "Book" },
    practicalValues: {
      defaultPlace: "Paris",
      hours: "9am – 5pm",
      lunchIncluded: "Included",
      lunchNotIncluded: "Not included",
      group: (n) => `${n} participants maximum`,
      book: "Startup Unlocked, handed to you on site",
    },
    practicalExtra: [
      { label: "Bring", value: "The list of your ten best customers, and where your last ten came from." },
    ],
    faqTitle: "Frequently asked questions",
    faqQuestions: {
      book: "Is the book included?",
      readBefore: "Do I need to read the book beforehand?",
      changeDate: "Can I change my date?",
      guarantee: "How does the guarantee work?",
      invoice: "Will I receive an invoice?",
      notFor: "Who is this not for?",
    },
    closingTitle: "What if you stopped fixing in the wrong place?",
    closingLead:
      "The Startup Unlocked book is handed to you on the day. Bring the list of your ten best customers, and where your last ten came from.",
    faqBookAnswer: "Yes. The Startup Unlocked book is handed to you on the day.",
    closing: "Thursday, January 21, 2027 · Paris · 9am – 5pm",
    cta: "Book my place",
    chooseDate: "Choose your date",
    soldOut: "Sold out",
    sessions: {
      "2027-01-21": { label: "Thursday, January 21, 2027", detail: "Paris · 9am – 5pm" },
    },
    noSessions: {
      title: "Thursday, January 21, 2027",
      detail: "Paris · 9am – 5pm. Registration opens very soon. Write to us to be notified first.",
      cta: "Notify me when it opens",
      href: "/contact",
    },
    newTab: "opens a new tab",
    guaranteeTitle: "Satisfied or refunded",
    guarantee: "If, at the end of the day, you haven't learned anything about your company, I'll refund you. No questions asked.",
  },
}

function toSeminarTestimonial(name: string): SeminarTestimonial | undefined {
  const match = testimonials.find((t) => t.method === "startup" && t.name === name)
  return match ? { name: match.name, role: match.role, company: match.company, quote: match.text } : undefined
}

const isDefined = (item: SeminarTestimonial | undefined): item is SeminarTestimonial => Boolean(item)

const STARTUP_MASTERCLASS: MasterclassConfig = {
  id: "startup-unlocked",
  palette: "startup",
  sessions: SESSIONS,
  seatsPerSession: SEATS_PER_SESSION,
  trainedCount: TRAINED_COUNT,
  practical: PRACTICAL,
  editable: EDITABLE,
  content: CONTENT,
  featured: toSeminarTestimonial(FEATURED_TESTIMONIAL),
  testimonials: LISTED_TESTIMONIALS.map(toSeminarTestimonial).filter(isDefined),
  testimonialsHref: "/testimonials",
}

export function StartupMasterclassPage() {
  return <MasterclassPage config={STARTUP_MASTERCLASS} />
}
