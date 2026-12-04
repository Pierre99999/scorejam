"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { Analytics } from "@vercel/analytics/react"
import { track } from "@vercel/analytics"
import { ArrowRight, ChevronDown, ShieldCheck, Users } from "lucide-react"
import { useLanguage } from "@/lib/language-context"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { TESTIMONIALS, type Lang, type SeminarTestimonial } from "@/lib/seminar-testimonials"

/* ==========================================================================
 * Settings you can edit. Any value left as `null` is simply not shown.
 * ========================================================================== */

/**
 * One Stripe payment link per date (must charge 299 €, book included).
 * TODO: both dates still point to the former single link; replace each with its own link.
 * Set `soldOut: true` to show a date as "Complet" and disable it.
 */
const SESSIONS: { id: string; paymentUrl: string; soldOut: boolean }[] = [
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
const SEATS_PER_SESSION: number | null = null

/** Number of salespeople and leaders trained so far, e.g. 400. */
const TRAINED_COUNT: number | null = null

/** Name of the testimonial shown right under the hero (removed from the main list). */
const FEATURED_TESTIMONIAL = "Sonia Mancy"

const PRACTICAL: {
  address: string | null
  lunchIncluded: boolean | null
} = {
  address: null,
  lunchIncluded: null,
}

const EDITABLE: Record<
  Lang,
  {
    /** What the participant takes home at the end of the day. */
    promise: string | null
    /** Precise refund condition. Falls back to the current guarantee text. */
    guaranteeCondition: string | null
    faq: { readBefore: string | null; changeDate: string | null; invoice: string | null }
  }
> = {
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

type CtaLocation = "hero" | "after_outcomes" | "closing" | "sticky"

const CONTENT = {
  fr: {
    eyebrow: "Masterclass · Transformer les conversations commerciales en décisions d'achat",
    title: ["La plupart des commerciaux essaient de vendre.", "C'est bien ça le problème."],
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
    eyebrow: "Masterclass · Turn sales conversations into buying decisions",
    title: ["Most salespeople are trying to sell.", "That's the problem."],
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

type SeminarContent = (typeof CONTENT)[Lang]

const featured = TESTIMONIALS.find((item) => item.name === FEATURED_TESTIMONIAL)
const listedTestimonials = TESTIMONIALS.filter((item) => item !== featured)

const VISIBLE_TESTIMONIALS = 4
const LONG_QUOTE_LENGTH = 400

function attributionOf(item: SeminarTestimonial) {
  return [item.role, item.company].filter(Boolean).join(", ")
}

function TestimonialAvatar({ item, size }: { item: SeminarTestimonial; size: number }) {
  if (!item.photo) return null
  return (
    <Image
      src={item.photo}
      alt=""
      width={size}
      height={size}
      className="shrink-0 rounded-full border border-line bg-white object-cover"
      style={{ width: size, height: size }}
    />
  )
}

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
  const hiddenCount = listedTestimonials.length - VISIBLE_TESTIMONIALS
  const visible = expanded ? listedTestimonials : listedTestimonials.slice(0, VISIBLE_TESTIMONIALS)

  return (
    <>
      <ul id="seminar-testimonials-list" className="mt-12 grid gap-12 md:grid-cols-2">
        {visible.map((item, index) => {
          const paragraphs = item.quote[language].split("\n\n")
          const isLong = item.quote[language].length > LONG_QUOTE_LENGTH
          const attribution = attributionOf(item)
          return (
            <li key={item.name || index} className={isLong ? "md:col-span-2" : undefined}>
              <figure className="flex flex-col gap-6 border-t-2 border-orange pt-8">
                <blockquote className="flex flex-col gap-3 text-pretty font-serif text-sm leading-relaxed text-navy">
                  {paragraphs.map((paragraph, i) => (
                    <p key={i}>
                      {i === 0 ? "« " : ""}
                      {paragraph}
                      {i === paragraphs.length - 1 ? " »" : ""}
                    </p>
                  ))}
                </blockquote>
                {item.name ? (
                  <figcaption className="flex items-center gap-3 text-sm leading-relaxed text-muted">
                    <TestimonialAvatar item={item} size={40} />
                    <span>
                      <span className="font-semibold uppercase tracking-[0.12em] text-navy">{item.name}</span>
                      {attribution ? <span>{` — ${attribution}`}</span> : null}
                    </span>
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

function ReserveButton({
  t,
  location,
  tone = "navy",
  side = "bottom",
  className = "",
}: {
  t: SeminarContent
  location: CtaLocation
  tone?: "navy" | "orange"
  side?: "top" | "bottom"
  className?: string
}) {
  const toneClass =
    tone === "orange"
      ? "bg-orange text-navy-deep hover:bg-white"
      : "bg-navy text-white hover:bg-navy-deep"

  return (
    <Popover
      onOpenChange={(open) => {
        if (open) track("masterclass_cta_click", { location })
      }}
    >
      <PopoverTrigger asChild>
        <button
          type="button"
          className={`inline-flex w-full items-center justify-center gap-2 rounded-full px-8 py-4 text-base font-semibold shadow-md transition-all hover:-translate-y-0.5 data-[state=open]:translate-y-0 md:w-auto md:text-lg ${toneClass} ${className}`}
        >
          {t.cta}
          <ChevronDown className="h-4 w-4" aria-hidden="true" />
        </button>
      </PopoverTrigger>
      <PopoverContent
        align={side === "top" ? "center" : "start"}
        side={side}
        sideOffset={10}
        className="w-[22rem] max-w-[calc(100vw-2rem)] rounded-2xl border-line bg-paper p-3 text-navy shadow-lg"
      >
        <div className="flex flex-col gap-1 px-2 pb-3 pt-1">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-navy/60">{t.chooseDate}</p>
          <p className="text-pretty text-sm font-semibold leading-relaxed">{t.price}</p>
          {SEATS_PER_SESSION ? (
            <p className="flex items-center gap-1.5 text-sm text-navy/70">
              <Users className="h-3.5 w-3.5" aria-hidden="true" />
              {t.seats(SEATS_PER_SESSION)}
            </p>
          ) : null}
        </div>
        <ul className="flex flex-col border-t border-line pt-1">
          {SESSIONS.map((session) => {
            const copy = t.sessions[session.id]
            if (!copy) return null
            const body = (
              <>
                <span className="flex flex-col">
                  <span className="font-serif text-lg leading-snug">{copy.label}</span>
                  <span className="text-sm text-navy/70">{copy.detail}</span>
                </span>
                {session.soldOut ? (
                  <span className="shrink-0 rounded-full border border-navy/30 px-2.5 py-0.5 text-xs font-semibold uppercase tracking-[0.12em] text-navy/70">
                    {t.soldOut}
                  </span>
                ) : (
                  <ArrowRight
                    className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                )}
              </>
            )
            return (
              <li key={session.id}>
                {session.soldOut ? (
                  <div
                    aria-disabled="true"
                    className="flex cursor-not-allowed items-center justify-between gap-4 rounded-xl px-2 py-3 opacity-50"
                  >
                    {body}
                  </div>
                ) : (
                  <a
                    href={session.paymentUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => track("masterclass_date_select", { session: session.id, location })}
                    className="group flex items-center justify-between gap-4 rounded-xl px-2 py-3 transition-colors hover:bg-navy/5 focus-visible:bg-navy/5 focus-visible:outline-none"
                  >
                    {body}
                    <span className="sr-only">({t.newTab})</span>
                  </a>
                )}
              </li>
            )
          })}
        </ul>
      </PopoverContent>
    </Popover>
  )
}

function CtaNotes({ t, tone = "dark" }: { t: SeminarContent; tone?: "dark" | "light" }) {
  const color = tone === "light" ? "text-white/75" : "text-navy-deep/80"
  return (
    <ul className={`flex flex-wrap items-center gap-x-4 gap-y-1 text-sm ${color}`}>
      <li className="flex items-center gap-1.5">
        <ShieldCheck className="h-4 w-4" aria-hidden="true" />
        {t.guaranteeShort}
      </li>
      {SEATS_PER_SESSION ? (
        <li className="flex items-center gap-1.5">
          <Users className="h-4 w-4" aria-hidden="true" />
          {t.seats(SEATS_PER_SESSION)}
        </li>
      ) : null}
    </ul>
  )
}

export function SeminarPage() {
  const { language } = useLanguage()
  const t = CONTENT[language]
  const editable = EDITABLE[language]
  const guaranteeText = editable.guaranteeCondition ?? t.guarantee

  const heroRef = useRef<HTMLElement>(null)
  const closingRef = useRef<HTMLElement>(null)
  const [showSticky, setShowSticky] = useState(false)

  useEffect(() => {
    function update() {
      const hero = heroRef.current
      const closing = closingRef.current
      if (!hero || !closing) return
      setShowSticky(
        hero.getBoundingClientRect().bottom < 0 && closing.getBoundingClientRect().top > window.innerHeight,
      )
    }
    update()
    window.addEventListener("scroll", update, { passive: true })
    window.addEventListener("resize", update)
    return () => {
      window.removeEventListener("scroll", update)
      window.removeEventListener("resize", update)
    }
  }, [])

  const practicalItems = [
    { label: t.practicalLabels.place, value: PRACTICAL.address ?? t.practicalValues.defaultPlace },
    { label: t.practicalLabels.hours, value: t.practicalValues.hours },
    PRACTICAL.lunchIncluded === null
      ? null
      : {
          label: t.practicalLabels.lunch,
          value: PRACTICAL.lunchIncluded ? t.practicalValues.lunchIncluded : t.practicalValues.lunchNotIncluded,
        },
    SEATS_PER_SESSION ? { label: t.practicalLabels.group, value: t.practicalValues.group(SEATS_PER_SESSION) } : null,
    { label: t.practicalLabels.book, value: t.practicalValues.book },
  ].filter((item): item is { label: string; value: string } => item !== null)

  const faqItems = [
    { id: "book", q: t.faqQuestions.book, a: t.faqBookAnswer },
    { id: "read-before", q: t.faqQuestions.readBefore, a: editable.faq.readBefore },
    { id: "change-date", q: t.faqQuestions.changeDate, a: editable.faq.changeDate },
    { id: "guarantee", q: t.faqQuestions.guarantee, a: guaranteeText },
    { id: "invoice", q: t.faqQuestions.invoice, a: editable.faq.invoice },
    { id: "not-for", q: t.faqQuestions.notFor, a: t.audience.warning },
  ].filter((item): item is { id: string; q: string; a: string } => Boolean(item.a))

  return (
    <div className="min-h-screen bg-paper">
      <Analytics />
      <SiteHeader variant="minimal" />

      <main>
        {/* ---------- Hero: promise, author, single action ---------- */}
        <section ref={heroRef} className="border-b border-line bg-orange px-6 py-16 text-navy-deep md:px-10 md:py-24">
          <div className="mx-auto grid max-w-[1100px] gap-12 md:grid-cols-[minmax(0,1fr)_260px] md:items-start lg:gap-16">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-deep/70">{t.eyebrow}</p>
              <h1 className="mt-6 font-serif text-4xl font-normal leading-[1.05] md:text-5xl lg:text-6xl">
                {t.title.map((line, i) => (
                  <span key={line} className={`block text-balance ${i === t.title.length - 1 ? "text-white" : ""}`}>
                    {line}
                  </span>
                ))}
              </h1>
              <div className="mt-8 flex max-w-[640px] flex-col gap-4 text-lg leading-relaxed text-navy-deep md:text-xl">
                {t.lead.map((p) => (
                  <p key={p} className="text-pretty">
                    {p}
                  </p>
                ))}
                {editable.promise ? (
                  <p className="text-pretty border-l-4 border-navy-deep pl-4 font-semibold">{editable.promise}</p>
                ) : null}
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
              <div className="mt-8 flex flex-col gap-4">
                <p className="text-pretty text-base font-semibold text-navy-deep md:text-lg">{t.price}</p>
                <ReserveButton t={t} location="hero" />
                <CtaNotes t={t} />
              </div>
            </div>

            <figure className="flex flex-col gap-5 md:pt-10">
              <Image
                src="/images/pierre-gaubil.png"
                alt={t.author.name}
                width={400}
                height={536}
                priority
                className="aspect-[4/5] w-full max-w-[260px] rounded-2xl object-cover shadow-md"
              />
              <figcaption className="flex flex-col gap-2">
                <span className="font-serif text-xl text-navy-deep">{t.author.name}</span>
                <ul className="flex flex-col gap-1.5 text-sm leading-relaxed text-navy-deep/85">
                  {t.author.credentials.map((line) => (
                    <li key={line} className="border-t border-navy-deep/20 pt-1.5">
                      {line}
                    </li>
                  ))}
                </ul>
              </figcaption>
            </figure>
          </div>
        </section>

        {/* ---------- Strongest testimonial, right under the hero ---------- */}
        {featured ? (
          <section aria-label={t.testimonialsTitle} className="border-b border-line px-6 py-16 md:px-10 md:py-20">
            <figure className="mx-auto flex max-w-[900px] flex-col gap-6">
              <blockquote className="text-balance font-serif text-2xl font-normal leading-snug text-navy md:text-3xl">
                {`« ${featured.quote[language]} »`}
              </blockquote>
              <figcaption className="flex items-center gap-3 text-sm leading-relaxed text-muted">
                <TestimonialAvatar item={featured} size={48} />
                <span>
                  <span className="font-semibold uppercase tracking-[0.12em] text-navy">{featured.name}</span>
                  {attributionOf(featured) ? <span>{` — ${attributionOf(featured)}`}</span> : null}
                </span>
              </figcaption>
            </figure>
          </section>
        ) : null}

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

        {/* ---------- Three convictions ---------- */}
        <section className="border-b border-line px-6 py-20 md:px-10 md:py-24">
          <div className="mx-auto max-w-[900px]">
            <h2 className="text-balance font-serif text-3xl font-normal leading-tight text-navy md:text-4xl">
              {t.practiceTitle}
            </h2>
            <ul className="mt-12 flex flex-col">
              {t.questions.map((q, i) => (
                <li key={q.title} className="flex items-baseline gap-5 border-t border-line py-6 last:border-b">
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

        {/* ---------- What you leave with + second CTA ---------- */}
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
            <div className="mt-10 flex flex-col gap-4">
              <p className="text-pretty text-base font-semibold text-white">{t.price}</p>
              <ReserveButton t={t} location="after_outcomes" tone="orange" />
              <CtaNotes t={t} tone="light" />
            </div>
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

        {/* ---------- Why deals get stuck ---------- */}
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

        {/* ---------- Testimonials, before the programme ---------- */}
        <section aria-labelledby="seminar-testimonials" className="border-b border-line px-6 py-20 md:px-10 md:py-24">
          <div className="mx-auto max-w-[900px]">
            <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
              <h2
                id="seminar-testimonials"
                className="text-balance font-serif text-3xl font-normal leading-tight text-navy md:text-4xl"
              >
                {t.testimonialsTitle}
              </h2>
              {TRAINED_COUNT ? (
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-orange">
                  {t.trained(TRAINED_COUNT)}
                </p>
              ) : null}
            </div>
            <SeminarTestimonials
              language={language}
              showAllLabel={t.testimonialsShowAll}
              showLessLabel={t.testimonialsShowLess}
            />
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
                          <span className="text-pretty text-base leading-relaxed text-navy-deep/80">
                            {slot.detail}
                          </span>
                          {slot.benefit ? (
                            <span className="text-pretty text-sm font-semibold leading-relaxed text-white">
                              {`→ ${slot.benefit}`}
                            </span>
                          ) : null}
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

        {/* ---------- Practical details ---------- */}
        <section aria-labelledby="seminar-practical" className="border-b border-line px-6 py-20 md:px-10 md:py-24">
          <div className="mx-auto max-w-[900px]">
            <h2
              id="seminar-practical"
              className="text-balance font-serif text-3xl font-normal leading-tight text-navy md:text-4xl"
            >
              {t.practicalTitle}
            </h2>
            <dl className="mt-10 grid gap-x-10 sm:grid-cols-2">
              {practicalItems.map((item) => (
                <div key={item.label} className="flex flex-col gap-1 border-t border-line py-5">
                  <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">{item.label}</dt>
                  <dd className="text-pretty font-serif text-lg leading-snug text-navy md:text-xl">{item.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ---------- FAQ ---------- */}
        <section aria-labelledby="seminar-faq" className="border-b border-line px-6 py-20 md:px-10 md:py-24">
          <div className="mx-auto max-w-[900px]">
            <h2
              id="seminar-faq"
              className="text-balance font-serif text-3xl font-normal leading-tight text-navy md:text-4xl"
            >
              {t.faqTitle}
            </h2>
            <Accordion type="single" collapsible className="mt-10 border-t border-line">
              {faqItems.map((item) => (
                <AccordionItem key={item.id} value={item.id} className="border-line">
                  <AccordionTrigger className="py-5 text-left font-serif text-lg font-normal text-navy hover:no-underline md:text-xl">
                    {item.q}
                  </AccordionTrigger>
                  <AccordionContent className="pb-5 text-base leading-relaxed text-muted">{item.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        {/* ---------- Closing call to action, guarantee right under ---------- */}
        <section ref={closingRef} className="px-6 py-20 md:px-10 md:py-28">
          <div className="mx-auto flex max-w-[900px] flex-col items-stretch gap-8 md:items-start">
            <div className="flex flex-col gap-4">
              <h2 className="text-balance font-serif text-3xl font-normal leading-tight text-navy md:text-5xl">
                {t.closingTitle}
              </h2>
              <p className="text-pretty text-lg leading-relaxed text-navy/80 md:text-xl">{t.closingLead}</p>
            </div>
            <div className="flex flex-col gap-2">
              <p className="text-balance font-serif text-2xl font-normal leading-snug text-navy md:text-3xl">
                {t.closing}
              </p>
              <p className="text-pretty text-base font-semibold text-navy md:text-lg">{t.price}</p>
            </div>
            <div className="flex flex-col gap-3">
              <ReserveButton t={t} location="closing" />
              {SEATS_PER_SESSION ? (
                <p className="flex items-center gap-1.5 text-sm text-navy/70">
                  <Users className="h-4 w-4" aria-hidden="true" />
                  {t.seats(SEATS_PER_SESSION)}
                </p>
              ) : null}
            </div>
            <div className="flex max-w-[640px] gap-4 rounded-2xl border border-line bg-paper-2 p-6">
              <ShieldCheck className="mt-1 h-6 w-6 shrink-0 text-orange" aria-hidden="true" />
              <div className="flex flex-col gap-2">
                <p className="font-serif text-xl font-normal text-navy">{t.guaranteeTitle}</p>
                <p className="text-pretty text-base leading-relaxed text-navy/80">{guaranteeText}</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />

      {/* ---------- Sticky mobile CTA once the hero is out of view ---------- */}
      <div
        aria-hidden={!showSticky}
        inert={!showSticky}
        className={`fixed inset-x-0 bottom-0 z-40 border-t border-line bg-paper/95 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur transition-transform duration-300 md:hidden ${
          showSticky ? "translate-y-0" : "translate-y-full"
        }`}
      >
        <ReserveButton t={t} location="sticky" side="top" className="py-3.5" />
      </div>
    </div>
  )
}
