import { useRef } from "react"
import { siteImages } from "@/data/media"
import ResponsiveImage from "@/shared/ui/ResponsiveImage"
import SectionHeading from "@/shared/ui/SectionHeading"
import { useProcessProgress } from "../hooks/useProcessProgress"

const introDescription = [
  "No tienes que recorrer este camino sin orientación, encontramos el camino correcto para avanzar con seguridad en Estados Unidos.",
  "Te acompañamos con experiencia y un equipo comprometido para ayudarte a dar el siguiente paso hacia tus objetivos en el país.",
] as const

const steps = [
  ["Cuéntanos qué necesitas.", "Te escuchamos con respeto para entender qué te preocupa y qué apoyo buscas."],
  ["Revisamos contigo las opciones disponibles.", "Te ayudamos a orientarte con información clara, sin promesas ni respuestas universales."],
  ["Organizamos y preparamos tu documentación.", "Te asistimos en el llenado administrativo de formularios y el orden de tus documentos bajo tu dirección."],
  ["Acompañamos tu siguiente paso.", "Te ayudamos a mantener claridad sobre documentos, fechas y próximos avances."],
]

export default function ProcessSteps() {
  const process = useRef<HTMLElement>(null)
  useProcessProgress(process)

  return (
    <section className="process-section" id="acompanamiento" ref={process}>
      <div className="container">
        <div className="process-intro">
          <SectionHeading eyebrow="CÓMO TE ACOMPAÑAMOS" title="Un siguiente paso, con más claridad." description={introDescription} />
          <div className="process-media" data-editorial-image>
            <ResponsiveImage image={siteImages.teamSinFronteras} pictureClassName="editorial-media" />
            <span>Un equipo real a tu lado.</span>
          </div>
        </div>
        <div className="steps-grid">
          {steps.map(([title, description], index) => (
            <article key={title} data-process-step>
              {index < steps.length - 1 && <span className="process-progress" aria-hidden="true"><span data-process-progress /></span>}
              <span className="step-number" data-step-number>
                <span className="step-number-fill" aria-hidden="true" data-step-fill />
                <span className="step-number-label">0{index + 1}</span>
              </span>
              <div className="step-copy">
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
