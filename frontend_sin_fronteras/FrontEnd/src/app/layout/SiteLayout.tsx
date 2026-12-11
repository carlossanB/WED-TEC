import type { ReactNode } from "react"
import { contact } from "@/data/navigation"
import Icon from "@/shared/ui/Icon"
import FloatingWhatsApp from "./FloatingWhatsApp"
import Footer from "./Footer"
import Header from "./Header"
import InitialLoader from "./InitialLoader"

interface SiteLayoutProps {
  children: ReactNode
  onOpenConsultation: (serviceTitle: string) => void
}

const MOBILE_WHATSAPP_URL = `${contact.whatsapp}?text=${encodeURIComponent(
  "Hola Servicios Sin Fronteras, me gustaría recibir orientación sobre mi consulta.",
)}`

export default function SiteLayout({ children, onOpenConsultation }: SiteLayoutProps) {
  return (
    <>
      <InitialLoader />
      <a className="skip-link" href="#contenido">Saltar al contenido</a>
      <Header onOpenConsultation={() => onOpenConsultation("")} />
      <main id="contenido">{children}</main>
      <Footer />
      <div className="mobile-contact-bar" role="region" aria-label="Acciones rápidas de contacto">
        <button
          type="button"
          className="mobile-contact-btn mobile-contact-primary"
          onClick={() => onOpenConsultation("")}
        >
          <Icon name="phone" />
          <span>Evaluación inicial</span>
        </button>
        <a
          href={MOBILE_WHATSAPP_URL}
          target="_blank"
          rel="noreferrer"
          className="mobile-contact-btn mobile-contact-whatsapp"
          aria-label="Escribir por WhatsApp"
        >
          <Icon name="whatsapp" />
          <span>WhatsApp</span>
        </a>
      </div>
      <FloatingWhatsApp />
    </>
  )
}
