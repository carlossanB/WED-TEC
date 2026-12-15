import { contact } from "@/data/navigation"
import Button from "@/shared/ui/Button"
import Icon from "@/shared/ui/Icon"

interface FinalCTAProps {
  onOpenConsultation?: () => void
}

export default function FinalCTA({ onOpenConsultation }: FinalCTAProps) {
  return (
    <section className="final-section" id="contacto" data-reveal>
      <div className="container final-inner">
        <div className="final-copy">
          <span className="eyebrow">ESTAMOS PARA ESCUCHARTE</span>
          <h2>Tu próximo paso<br />puede empezar hoy.</h2>
          <p>Conversemos con claridad sobre lo que necesitas y cómo puedes avanzar.</p>

          <div className="final-contact-details">
            <div className="final-contact-item">
              <Icon name="mapPin" />
              <span>{contact.address}</span>
            </div>
            <div className="final-contact-item">
              <Icon name="clock" />
              <span>{contact.hours}</span>
            </div>
            <div className="final-contact-item">
              <Icon name="phone" />
              <a href={contact.tel}>{contact.phoneNote}</a>
            </div>
            <div className="final-contact-item">
              <Icon name="mail" />
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
            </div>
          </div>
        </div>
        <div className="final-actions">
          <Button onClick={onOpenConsultation}>Solicita una evaluación inicial</Button>
          <a
            href={contact.mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="button final-maps-btn"
          >
            <Icon name="mapPin" />
            <span>Ver en Google Maps ↗</span>
          </a>
          <a href={contact.whatsapp} target="_blank" rel="noreferrer">
            <Icon name="whatsapp" style={{ color: "#25D366" }} />
            Escríbenos por WhatsApp <span aria-hidden="true">↗</span>
          </a>
          <small>Información general. Cada situación requiere una revisión individual.</small>
        </div>
      </div>
    </section>
  )
}
