export default function SectionHeading({ eyebrow, title, accent, description, light = false }) {
  return <div className={`section-heading ${light ? 'heading-light' : ''}`}>
    <div className="eyebrow"><span className="eyebrow-line"/>{eyebrow}</div>
    <h2>{title} {accent && <em>{accent}</em>}</h2>
    {description && <p>{description}</p>}
  </div>;
}
