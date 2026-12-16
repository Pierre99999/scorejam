import type { Metadata } from "next"
import { SeminarPage } from "@/components/seminar-page"

export const metadata: Metadata = {
  title: "Décision, une journée de travail avec Pierre — Transformer les conversations commerciales en décisions d'achat | 34 Elements",
  description:
    "Une journée avec Pierre Gaubil pour transformer les conversations commerciales en décisions d'achat. Le 18 janvier ou le 23 février 2027, à Paris, 8 heures. 299 €, livre Sales Unlocked inclus.",
  alternates: { canonical: "/sales-unlocked/masterclass" },
  openGraph: {
    title: "Décision, une journée de travail avec Pierre — Transformer les conversations commerciales en décisions d'achat",
    description:
      "Vous allez voir la vente autrement. Et vendre autrement. Le 18 janvier ou le 23 février 2027, à Paris. 299 €, livre inclus.",
    url: "/sales-unlocked/masterclass",
    type: "website",
  },
}

export default function Page() {
  return <SeminarPage />
}
