import Link from "@/app/navigation/Link"
import { faq } from "@/data/faq"
import Accordion from "@/shared/ui/Accordion"
import Icon from "@/shared/ui/Icon"

interface FAQProps {
  onOpenConsultation?: () => void
}

const featuredFaqs = faq.filter(item => item.featuredOnHome).slice(0, 2)

export default function FAQ({ onOpenConsultation }: FAQProps) {
  return (
    <section className="faq-section" id="preguntas-frecuentes" data-reveal>
      {/* Anclas de compatibilidad para #faq y #recursos */}
      <span id="faq" className="faq-anchor-offset" aria-hidden="true" />
      <span id="recursos" className="faq-anchor-offset" aria-hidden="true" />

      <div className="container faq-container">
        <div className="faq-layout">
          <aside className="faq-sidebar">
            <div className="faq-sidebar-header">
              <span className="eyebrow"><span className="small-line" /> INFORMACIÓN QUE ORIENTA</span>
              <h2 className="faq-title">Tus preguntas son un buen comienzo.</h2>
              <p className="faq-subtitle">
                Respondemos lo esencial sobre cómo trabajamos, el alcance de nuestro apoyo
                administrativo y qué esperar al iniciar.
              </p>
            </div>

            <div className="faq-cta-card">
              <div className="faq-cta-header">
                <span className="faq-cta-icon" aria-hidden="true">
                  <Icon name="chat" />
                </span>
                <div>
                  <span className="faq-cta-badge">ATENCIÓN INICIAL</span>
                  <strong>¿Tienes dudas sobre tu trámite?</strong>
                </div>
              </div>
              <p>
                Te orientamos con honestidad y confidencialidad sobre requisitos informativos,
                organización documental y el alcance de nuestro apoyo administrativo.
              </p>
              {onOpenConsultation ? (
                <button
                  type="button"
                  onClick={onOpenConsultation}
                  className="button button-primary faq-cta-button"
                >
                  Hablemos de tus dudas <Icon name="arrow" />
                </button>
              ) : (
                <a href="#contacto" className="button button-primary faq-cta-button">
                  Hablemos de tus dudas <Icon name="arrow" />
                </a>
              )}
            </div>
          </aside>

          <div className="faq-content">
            <div className="faq-accordion-list">
              {featuredFaqs.map(item => (
                <Accordion key={item.id} question={item.question} answer={item.answer} />
              ))}
            </div>

            <div className="faq-more-bar">
              <div>
                <strong>¿Buscas más respuestas?</strong>
                <p>
                  Consulta las {faq.length} preguntas frecuentes sobre alcance del servicio,
                  opciones de pago, documentos, plazos y privacidad.
                </p>
              </div>
              <Link href="/preguntas-frecuentes" className="button button-primary faq-more-link">
                <span>Ver todas las preguntas frecuentes</span>
                <Icon name="arrow" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
