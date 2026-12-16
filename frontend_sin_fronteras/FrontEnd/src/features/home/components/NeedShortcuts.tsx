import Link from "@/app/navigation/Link"
import { needs } from "@/data/services"
import Icon from "@/shared/ui/Icon"

export default function NeedShortcuts() {
  return (
    <section className="needs-section" data-reveal aria-labelledby="needs-heading-title">
      <div className="container">
        <div className="needs-heading">
          <span className="eyebrow">
            <span className="small-line" /> EMPECEMOS POR TI · PUNTO DE PARTIDA
          </span>
          <div className="needs-heading-main">
            <h2 id="needs-heading-title">¿Qué necesitas hoy?</h2>
            <p>
              No tienes que conocer el nombre técnico del formulario. Explora la opción que mejor
              describe el trámite sobre el que buscas información.
            </p>
          </div>
        </div>

        <div className="needs-grid">
          {needs.map(need => (
            <Link href={`/servicios/${need.slug}`} key={need.slug} className="need-card">
              <div className="need-card-icon">
                <Icon name={need.icon} />
              </div>
              <div className="need-card-body">
                <strong>{need.title}</strong>
                <small>{need.subtitle}</small>
              </div>
              <span className="need-card-arrow" aria-hidden="true">
                <Icon name="arrow" />
              </span>
            </Link>
          ))}
        </div>

        <div className="needs-gateway-bar">
          <Link href="/servicios" className="button button-primary needs-gateway-cta">
            <span>Explorar los 12 servicios</span>
            <Icon name="arrow" />
          </Link>
          <div className="needs-gateway-links">
            <Link href="/consulta-caso" className="text-link">
              <span>Consultar recibo USCIS</span>
              <Icon name="arrow" />
            </Link>
            <Link href="/noticias" className="text-link">
              <span>Ver noticias migratorias</span>
              <Icon name="arrow" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
