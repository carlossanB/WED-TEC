import { faq } from "@/data/faq"
import Accordion from "@/shared/ui/Accordion"
import Icon from "@/shared/ui/Icon"

export default function FAQ() {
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
                Resolvemos las dudas más frecuentes sobre trámites migratorios, requisitos y cómo acompañamos tu proceso de forma segura.
              </p>
            </div>

            <div className="faq-cta-card">
              <div className="faq-cta-header">
                <span className="faq-cta-icon" aria-hidden="true">
                  <Icon name="chat" />
                </span>
                <div>
                  <span className="faq-cta-badge">ATENCIÓN INICIAL</span>
                  <strong>¿Tienes dudas sobre tu caso?</strong>
                </div>
              </div>
              <p>
                Te orientamos con honestidad y confidencialidad sobre plazos, costos y alternativas legales para ti o tu familia.
              </p>
              <a href="#contacto" className="button button-primary faq-cta-button">
                Hablemos de tus dudas <Icon name="arrow" />
              </a>
            </div>
          </aside>

          <div className="faq-content">
            <div className="faq-accordion-list">
              {faq.map(item => (
                <Accordion key={item.question} {...item} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
