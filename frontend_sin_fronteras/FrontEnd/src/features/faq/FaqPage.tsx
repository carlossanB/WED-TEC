import { useMemo, useState } from "react"
import Link from "@/app/navigation/Link"
import { FAQ_CATEGORIES, faq, type FaqCategory } from "@/data/faq"
import { contact } from "@/data/navigation"
import Accordion from "@/shared/ui/Accordion"
import Button from "@/shared/ui/Button"
import Icon from "@/shared/ui/Icon"

interface FaqPageProps {
  onOpenConsultation: (serviceTitle: string) => void
}

const ALL_CATEGORIES: Array<"Todas" | FaqCategory> = ["Todas", ...FAQ_CATEGORIES]

export default function FaqPage({ onOpenConsultation }: FaqPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<"Todas" | FaqCategory>("Todas")
  const [searchQuery, setSearchQuery] = useState("")

  const filteredFaqs = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()
    return faq.filter(item => {
      const matchesCategory = selectedCategory === "Todas" || item.category === selectedCategory
      const matchesSearch =
        !query ||
        item.question.toLowerCase().includes(query) ||
        item.answer.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query)
      return matchesCategory && matchesSearch
    })
  }, [selectedCategory, searchQuery])

  return (
    <div className="faq-page">
      <section className="faq-page-hero">
        <div className="container">
          <nav className="faq-page-breadcrumb" aria-label="Ruta de navegación">
            <Link href="/">
              <Icon name="back" /> Volver al inicio
            </Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Preguntas Frecuentes</span>
          </nav>

          <div className="faq-page-hero-grid">
            <div>
              <span className="eyebrow">CENTRO DE ORIENTACIÓN E INFORMACIÓN</span>
              <h1>Preguntas frecuentes sobre nuestro apoyo administrativo y documental.</h1>
              <p>
                Encuentra respuestas claras sobre el alcance de nuestros servicios, cómo preparamos y
                organizamos documentación bajo tu dirección, tiempos estimados y el manejo de tu
                privacidad.
              </p>
            </div>

            <aside className="faq-scope-card" aria-label="Aviso de transparencia">
              <div className="faq-scope-card-top">
                <span className="faq-scope-icon" aria-hidden="true">
                  <Icon name="shield" />
                </span>
                <strong>Claridad y transparencia</strong>
              </div>
              <p>
                <strong>SERVICIOS SIN FRONTERAS LLC</strong> no es una firma de abogados ni brinda
                asesoría o representación legal. Nuestro trabajo se enfoca en asistencia
                administrativa, preparación documental e información general.
              </p>
              <div className="faq-scope-links">
                <Link href="/terminos-y-condiciones">Términos y Condiciones →</Link>
                <Link href="/politica-de-privacidad">Política de Privacidad →</Link>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="faq-page-controls">
        <div className="container">
          <div className="faq-page-toolbar">
            <div className="faq-search-box">
              <Icon name="search" className="faq-search-icon" />
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Buscar una duda (ej. abogado, corte, USCIS, documentos, privacidad)…"
                aria-label="Buscar en preguntas frecuentes"
              />
              {searchQuery && (
                <button
                  type="button"
                  className="faq-search-clear"
                  onClick={() => setSearchQuery("")}
                  aria-label="Limpiar búsqueda"
                >
                  <Icon name="close" />
                </button>
              )}
            </div>

            <div className="faq-category-pills" role="group" aria-label="Filtrar preguntas por categoría">
              {ALL_CATEGORIES.map(category => {
                const count =
                  category === "Todas"
                    ? faq.length
                    : faq.filter(item => item.category === category).length

                return (
                  <button
                    key={category}
                    type="button"
                    className={`faq-category-pill ${selectedCategory === category ? "is-active" : ""}`}
                    onClick={() => setSelectedCategory(category)}
                  >
                    {category} ({count})
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="faq-page-list-section">
        <div className="container">
          {filteredFaqs.length === 0 ? (
            <div className="faq-empty-state">
              <Icon name="search" />
              <h2>No encontramos preguntas con ese criterio</h2>
              <p>
                Intenta con otra palabra clave o restablece las categorías para consultar el listado
                completo.
              </p>
              <Button
                onClick={() => {
                  setSelectedCategory("Todas")
                  setSearchQuery("")
                }}
              >
                Ver todas las preguntas
              </Button>
            </div>
          ) : (
            <div className="faq-page-accordion-wrap">
              <p className="faq-results-count">
                Mostrando <strong>{filteredFaqs.length}</strong> de {faq.length} preguntas frecuentes
              </p>
              <div className="faq-accordion-list">
                {filteredFaqs.map(item => (
                  <div key={item.id} className="faq-page-item">
                    <span className="faq-item-category">{item.category}</span>
                    <Accordion question={item.question} answer={item.answer} />
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="faq-page-cta-banner">
            <div>
              <span className="eyebrow">ORIENTACIÓN PERSONALIZADA</span>
              <h2>¿Aún tienes preguntas sobre tu trámite o documentación?</h2>
              <p>
                Conversemos de forma clara y confidencial. Te explicamos qué documentos conviene
                organizar y cómo podemos apoyarte administrativamente.
              </p>
            </div>
            <div className="faq-page-cta-actions">
              <Button onClick={() => onOpenConsultation("Orientación desde Preguntas Frecuentes")}>
                Solicitar orientación inicial
              </Button>
              <Link href="/servicios" className="button button-secondary faq-banner-secondary">
                Explorar los 12 servicios
              </Link>
              <a
                href={contact.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="button button-whatsapp"
              >
                <Icon name="whatsapp" />
                <span>WhatsApp ↗</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
