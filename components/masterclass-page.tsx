"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Analytics } from "@vercel/analytics/react"
import { track } from "@vercel/analytics"
import { ArrowRight, ChevronDown, ShieldCheck, Users } from "lucide-react"
import { useLanguage } from "@/lib/language-context"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import type { Lang, SeminarTestimonial } from "@/lib/seminar-testimonials"

export type MasterclassSession = { id: string; paymentUrl: string; soldOut: boolean }

type ProgramSlot = { time: string; title: string; detail: string; benefit?: string }

export type MasterclassContent = {
  eyebrow: string
  title: string[]
  lead: string[]
  meta: string[]
  price: string
  seats: (n: number) => string
  guaranteeShort: string
  author: { name: string; credentials: string[] }
  problemTitle: string
  /** Second item is rendered in bold right after the first. */
  problemLead: [string, string]
  practiceTitle: string
  questions: { title: string; body: string }[]
  outcomes: {
    title: string
    subtitle?: string
    intro?: string
    items: (string | { label: string; body: string })[]
    closing: string
  }
  method?: {
    title: string
    lead: string[]
    pillars: { title: string; body: string }[]
    closing: string
  }
  whyNow?: { title: string; question: string; paragraphs: string[]; closing: string }
  audience: { title: string; groups: string[]; warning: string }
  blockers: { title: string; lead?: string; headers: [string, string]; rows: [string, string][] }
  program: {
    eyebrow: string
    title: string
    lead?: string
    frequency: string
    hours: string
    parts: { label: string; slots: ProgramSlot[] }[]
  }
  testimonialsTitle: string
  testimonialsShowAll: string
  testimonialsShowLess: string
  trained: (n: number) => string
  practicalTitle: string
  practicalLabels: { place: string; hours: string; lunch: string; group: string; book: string }
  practicalValues: {
    defaultPlace: string
    hours: string
    lunchIncluded: string
    lunchNotIncluded: string
    group: (n: number) => string
    book: string
  }
  practicalExtra?: { label: string; value: string }[]
  faqTitle: string
  faqQuestions: {
    book: string
    readBefore: string
    changeDate: string
    guarantee: string
    invoice: string
    notFor: string
  }
  faqBookAnswer?: string
  closingTitle: string
  closingLead: string
  closing: string
  cta: string
  chooseDate: string
  soldOut: string
  sessions: Record<string, { label: string; detail: string }>
  /** Shown in the booking popover while no session is open. */
  noSessions?: { title: string; detail: string; cta: string; href: string }
  newTab: string
  guaranteeTitle: string
  guarantee: string
}

export type MasterclassEditable = {
  /** What the participant takes home at the end of the day. */
  promise: string | null
  /** Precise refund condition. Falls back to the current guarantee text. */
  guaranteeCondition: string | null
  faq: { readBefore: string | null; changeDate: string | null; invoice: string | null }
}

/**
 * Each masterclass wears the colours of its book cover:
 * Sales Unlocked is orange with navy type, Startup Unlocked is navy with orange type.
 */
const PALETTES = {
  sales: {
    band: "bg-orange text-navy-deep",
    text: "text-navy-deep",
    strong: "text-navy-deep/85",
    muted: "text-navy-deep/80",
    soft: "text-navy-deep/70",
    faint: "text-navy-deep/40",
    highlight: "text-white",
    rule: "border-navy-deep",
    ruleSoft: "border-navy-deep/20",
    bigRule: "border-white/80",
    cta: "navy",
    notes: "dark",
  },
  startup: {
    band: "bg-navy text-white",
    text: "text-white",
    strong: "text-white/85",
    muted: "text-white/80",
    soft: "text-white/70",
    faint: "text-white/40",
    highlight: "text-orange",
    rule: "border-orange",
    ruleSoft: "border-white/20",
    bigRule: "border-orange/80",
    cta: "orange",
    notes: "light",
  },
} as const

export type MasterclassConfig = {
  /** Sent with analytics events to tell the masterclasses apart. */
  id: string
  /** Cover colours to use for the hero and programme bands. Defaults to `sales`. */
  palette?: keyof typeof PALETTES
  sessions: MasterclassSession[]
  seatsPerSession: number | null
  trainedCount: number | null
  practical: { address: string | null; lunchIncluded: boolean | null }
  editable: Record<Lang, MasterclassEditable>
  content: Record<Lang, MasterclassContent>
  featured?: SeminarTestimonial
  testimonials: SeminarTestimonial[]
  /** When set, "see all" links to this page instead of expanding the list. */
  testimonialsHref?: string
}

type CtaLocation = "hero" | "after_outcomes" | "closing" | "sticky"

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

function MasterclassTestimonials({
  items,
  language,
  showAllLabel,
  showLessLabel,
  showAllHref,
}: {
  items: SeminarTestimonial[]
  language: Lang
  showAllLabel: string
  showLessLabel: string
  showAllHref?: string
}) {
  const [expanded, setExpanded] = useState(false)
  const hiddenCount = items.length - VISIBLE_TESTIMONIALS
  const visible = expanded ? items : items.slice(0, VISIBLE_TESTIMONIALS)
  const linkClass =
    "mt-12 inline-flex items-center gap-2 border-b-2 border-orange pb-1 text-sm font-semibold uppercase tracking-[0.12em] text-navy transition-colors hover:text-orange"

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
      {showAllHref ? (
        <Link href={showAllHref} className={linkClass}>
          {showAllLabel}
          <ArrowRight aria-hidden="true" className="size-4" />
        </Link>
      ) : hiddenCount > 0 ? (
        <button
          type="button"
          onClick={() => setExpanded((value) => !value)}
          aria-expanded={expanded}
          aria-controls="seminar-testimonials-list"
          className={linkClass}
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
  config,
  location,
  tone = "navy",
  side = "bottom",
  className = "",
}: {
  t: MasterclassContent
  config: MasterclassConfig
  location: CtaLocation
  tone?: "navy" | "orange"
  side?: "top" | "bottom"
  className?: string
}) {
  const toneClass =
    tone === "orange" ? "bg-orange text-navy-deep hover:bg-white" : "bg-navy text-white hover:bg-navy-deep"
  const hasSessions = config.sessions.length > 0

  return (
    <Popover
      onOpenChange={(open) => {
        if (open) track("masterclass_cta_click", { location, masterclass: config.id })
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
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-navy/60">
            {hasSessions || !t.noSessions ? t.chooseDate : t.noSessions.title}
          </p>
          <p className="text-pretty text-sm font-semibold leading-relaxed">{t.price}</p>
          {config.seatsPerSession ? (
            <p className="flex items-center gap-1.5 text-sm text-navy/70">
              <Users className="h-3.5 w-3.5" aria-hidden="true" />
              {t.seats(config.seatsPerSession)}
            </p>
          ) : null}
        </div>
        {hasSessions ? (
          <ul className="flex flex-col border-t border-line pt-1">
            {config.sessions.map((session) => {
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
                      onClick={() =>
                        track("masterclass_date_select", { session: session.id, location, masterclass: config.id })
                      }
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
        ) : t.noSessions ? (
          <div className="flex flex-col gap-3 border-t border-line px-2 pb-1 pt-3">
            <p className="text-pretty text-sm leading-relaxed text-navy/80">{t.noSessions.detail}</p>
            <Link
              href={t.noSessions.href}
              onClick={() => track("masterclass_notify_click", { location, masterclass: config.id })}
              className="group flex items-center justify-between gap-4 rounded-xl bg-navy/5 px-3 py-3 font-semibold transition-colors hover:bg-navy/10"
            >
              {t.noSessions.cta}
              <ArrowRight
                className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        ) : null}
      </PopoverContent>
    </Popover>
  )
}

function CtaNotes({
  t,
  seats,
  tone = "dark",
}: {
  t: MasterclassContent
  seats: number | null
  tone?: "dark" | "light"
}) {
  const color = tone === "light" ? "text-white/75" : "text-navy-deep/80"
  return (
    <ul className={`flex flex-wrap items-center gap-x-4 gap-y-1 text-sm ${color}`}>
      <li className="flex items-center gap-1.5">
        <ShieldCheck className="h-4 w-4" aria-hidden="true" />
        {t.guaranteeShort}
      </li>
      {seats ? (
        <li className="flex items-center gap-1.5">
          <Users className="h-4 w-4" aria-hidden="true" />
          {t.seats(seats)}
        </li>
      ) : null}
    </ul>
  )
}

export function MasterclassPage({ config }: { config: MasterclassConfig }) {
  const { language } = useLanguage()
  const t = config.content[language]
  const editable = config.editable[language]
  const guaranteeText = editable.guaranteeCondition ?? t.guarantee
  const { featured, seatsPerSession, trainedCount, practical } = config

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
    { label: t.practicalLabels.place, value: practical.address ?? t.practicalValues.defaultPlace },
    { label: t.practicalLabels.hours, value: t.practicalValues.hours },
    practical.lunchIncluded === null
      ? null
      : {
          label: t.practicalLabels.lunch,
          value: practical.lunchIncluded ? t.practicalValues.lunchIncluded : t.practicalValues.lunchNotIncluded,
        },
    seatsPerSession ? { label: t.practicalLabels.group, value: t.practicalValues.group(seatsPerSession) } : null,
    { label: t.practicalLabels.book, value: t.practicalValues.book },
    ...(t.practicalExtra ?? []),
  ].filter((item): item is { label: string; value: string } => item !== null)

  const faqItems = [
    { id: "book", q: t.faqQuestions.book, a: t.faqBookAnswer },
    { id: "read-before", q: t.faqQuestions.readBefore, a: editable.faq.readBefore },
    { id: "change-date", q: t.faqQuestions.changeDate, a: editable.faq.changeDate },
    { id: "guarantee", q: t.faqQuestions.guarantee, a: guaranteeText },
    { id: "invoice", q: t.faqQuestions.invoice, a: editable.faq.invoice },
    { id: "not-for", q: t.faqQuestions.notFor, a: t.audience.warning },
  ].filter((item): item is { id: string; q: string; a: string } => Boolean(item.a))

  const p = PALETTES[config.palette ?? "sales"]

  return (
    <div className="min-h-screen bg-paper">
      <Analytics />
      <SiteHeader variant="minimal" />

      <main>
        {/* ---------- Hero: promise, author, single action ---------- */}
        <section ref={heroRef} className={`border-b border-line px-6 py-16 md:px-10 md:py-24 ${p.band}`}>
          <div className="mx-auto grid max-w-[1100px] gap-12 md:grid-cols-[minmax(0,1fr)_260px] md:items-start lg:gap-16">
            <div>
              <p className={`text-xs font-semibold uppercase tracking-[0.2em] ${p.soft}`}>{t.eyebrow}</p>
              <h1 className="mt-6 font-serif text-4xl font-normal leading-[1.05] md:text-5xl lg:text-6xl">
                {t.title.map((line, i) => (
                  <span key={line} className={`block text-balance ${i === t.title.length - 1 ? p.highlight : ""}`}>
                    {line}
                  </span>
                ))}
              </h1>
              <div className={`mt-8 flex max-w-[640px] flex-col gap-4 text-lg leading-relaxed md:text-xl ${p.text}`}>
                {t.lead.map((para) => (
                  <p key={para} className="text-pretty">
                    {para}
                  </p>
                ))}
                {editable.promise ? (
                  <p className={`text-pretty border-l-4 pl-4 font-semibold ${p.rule}`}>{editable.promise}</p>
                ) : null}
              </div>
              <ul className={`mt-10 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-medium uppercase tracking-[0.12em] ${p.muted}`}>
                {t.meta.map((item, i) => (
                  <li key={item} className="flex items-center gap-4">
                    {i > 0 && (
                      <span aria-hidden="true" className={p.faint}>
                        ·
                      </span>
                    )}
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-col gap-4">
                <p className={`text-pretty text-base font-semibold md:text-lg ${p.text}`}>{t.price}</p>
                <ReserveButton t={t} config={config} location="hero" tone={p.cta} />
                <CtaNotes t={t} seats={seatsPerSession} tone={p.notes} />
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
                <span className={`font-serif text-xl ${p.text}`}>{t.author.name}</span>
                <ul className={`flex flex-col gap-1.5 text-sm leading-relaxed ${p.strong}`}>
                  {t.author.credentials.map((line) => (
                    <li key={line} className={`border-t pt-1.5 ${p.ruleSoft}`}>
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
            {t.outcomes.subtitle ? (
              <p className="mt-10 text-balance font-serif text-xl font-normal leading-snug text-orange md:text-2xl">
                {t.outcomes.subtitle}
              </p>
            ) : null}
            {t.outcomes.intro ? (
              <p
                className={`${t.outcomes.subtitle ? "mt-6" : "mt-10"} text-lg leading-relaxed text-white/70 md:text-xl`}
              >
                {t.outcomes.intro}
              </p>
            ) : null}
            <ul className={`${t.outcomes.intro ? "mt-6" : "mt-10"} flex flex-col`}>
              {t.outcomes.items.map((item) => (
                <li
                  key={typeof item === "string" ? item : item.label}
                  className="flex items-baseline gap-4 border-t border-white/15 py-4 text-lg leading-relaxed text-white last:border-b md:text-xl"
                >
                  <span className="text-orange" aria-hidden="true">
                    {"→"}
                  </span>
                  {typeof item === "string" ? (
                    <span className="text-pretty">{item}</span>
                  ) : (
                    <span className="text-pretty">
                      <strong className="font-semibold">{item.label}</strong>{" "}
                      <span className="text-white/75">{item.body}</span>
                    </span>
                  )}
                </li>
              ))}
            </ul>
            <p className="mt-10 text-balance font-serif text-xl font-normal leading-snug text-orange md:text-2xl">
              {t.outcomes.closing}
            </p>
            <div className="mt-10 flex flex-col gap-4">
              <p className="text-pretty text-base font-semibold text-white">{t.price}</p>
              <ReserveButton t={t} config={config} location="after_outcomes" tone="orange" />
              <CtaNotes t={t} seats={seatsPerSession} tone="light" />
            </div>
          </div>
        </section>

        {t.method ? (
          <section aria-labelledby="seminar-method" className="border-b border-line px-6 py-20 md:px-10 md:py-24">
            <div className="mx-auto max-w-[900px]">
              <h2
                id="seminar-method"
                className="text-balance font-serif text-3xl font-normal leading-tight text-navy md:text-4xl"
              >
                {t.method.title}
              </h2>
              <div className="mt-8 flex max-w-2xl flex-col gap-4">
                {t.method.lead.map((paragraph) => (
                  <p key={paragraph} className="text-pretty text-lg leading-relaxed text-muted">
                    {paragraph}
                  </p>
                ))}
              </div>
              <ul className="mt-12 grid gap-8 md:grid-cols-3">
                {t.method.pillars.map((pillar) => (
                  <li key={pillar.title} className="flex flex-col gap-3 border-t-2 border-navy pt-6">
                    <h3 className="text-balance font-serif text-xl leading-snug text-navy md:text-2xl">
                      {pillar.title}
                    </h3>
                    <p className="text-pretty text-base leading-relaxed text-muted">{pillar.body}</p>
                  </li>
                ))}
              </ul>
              <p className="mt-12 text-pretty border-l-2 border-orange pl-4 text-lg font-semibold leading-relaxed text-navy md:text-xl">
                {t.method.closing}
              </p>
            </div>
          </section>
        ) : null}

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

        {/* ---------- What you learn / what it solves ---------- */}
        <section aria-labelledby="seminar-blockers" className="border-b border-line px-6 py-20 md:px-10 md:py-24">
          <div className="mx-auto max-w-[900px]">
            <h2
              id="seminar-blockers"
              className="text-balance font-serif text-3xl font-normal leading-tight text-navy md:text-4xl"
            >
              {t.blockers.title}
            </h2>
            {t.blockers.lead ? (
              <p className="mt-5 max-w-[720px] text-pretty text-lg leading-relaxed text-muted md:text-xl">
                {t.blockers.lead}
              </p>
            ) : null}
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
              {trainedCount ? (
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-orange">
                  {t.trained(trainedCount)}
                </p>
              ) : null}
            </div>
            <MasterclassTestimonials
              items={config.testimonials}
              language={language}
              showAllLabel={t.testimonialsShowAll}
              showLessLabel={t.testimonialsShowLess}
              showAllHref={config.testimonialsHref}
            />
          </div>
        </section>

        {/* ---------- Programme of the day ---------- */}
        <section
          aria-labelledby="seminar-program"
          className={`border-b border-line px-6 py-20 md:px-10 md:py-28 ${p.band}`}
        >
          <div className="mx-auto max-w-[900px]">
            <div className={`flex flex-wrap items-end justify-between gap-x-8 gap-y-3 border-b-2 pb-6 ${p.bigRule}`}>
              <p className={`font-serif text-6xl font-semibold uppercase leading-none tracking-tight md:text-8xl ${p.highlight}`}>
                {t.program.eyebrow}
              </p>
              <p className={`text-sm font-semibold uppercase tracking-[0.2em] md:text-base ${p.text}`}>
                {t.program.hours}
              </p>
            </div>
            <h2
              id="seminar-program"
              className={`mt-10 text-balance font-serif text-4xl font-normal leading-tight md:text-5xl ${p.text}`}
            >
              {t.program.title}
            </h2>
            {t.program.lead ? (
              <p className={`mt-5 max-w-[720px] text-pretty text-lg leading-relaxed md:text-xl ${p.strong}`}>
                {t.program.lead}
              </p>
            ) : null}
            <div className="mt-12 grid gap-12 md:grid-cols-2 md:gap-10">
              {t.program.parts.map((part) => (
                <div key={part.label}>
                  <h3 className={`border-b-2 pb-3 text-xs font-semibold uppercase tracking-[0.16em] md:text-sm ${p.rule} ${p.text}`}>
                    {part.label}
                  </h3>
                  <ol className="flex flex-col">
                    {part.slots.map((slot) => (
                      <li key={slot.time} className={`flex items-baseline gap-5 border-b py-4 ${p.ruleSoft}`}>
                        <time className={`w-12 shrink-0 font-mono text-sm font-bold ${p.text}`}>{slot.time}</time>
                        <div className="flex flex-col gap-1">
                          <span className={`text-pretty font-serif text-lg leading-snug md:text-xl ${p.text}`}>
                            {slot.title}
                          </span>
                          <span className={`text-pretty text-base leading-relaxed ${p.muted}`}>
                            {slot.detail}
                          </span>
                          {slot.benefit ? (
                            <span className={`text-pretty text-sm font-semibold leading-relaxed ${p.highlight}`}>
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
            <p className={`mt-12 text-pretty border-l-4 pl-4 text-lg font-semibold leading-relaxed md:text-xl ${p.rule} ${p.text}`}>
              {t.program.frequency}
            </p>
          </div>
        </section>

        {t.whyNow ? (
          <section aria-labelledby="seminar-why-now" className="border-b border-line px-6 py-20 md:px-10 md:py-24">
            <div className="mx-auto max-w-[900px]">
              <h2
                id="seminar-why-now"
                className="text-balance font-serif text-3xl font-normal leading-tight text-navy md:text-4xl"
              >
                {t.whyNow.title}
              </h2>
              <p className="mt-8 max-w-2xl text-balance font-serif text-xl leading-snug text-navy md:text-2xl">
                {t.whyNow.question}
              </p>
              <div className="mt-6 flex max-w-2xl flex-col gap-4">
                {t.whyNow.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="text-pretty text-lg leading-relaxed text-muted">
                    {paragraph}
                  </p>
                ))}
              </div>
              <p className="mt-10 max-w-2xl text-pretty border-l-2 border-orange pl-4 text-lg font-semibold leading-relaxed text-navy md:text-xl">
                {t.whyNow.closing}
              </p>
            </div>
          </section>
        ) : null}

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
              <ReserveButton t={t} config={config} location="closing" />
              {seatsPerSession ? (
                <p className="flex items-center gap-1.5 text-sm text-navy/70">
                  <Users className="h-4 w-4" aria-hidden="true" />
                  {t.seats(seatsPerSession)}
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
        <ReserveButton t={t} config={config} location="sticky" side="top" className="py-3.5" />
      </div>
    </div>
  )
}
