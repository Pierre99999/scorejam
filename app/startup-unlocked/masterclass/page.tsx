import type { Metadata } from "next"
import { StartupMasterclassPage } from "@/components/startup-masterclass-page"

export const metadata: Metadata = {
  title: "Diagnostic, une journée de travail avec Pierre · Trouvez le maillon cassé de votre entreprise | 34 Elements",
  description:
    "Une journée à Paris pour diagnostiquer votre entreprise : quatre maillons, dix questions, et le premier chantier à ouvrir. Par Pierre Gaubil, auteur de Startup Unlocked.",
  alternates: { canonical: "/startup-unlocked/masterclass" },
  openGraph: {
    title: "Diagnostic, une journée de travail avec Pierre · Trouvez le maillon cassé de votre entreprise",
    description:
      "Une journée à Paris pour diagnostiquer votre entreprise : quatre maillons, dix questions, et le premier chantier à ouvrir.",
    url: "/startup-unlocked/masterclass",
    type: "website",
  },
}

export default function Page() {
  return <StartupMasterclassPage />
}
