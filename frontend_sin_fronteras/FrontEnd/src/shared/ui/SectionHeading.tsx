export default function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string
  title: string
  description?: string | readonly string[]
}) {
  const paragraphs = Array.isArray(description)
    ? description
    : description
      ? [description]
      : []

  return (
    <div className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title.replace(/\\n/g, "\n")}</h2>
      {paragraphs.map(text => (
        <p key={text}>{text}</p>
      ))}
    </div>
  )
}
