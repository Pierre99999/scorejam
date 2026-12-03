import type { Metadata } from "next"
import { SeminarPage } from "@/components/seminar-page"

export const metadata: Metadata = {
  title: "Masterclass Sales Unlocked — Transformer les conversations commerciales en décisions d'achat | 34 Elements",
  description:
    "Une journée avec Pierre Gaubil pour transformer les conversations commerciales en décisions d'achat. Le 18 janvier, à Paris, 8 heures, 299 €.",
  alternates: { canonical: "/sales-unlocked/masterclass" },
  openGraph: {
    title: "Masterclass Sales Unlocked — Transformer les conversations commerciales en décisions d'achat",
    description: "Vous allez voir la vente autrement. Et vendre autrement. Le 18 janvier, à Paris.",
    url: "/sales-unlocked/masterclass",
    type: "website",
  },
}

export default function Page() {
  return <SeminarPage />
}
