"use client"

import { useState } from "react"
import Link from "next/link"
import { useLanguage } from "@/lib/language-context"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { ArrowRight, ChevronDown } from "lucide-react"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"

/**
 * Where a seat is reserved — Stripe payment link for the masterclass.
 * TODO: this link still charges €249; replace it with the €299 payment link.
 */
const BOOKING_URL = "https://buy.stripe.com/6oU4gzcBkczT8xSgmc0co01"

/** Stripe stores client_reference_id on the payment, so each booking shows which session it is for. */
const bookingUrlFor = (sessionId: string) =>
  `${BOOKING_URL}?client_reference_id=seminar-${sessionId}`

/** The Sales Unlocked book is required to attend; it's bought separately on Amazon. */
const BOOK_URL = "https://www.amazon.fr/dp/2959564634"

type Lang = "fr" | "en"

type SeminarTestimonial = {
  name: string
  role: string
  company: string
  quote: Record<Lang, string>
}

const TESTIMONIALS: SeminarTestimonial[] = [
  {
    name: "Bruno Virieux",
    role: "CEO",
    company: "PrediSurge",
    quote: {
      fr: "Oubliez tout ce que vous pensiez savoir sur les ventes : ce que propose Pierre, c'est un reset total. Le plus impressionnant ? Tout ce que vous découvrez paraît immédiatement évident… et surtout, directement actionnable dès la sortie de la salle.",
  en: "Forget everything you thought you knew about sales: what Pierre offers is a total reset. The most impressive part? Everything you discover feels immediately obvious… and above all, directly actionable the moment you leave the room.",
  },
  },
  {
  name: "Théo Vasquez",
  role: "CEO",
  company: "Levier",
  quote: {
  fr: "Pierre a changé ma façon de voir la vente. Ça m'a débloqué !",
  en: "Pierre changed the way I see sales. It unlocked me!",
  },
  },
  {
  name: "François Moyne",
  role: "",
  company: "Woosmap",
  quote: {
  fr: "Ce n'est pas encore une énième nouvelle méthode/technique de vente. Ton approche est très pragmatique et transposable quel que soit son domaine d'activité. J'ai particulièrement apprécié ton concept de \"donnée construite\".",
  en: "This isn't yet another new sales method or technique. Your approach is very pragmatic and transferable whatever your line of business. I especially appreciated your concept of \"constructed data\".",
  },
  },
  {
  name: "François Bourghelle",
  role: "Directeur",
  company: "ARI affichage & PLV",
  quote: {
  fr: "Enfin une formation qui incite à l'action ! Une prise de recul sur nos pratiques, des échanges, une méthode et un outil à s'approprier et, dès aujourd'hui, une autre manière d'aborder les entretiens et de construire son action.",
  en: "Finally, a training that drives action! A step back from our practices, real exchanges, a method and a tool to make your own and, starting today, a different way to approach meetings and build your plan of action.",
  },
  },
  {
  name: "Elisa Passeron-Nguyen",
  role: "",
  company: "CSL Conseil",
  quote: {
  fr: "Tu nous as montré de façon magistrale comment mener une « autopsie d'un processus commercial » ! Cela n'a plus rien à voir avec une « simple » vente standard, telle que nous la connaissions depuis toujours, pour devenir plutôt de l'ingénierie commerciale.",
  en: "You masterfully showed us how to run an \"autopsy of a sales process\"! It has nothing to do anymore with a \"simple\" standard sale as we've always known it; it becomes sales engineering.",
  },
  },
  {
  name: "Eric Lenoir",
  role: "Président",
  company: "Groupe Agapé",
  quote: {
  fr: "Cette journée de transformation était vraiment décapante. Ton expérience, la singularité de ta vision et ton amour de la transmission nous ont permis de faire un sacré saut, qui rayonne déjà dans l'entreprise.",
  en: "This day of transformation was truly bracing. Your experience, the uniqueness of your vision and your love of passing on knowledge allowed us to take a huge leap, one that is already spreading across the company.",
  },
  },
  {
  name: "Sébastien Cuisinier",
  role: "Directeur Commercial",
  company: "MDO",
  quote: {
  fr: "Pendant mes études, j'avais été particulièrement marqué par la notion de « myopie du décideur ». Avec Pierre Gaubil, j'ai découvert la myopie du vendeur ! À force d'être éblouis par les méthodes de vente apprises depuis des années, hypnotisés par nos funnels et CRM à renseigner, nous perdons de vue l'essentiel. Cette journée m'a permis de retrouver une vision plus claire de mon métier.",
  en: "During my studies, I was particularly struck by the notion of \"decision-maker myopia\". With Pierre Gaubil, I discovered salesperson myopia! Dazzled by the sales methods we've learned for years, hypnotized by our funnels and the CRMs we have to fill in, we lose sight of what matters. This day gave me back a clearer vision of my job.",
  },
  },
  {
  name: "Benoit Bernard",
  role: "Directeur",
  company: "Poitou Décort",
  quote: {
  fr: "Partir ou rester ! Notre temps est précieux. Merci Pierre de nous avoir bousculés dans nos certitudes et de nous permettre, dès aujourd'hui, d'être plus efficients et efficaces dans notre activité commerciale. Une expérience et une expertise incisives qui nous transforment après seulement une petite journée.",
  en: "Walk away or stay! Our time is precious. Thank you, Pierre, for shaking up our certainties and for enabling us, starting today, to be more efficient and effective in our sales activity. Incisive experience and expertise that transform us after just one short day.",
  },
  },
  {
  name: "Nadège Kaci",
  role: "COO",
  company: "Tonton Gégé",
  quote: {
  fr: "Je suis venue chercher un déclic. Pierre me l'a apporté à 1 000 %. Une phrase m'a particulièrement arrêtée : « Les problèmes d'entreprise justifient une décision, les douleurs humaines la déclenchent. »\n\nJe pensais qu'il me manquait le bon argumentaire, la bonne approche commerciale. En réalité, il me manquait aussi une grille de lecture : celle qui permet de dépasser le problème exprimé pour comprendre la douleur profonde qui pousse réellement un client à agir. C'est toute la différence.\n\nUne journée dense, sans filtre, qui pousse à remettre en question ses certitudes et surtout à regarder sa stratégie commerciale avec beaucoup plus de lucidité.\n\nSi vous vendez en B2B et que vos opportunités avancent, discutent, mûrissent… mais ne se concluent jamais, cette masterclass mérite votre attention. Elle vous aidera peut-être à arrêter de vous raconter des histoires sur votre stratégie commerciale et à revenir à l'essentiel : comprendre ce qui déclenche réellement la décision avec les bonnes conversations.\n\nMerci pour la qualité de la journée et le format petit groupe.",
  en: "I came looking for a breakthrough. Pierre delivered it 1,000%. One sentence really stopped me: \"Business problems justify a decision; human pain triggers it.\"\n\nI thought I was missing the right pitch, the right sales approach. In reality, I was also missing a reading grid: one that lets you look past the stated problem to understand the deep pain that actually drives a client to act. That makes all the difference.\n\nA dense, unfiltered day that pushes you to question your certainties and, above all, to look at your sales strategy with much more clarity.\n\nIf you sell B2B and your opportunities move forward, get discussed, mature… but never close, this masterclass deserves your attention. It may help you stop telling yourself stories about your sales strategy and get back to what matters: understanding what really triggers the decision, through the right conversations.\n\nThank you for the quality of the day and the small-group format.",
  },
  },
  {
  name: "François-Xavier Bravo",
  role: "Coach agile",
  company: "",
  quote: {
  fr: "Merci encore Pierre pour cette journée qui a été riche en enseignements et en recadrages de croyances (spoiler alert : on ne fait JAMAIS de démo produit en premier !). Mon conseil pour ceux qui vont me lire : arrêtez de perdre du temps et allez écouter Pierre ! Ses enseignements vous apporteront une valeur inestimable !",
  en: "Thanks again, Pierre, for a day rich in lessons and in reframed beliefs (spoiler alert: you NEVER lead with a product demo!). My advice to anyone reading this: stop wasting time and go listen to Pierre! His teachings will bring you invaluable value!",
  },
  },
  {
  name: "Rémy Deloffre",
  role: "Transformational CFO",
  company: "",
  quote: {
  fr: "Merci pour cette journée riche en transmission, on sent une méthode de vente vécue, revisitée, et transmise avec conviction. Je recommande vivement !!!",
  en: "Thank you for a day so rich in knowledge-sharing. You can feel a sales method that has been lived, revisited, and passed on with conviction. I highly recommend it!!!",
  },
  },
  {
  name: "Bruno Smadja",
  role: "CEO",
  company: "Mobile Film Festival",
  quote: {
  fr: "Une bien belle journée Pierre Gaubil, un grand merci à toi. Toutes tes années de vente sur 2 continents combinées à ton esprit analytique donnent un résultat sacrément puissant. Tu es toujours aussi sharp dans tes analyses, mais j'aime ça :) Je le conseille à tout le monde, à tout âge, car cela permet de questionner nos habitudes de vente avec une véritable méthodologie. Et maintenant, au boulot !!!!",
  en: "A truly great day, Pierre Gaubil, a big thank you. All your years of selling across 2 continents, combined with your analytical mind, produce a seriously powerful result. You're as sharp as ever in your analysis, and I love it :) I recommend it to everyone, at any age, because it lets you question your sales habits with a real methodology. And now, back to work!!!!",
  },
  },
  {
  name: "Sonia Mancy",
  role: "Consultante AI",
  company: "",
  quote: {
  fr: "Merci Pierre pour cette journée décoiffante ! J'ai conclu 2 ventes ce matin à 8h30. Levée aux aurores pour faire de gros ajustements à la préparation de ce RDV. J'ai trouvé où ils avaient mal, j'ai déclenché l'urgence, et là, j'ai sorti la prescription médicale.",
  en: "Thank you, Pierre, for a mind-blowing day! I closed 2 deals this morning at 8:30. I got up at dawn to make major adjustments to my preparation for the meeting. I found where it really hurt, I triggered the urgency, and then I brought out the prescription.",
  },
  },
  {
  name: "Damien Ducourty",
  role: "CEO",
  company: "Zero Limit",
  quote: {
  fr: "Un grand merci Pierre ! Se retrouver une journée à tes côtés, un professionnel qui aime clairement ce qu'il fait et le fait bien, c'est énergisant et inspirant. Être dépositaire de la mise en œuvre de ta méthodologie, fruit de ta passion, de la synthèse de tes lectures et de tes dizaines d'années d'expérience, c'est un privilège ! Et cela ne s'arrête pas là, car l'objectif de Pierre est bien de transformer l'approche de son audience sur l'un des challenges encore trop souvent mal appréciés de l'entrepreneuriat : celui de la vente. Ce qui est offert en détail dans son livre (Sales Unlocked). C'est une évidence : ce type de journée est un rendez-vous incontournable ! Une journée agréable, une transmission de qualité et actionnable immédiatement. Cerise sur le gâteau, tout cela est supporté par un outil IA rapide et pratique. Chapeau bas !",
  en: "A huge thank you, Pierre! Spending a day alongside you, a professional who clearly loves what he does and does it well, is energizing and inspiring. Being entrusted with putting your methodology into practice, the fruit of your passion, your reading and your decades of experience, is a privilege! And it doesn't stop there, because Pierre's goal is to transform how his audience approaches one of the most underestimated challenges of entrepreneurship: selling. It's all laid out in detail in his book (Sales Unlocked). It's obvious: this kind of day is a must! A pleasant day, high-quality teaching that's immediately actionable. The icing on the cake: it's all backed by a fast, practical AI tool. Hats off!",
  },
  },
]

const VISIBLE_TESTIMONIALS = 4
const LONG_QUOTE_LENGTH = 400

function SeminarTestimonials({
  language,
  showAllLabel,
  showLessLabel,
}: {
  language: Lang
  showAllLabel: string
  showLessLabel: string
}) {
  const [expanded, setExpanded] = useState(false)
  const hiddenCount = TESTIMONIALS.length - VISIBLE_TESTIMONIALS
  const visible = expanded ? TESTIMONIALS : TESTIMONIALS.slice(0, VISIBLE_TESTIMONIALS)

  return (
    <>
      <ul id="seminar-testimonials-list" className="mt-12 grid gap-12 md:grid-cols-2">
        {visible.map((item, index) => {
          const paragraphs = item.quote[language].split("\n\n")
          const isLong = item.quote[language].length > LONG_QUOTE_LENGTH
          const attribution = [item.role, item.company].filter(Boolean).join(", ")
          return (
            <li key={item.name || index} className={isLong ? "md:col-span-2" : undefined}>
              <figure className="flex flex-col gap-6 border-t-2 border-orange pt-8">
                <blockquote
                  className={`flex flex-col gap-4 text-pretty font-serif text-navy ${
                    isLong ? "text-sm leading-relaxed md:text-base" : "text-base leading-relaxed md:text-lg"
                  }`}
                >
                  {paragraphs.map((paragraph, i) => (
                    <p key={i}>
                      {i === 0 ? "« " : ""}
                      {paragraph}
                      {i === paragraphs.length - 1 ? " »" : ""}
                    </p>
                  ))}
                </blockquote>
                {item.name ? (
                  <figcaption className="text-sm leading-relaxed text-muted">
                    <span className="font-semibold uppercase tracking-[0.12em] text-navy">{item.name}</span>
                    {attribution ? <span>{` — ${attribution}`}</span> : null}
                  </figcaption>
                ) : null}
              </figure>
            </li>
          )
        })}
      </ul>
      {hiddenCount > 0 ? (
        <button
          type="button"
          onClick={() => setExpanded((value) => !value)}
          aria-expanded={expanded}
          aria-controls="seminar-testimonials-list"
          className="mt-12 inline-flex items-center gap-2 border-b-2 border-orange pb-1 text-sm font-semibold uppercase tracking-[0.12em] text-navy transition-colors hover:text-orange"
        >
          {expanded ? showLessLabel : `${showAllLabel} (${hiddenCount})`}
          <ChevronDown aria-hidden="true" className={`size-4 transition-transform ${expanded ? "rotate-180" : ""}`} />
        </button>
      ) : null}
    </>
  )
}

const CONTENT: Record<
  Lang,
  {
    eyebrow: string
    title: string[]
    lead: string[]
    meta: string[]
    problemTitle: string
    problemLead: [string, string]
    practiceTitle: string
    questions: { title: string; body: string }[]
    outcomes: { title: string; intro: string; items: string[]; closing: string }
    audience: { title: string; groups: string[]; warning: string }
    blockers: {
      title: string
      lead: string
      headers: [string, string]
      rows: [string, string][]
    }
    program: {
      eyebrow: string
      title: string
      lead: string
      frequency: string
      hours: string
      parts: { label: string; slots: { time: string; title: string; detail: string }[] }[]
    }
    testimonialsTitle: string
    testimonialsShowAll: string
    testimonialsShowLess: string
    closingTitle: string
    closingLead: string
    closing: string
    cta: string
    newTab: string
    booking: {
      intro: string
      bookStep: string
      bookTitle: string
      bookPrice: string
      bookCta: string
      bookConfirm: string
      seminarStep: string
      seminarPrice: string
      locked: string
    }
    guaranteeTitle: string
    guarantee: string
  }
> = {
  fr: {
    eyebrow: "Masterclass · Transformer les conversations commerciales en décisions d'achat",
    title: ["La plupart des commerciaux essaient de vendre.", "C'est bien ça le problème."],
    lead: [
      "Votre travail n'est pas de convaincre quelqu'un d'acheter. C'est de comprendre ce qui le fait décider.",
      "Une journée pour repenser tout ce que vous pensiez savoir sur la vente.",
    ],
    meta: ["18 janvier ou 23 février", "Paris", "8 heures", "299 €"],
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
      title: "Après une journée, vous ne regarderez plus votre pipeline de la même façon.",
      intro: "Vous saurez :",
      items: [
        "Distinguer les vraies opportunités des vœux pieux.",
        "Identifier ce qui empêche réellement un prospect de décider.",
        "Arrêter de perdre du temps sur des deals que vous ne devriez pas poursuivre.",
        "Faire avancer les conversations vers des décisions, pas vers des relances sans fin.",
        "Savoir quoi demander ensuite — et pourquoi.",
      ],
      closing: "Ce n'est pas une énième technique de vente. C'est une nouvelle façon de penser.",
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
      title: "Vos ventes bloquent. Apprenez à comprendre pourquoi.",
      lead: "Pendant cette journée, vous apprendrez à lire autrement vos opportunités pour savoir quoi approfondir, comment avancer et quand renoncer.",
      headers: ["Ce que vous apprendrez", "Le problème que vous résolvez"],
      rows: [
        ["Distinguer les faits des suppositions", "Arrêter de perdre des deals qu'on croyait gagnés"],
        ["Comprendre les décisions", "Réduire les cycles de vente interminables"],
        ["Qualifier radicalement", "Ne plus perdre de temps avec les mauvais prospects"],
        ["Construire de l'impact", "Réduire la pression sur les remises"],
        ["Savoir renoncer", "Concentrer les commerciaux sur les bonnes opportunités"],
      ],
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
            { time: "09h20", title: "La méthode", detail: "Les quatre données de la vente" },
            { time: "10h20", title: "Savoir comment on vend", detail: "Le Sales Playbook" },
            { time: "11h30", title: "Le prospect", detail: "Est-il fait pour nous ?" },
            { time: "12h10", title: "Les conversations", detail: "Quoi documenter, et dans quel ordre" },
          ],
        },
        {
          label: "Après-midi",
          slots: [
            { time: "14h00", title: "Porte 1", detail: "Est-ce que je reste ?" },
            { time: "15h00", title: "Porte 2", detail: "Est-ce que je peux vendre ?" },
            { time: "16h00", title: "Porte 3 et momentum", detail: "Impact, adoption, décision" },
            { time: "16h30", title: "La preuve et clôture", detail: "Ce qui est vraiment établi" },
          ],
        },
      ],
    },
    testimonialsTitle: "Ils y étaient.",
    testimonialsShowAll: "Voir tous les témoignages",
    testimonialsShowLess: "Réduire",
    closingTitle: "Et si vous arrêtiez enfin de courir après vos prospects ?",
    closingLead: "Une journée pour changer définitivement votre manière d'aborder la vente.",
    closing:
      "Une journée avec Pierre Gaubil. Le 18 janvier ou le 23 février, à Paris. 299 €, plus le livre Sales Unlocked (26 €).",
    cta: "Je réserve ma place",
    chooseDate: "Choisissez votre date",
    sessions: [
      { id: "2027-01-18", label: "Lundi 18 janvier", detail: "Paris · 9h – 17h" },
      { id: "2027-02-23", label: "Mardi 23 février", detail: "Paris · 9h – 17h" },
    ],
    newTab: "ouvre un nouvel onglet",
    booking: {
      intro: "L'inscription comprend le séminaire et le livre Sales Unlocked, qui sert de support à la journée.",
      bookStep: "1. Le livre",
      bookTitle: "Sales Unlocked",
      bookPrice: "26 €",
      bookCta: "Acheter sur Amazon",
      bookConfirm: "J'ai acheté le livre Sales Unlocked",
      seminarStep: "2. Le séminaire",
      seminarPrice: "299 €",
      locked: "Confirmez l'achat du livre pour choisir votre date.",
    },
    guaranteeTitle: "Satisfait ou remboursé",
    guarantee:
      "Je crois tellement à ce séminaire que si vous n'êtes pas satisfait, je vous rembourse la journée.",
  },
  en: {
    eyebrow: "Masterclass · Turn sales conversations into buying decisions",
    title: ["Most salespeople are trying to sell.", "That's the problem."],
    lead: [
      "Your job isn't to convince someone to buy. It's to understand what makes them decide.",
      "One day to rethink everything you thought you knew about selling.",
    ],
    meta: ["January 18 or February 23", "Paris", "8 hours", "€299"],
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
      title: "After one day, you won't look at your pipeline the same way.",
      intro: "You'll know how to:",
      items: [
        "Distinguish real opportunities from wishful thinking.",
        "Identify what's actually preventing a prospect from deciding.",
        "Stop wasting time on deals you shouldn't pursue.",
        "Move conversations toward decisions, not endless follow-ups.",
        "Know what to ask next — and why.",
      ],
      closing: "This isn't another sales technique. It's a new way of thinking.",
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
      title: "Your deals are stuck. Learn to understand why.",
      lead: "During this day, you'll learn to read your opportunities differently, so you know what to dig into, how to move forward, and when to walk away.",
      headers: ["What you'll learn", "The problem it solves"],
      rows: [
        ["Separate facts from assumptions", "Stop losing deals you thought you'd won"],
        ["Understand decisions", "Shorten never-ending sales cycles"],
        ["Qualify radically", "Stop wasting time on the wrong prospects"],
        ["Build impact", "Reduce pressure on discounts"],
        ["Know when to walk away", "Focus salespeople on the right opportunities"],
      ],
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
            { time: "9:20", title: "The method", detail: "The four data points of a sale" },
            { time: "10:20", title: "Knowing how you sell", detail: "The Sales Playbook" },
            { time: "11:30", title: "The prospect", detail: "Are they right for us?" },
            { time: "12:10", title: "Conversations", detail: "What to document, and in what order" },
          ],
        },
        {
          label: "Afternoon",
          slots: [
            { time: "14:00", title: "Door 1", detail: "Do I stay?" },
            { time: "15:00", title: "Door 2", detail: "Can I sell?" },
            { time: "16:00", title: "Door 3 and momentum", detail: "Impact, adoption, decision" },
            { time: "16:30", title: "Proof and wrap-up", detail: "What's actually established" },
          ],
        },
      ],
    },
    testimonialsTitle: "They were there.",
    testimonialsShowAll: "See all testimonials",
    testimonialsShowLess: "Show less",
    closingTitle: "What if you finally stopped chasing your prospects?",
    closingLead: "One day to permanently change the way you approach selling.",
    closing:
      "A day with Pierre Gaubil. January 18 or February 23, in Paris. €299, plus the Sales Unlocked book (€26).",
    cta: "Book my place",
    chooseDate: "Choose your date",
    sessions: [
      { id: "2027-01-18", label: "Monday, January 18", detail: "Paris · 9am – 5pm" },
      { id: "2027-02-23", label: "Tuesday, February 23", detail: "Paris · 9am – 5pm" },
    ],
    newTab: "opens a new tab",
    booking: {
      intro: "Registration includes the seminar and the Sales Unlocked book, which the day is built on.",
      bookStep: "1. The book",
      bookTitle: "Sales Unlocked",
      bookPrice: "€26",
      bookCta: "Buy on Amazon",
      bookConfirm: "I've bought the Sales Unlocked book",
      seminarStep: "2. The seminar",
      seminarPrice: "€299",
      locked: "Confirm you've bought the book to choose your date.",
    },
    guaranteeTitle: "Satisfied or refunded",
    guarantee:
      "I believe in this seminar so much that if you're not satisfied, I'll refund the day.",
  },
}

type SeminarContent = (typeof CONTENT)[Lang]

function ReserveButton({ t, className = "" }: { t: SeminarContent; className?: string }) {
  const [hasBook, setHasBook] = useState(false)

  return (
    <Popover>
      <PopoverTrigger asChild>
        <button
          type="button"
          className={`inline-flex items-center gap-2 rounded-full bg-navy px-7 py-3.5 text-base font-semibold text-white transition-transform hover:-translate-y-0.5 data-[state=open]:translate-y-0 ${className}`}
        >
          {t.cta}
          <ChevronDown className="h-4 w-4" aria-hidden="true" />
        </button>
      </PopoverTrigger>
      <PopoverContent
        align="start"
        sideOffset={10}
        className="w-[22rem] max-w-[calc(100vw-2rem)] rounded-2xl border-line bg-paper p-3 text-navy shadow-lg"
      >
        <p className="px-2 pb-3 pt-1 text-sm leading-relaxed text-navy/75">{t.booking.intro}</p>

        <div className="flex flex-col gap-3 rounded-xl border border-line p-3">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-navy/60">{t.booking.bookStep}</p>
          <div className="flex items-baseline justify-between gap-4">
            <span className="font-serif text-lg leading-snug">{t.booking.bookTitle}</span>
            <span className="text-sm font-semibold">{t.booking.bookPrice}</span>
          </div>
          <a
            href={BOOK_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-navy px-4 py-2 text-sm font-semibold transition-colors hover:bg-navy hover:text-white"
          >
            {t.booking.bookCta}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
            <span className="sr-only">({t.newTab})</span>
          </a>
          <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed">
            <input
              type="checkbox"
              checked={hasBook}
              onChange={(e) => setHasBook(e.target.checked)}
              className="mt-1 h-4 w-4 shrink-0 accent-navy"
            />
            {t.booking.bookConfirm}
          </label>
        </div>

        <div className="mt-3 flex items-baseline justify-between px-2 pt-1">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-navy/60">
            {t.booking.seminarStep} · {t.chooseDate}
          </p>
          <span className="text-sm font-semibold">{t.booking.seminarPrice}</span>
        </div>
        {!hasBook && (
          <p className="px-2 pt-1 text-sm text-navy/60" role="status">
            {t.booking.locked}
          </p>
        )}
        <ul className="flex flex-col">
          {t.sessions.map((session) => (
            <li key={session.id}>
              <a
                href={hasBook ? bookingUrlFor(session.id) : undefined}
                aria-disabled={!hasBook}
                target="_blank"
                rel="noopener noreferrer"
                className={`group flex items-center justify-between gap-4 rounded-xl px-2 py-3 transition-colors focus-visible:outline-none ${
                  hasBook ? "hover:bg-navy/5 focus-visible:bg-navy/5" : "cursor-not-allowed opacity-40"
                }`}
              >
                <span className="flex flex-col">
                  <span className="font-serif text-lg leading-snug">{session.label}</span>
                  <span className="text-sm text-navy/70">{session.detail}</span>
                </span>
                <ArrowRight
                  className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
                <span className="sr-only">({t.newTab})</span>
              </a>
            </li>
          ))}
        </ul>
      </PopoverContent>
    </Popover>
  )
}

export function SeminarPage() {
  const { language } = useLanguage()
  const t = CONTENT[language]

  return (
    <div className="min-h-screen bg-paper">
      <SiteHeader />

      {/* ---------- Hero: the promise, then the practical facts ---------- */}
      <section className="border-b border-line bg-orange px-6 py-20 text-navy-deep md:px-10 md:py-28">
        <div className="mx-auto max-w-[900px]">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-deep/70">{t.eyebrow}</p>
          <h1 className="mt-6 font-serif text-4xl font-normal leading-[1.05] md:text-5xl lg:text-6xl">
            {t.title.map((line, i) => (
              <span key={line} className={`block text-balance ${i === t.title.length - 1 ? "text-white" : ""}`}>
                {line}
              </span>
            ))}
          </h1>
          <div className="mt-8 flex max-w-[680px] flex-col gap-4 text-lg leading-relaxed text-navy-deep md:text-xl">
            {t.lead.map((p) => (
              <p key={p} className="text-pretty">
                {p}
              </p>
            ))}
          </div>
          <ul className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-medium uppercase tracking-[0.12em] text-navy-deep/80">
            {t.meta.map((item, i) => (
              <li key={item} className="flex items-center gap-4">
                {i > 0 && (
                  <span aria-hidden="true" className="text-navy-deep/40">
                    ·
                  </span>
                )}
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <div className="mt-10">
            <ReserveButton t={t} />
          </div>
        </div>
      </section>

      {/* ---------- The problem ---------- */}
      <section className="border-b border-line px-6 py-20 md:px-10 md:py-24">
        <div className="mx-auto flex max-w-[720px] flex-col gap-5">
          <h2 className="text-balance font-serif text-3xl font-normal leading-tight text-navy md:text-4xl">
            {t.problemTitle}
          </h2>
          <p className="text-pretty text-lg leading-relaxed text-navy md:text-xl">
            {t.problemLead[0]} <strong className="font-semibold">{t.problemLead[1]}</strong>
          </p>
        </div>
      </section>

      {/* ---------- The click: the three questions are the signature element ---------- */}
      <section className="border-b border-line px-6 py-20 md:px-10 md:py-24">
        <div className="mx-auto max-w-[900px]">
          <h2 className="text-balance font-serif text-3xl font-normal leading-tight text-navy md:text-4xl">
            {t.practiceTitle}
          </h2>
          <ul className="mt-12 flex flex-col">
            {t.questions.map((q, i) => (
              <li
                key={q.title}
                className="flex items-baseline gap-5 border-t border-line py-6 last:border-b"
              >
                <span className="font-mono text-sm font-semibold text-orange" aria-hidden="true">
                  {`0${i + 1}`}
                </span>
                <div className="flex flex-col gap-2">
                  <h3 className="text-pretty font-serif text-xl font-normal leading-snug text-navy md:text-2xl">
                    {q.title}
                  </h3>
                  <p className="text-pretty text-base leading-relaxed text-muted md:text-lg">{q.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- What you leave with ---------- */}
      <section aria-labelledby="seminar-outcomes" className="bg-navy-deep px-6 py-20 md:px-10 md:py-24">
        <div className="mx-auto max-w-[900px]">
          <h2
            id="seminar-outcomes"
            className="text-balance font-serif text-2xl font-normal leading-snug text-white md:text-3xl lg:text-4xl"
          >
            {t.outcomes.title}
          </h2>
          <p className="mt-10 text-lg leading-relaxed text-white/70 md:text-xl">{t.outcomes.intro}</p>
          <ul className="mt-6 flex flex-col">
            {t.outcomes.items.map((item) => (
              <li
                key={item}
                className="flex items-baseline gap-4 border-t border-white/15 py-4 text-lg leading-relaxed text-white last:border-b md:text-xl"
              >
                <span className="text-orange" aria-hidden="true">
                  {"→"}
                </span>
                <span className="text-pretty">{item}</span>
              </li>
            ))}
          </ul>
          <p className="mt-10 text-balance font-serif text-xl font-normal leading-snug text-orange md:text-2xl">
            {t.outcomes.closing}
          </p>
        </div>
      </section>

      {/* ---------- Who should attend ---------- */}
      <section aria-labelledby="seminar-audience" className="border-b border-line px-6 py-20 md:px-10 md:py-24">
        <div className="mx-auto max-w-[900px]">
          <h2
            id="seminar-audience"
            className="text-balance font-serif text-3xl font-normal leading-tight text-navy md:text-4xl"
          >
            {t.audience.title}
          </h2>
          <ul className="mt-12 grid gap-8 md:grid-cols-3">
            {t.audience.groups.map((group) => (
              <li
                key={group}
                className="text-pretty border-t-2 border-navy pt-6 font-serif text-xl leading-snug text-navy md:text-2xl"
              >
                {group}
              </li>
            ))}
          </ul>
          <p className="mt-12 text-pretty border-l-2 border-orange pl-4 text-lg font-semibold leading-relaxed text-navy md:text-xl">
            {t.audience.warning}
          </p>
        </div>
      </section>

      {/* ---------- Why deals get stuck: skill → problem solved ---------- */}
      <section aria-labelledby="seminar-blockers" className="border-b border-line px-6 py-20 md:px-10 md:py-24">
        <div className="mx-auto max-w-[900px]">
          <h2
            id="seminar-blockers"
            className="text-balance font-serif text-3xl font-normal leading-tight text-navy md:text-4xl"
          >
            {t.blockers.title}
          </h2>
          <p className="mt-5 max-w-[720px] text-pretty text-lg leading-relaxed text-muted md:text-xl">
            {t.blockers.lead}
          </p>
          <table className="mt-12 w-full table-fixed border-collapse text-left">
            <thead>
              <tr className="border-b-2 border-navy">
                {t.blockers.headers.map((header) => (
                  <th
                    key={header}
                    scope="col"
                    className="pb-4 pr-4 align-bottom text-xs font-semibold uppercase tracking-[0.16em] text-navy md:text-sm"
                  >
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {t.blockers.rows.map(([skill, problem]) => (
                <tr key={skill} className="border-b border-line">
                  <th
                    scope="row"
                    className="py-5 pr-4 align-top text-pretty font-serif text-lg font-normal leading-snug text-navy md:text-2xl"
                  >
                    {skill}
                  </th>
                  <td className="py-5 align-top text-pretty text-base leading-relaxed text-muted md:text-lg">
                    {problem}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* ---------- Programme of the day ---------- */}
      <section
        aria-labelledby="seminar-program"
        className="border-b border-line bg-orange px-6 py-20 text-navy-deep md:px-10 md:py-28"
      >
        <div className="mx-auto max-w-[900px]">
          <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3 border-b-2 border-white/80 pb-6">
            <p className="font-serif text-6xl font-semibold uppercase leading-none tracking-tight text-white md:text-8xl">
              {t.program.eyebrow}
            </p>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-navy-deep md:text-base">
              {t.program.hours}
            </p>
          </div>
          <h2
            id="seminar-program"
            className="mt-10 text-balance font-serif text-4xl font-normal leading-tight text-navy-deep md:text-5xl"
          >
            {t.program.title}
          </h2>
          <p className="mt-5 max-w-[720px] text-pretty text-lg leading-relaxed text-navy-deep/85 md:text-xl">
            {t.program.lead}
          </p>
          <div className="mt-12 grid gap-12 md:grid-cols-2 md:gap-10">
            {t.program.parts.map((part) => (
              <div key={part.label}>
                <h3 className="border-b-2 border-navy-deep pb-3 text-xs font-semibold uppercase tracking-[0.16em] text-navy-deep md:text-sm">
                  {part.label}
                </h3>
                <ol className="flex flex-col">
                  {part.slots.map((slot) => (
                    <li key={slot.time} className="flex items-baseline gap-5 border-b border-navy-deep/20 py-4">
                      <time className="w-12 shrink-0 font-mono text-sm font-bold text-navy-deep">{slot.time}</time>
                      <div className="flex flex-col gap-1">
                        <span className="text-pretty font-serif text-lg leading-snug text-navy-deep md:text-xl">
                          {slot.title}
                        </span>
                        <span className="text-pretty text-base leading-relaxed text-navy-deep/80">{slot.detail}</span>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
          <p className="mt-12 text-pretty border-l-4 border-navy-deep pl-4 text-lg font-semibold leading-relaxed text-navy-deep md:text-xl">
            {t.program.frequency}
          </p>
        </div>
      </section>

      {/* ---------- Testimonials ---------- */}
      <section aria-labelledby="seminar-testimonials" className="border-b border-line px-6 py-20 md:px-10 md:py-24">
        <div className="mx-auto max-w-[900px]">
          <h2
            id="seminar-testimonials"
            className="text-balance font-serif text-3xl font-normal leading-tight text-navy md:text-4xl"
          >
            {t.testimonialsTitle}
          </h2>
          <SeminarTestimonials
            language={language}
            showAllLabel={t.testimonialsShowAll}
            showLessLabel={t.testimonialsShowLess}
          />
        </div>
      </section>

      {/* ---------- Closing call to action ---------- */}
      <section className="px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto flex max-w-[900px] flex-col items-start gap-8">
          <div className="flex flex-col gap-4">
            <h2 className="text-balance font-serif text-3xl font-normal leading-tight text-navy md:text-5xl">
              {t.closingTitle}
            </h2>
            <p className="text-pretty text-lg leading-relaxed text-navy/80 md:text-xl">
              {t.closingLead}
            </p>
          </div>
          <p className="text-balance font-serif text-2xl font-normal leading-snug text-navy md:text-3xl">
            {t.closing}
          </p>
          <ReserveButton t={t} />
          <div className="flex max-w-[640px] flex-col gap-2 border-t border-navy/15 pt-6">
            <p className="font-serif text-xl font-normal text-navy">{t.guaranteeTitle}</p>
            <p className="text-pretty text-base leading-relaxed text-navy/80">{t.guarantee}</p>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  )
}
