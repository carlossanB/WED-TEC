import FAQ from "./components/FAQ"
import FinalCTA from "./components/FinalCTA"
import Hero from "./components/Hero"
import NeedShortcuts from "./components/NeedShortcuts"
import ProcessSteps from "./components/ProcessSteps"
import TrustSection from "./components/TrustSection"

interface HomePageProps {
  onOpenConsultation: (serviceTitle: string) => void
}

export default function HomePage({ onOpenConsultation }: HomePageProps) {
  return (
    <>
      <Hero onOpenConsultation={() => onOpenConsultation("")} />
      <NeedShortcuts />
      <ProcessSteps />
      <TrustSection onOpenConsultation={() => onOpenConsultation("")} />
      <FAQ onOpenConsultation={() => onOpenConsultation("")} />
      <FinalCTA onOpenConsultation={() => onOpenConsultation("")} />
    </>
  )
}
