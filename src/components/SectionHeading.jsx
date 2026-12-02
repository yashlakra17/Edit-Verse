export default function SectionHeading({ id, title, accent, text, center = false, as: Tag = "h2" }) {
  return (
    <div className={`section-head ${center ? "center" : ""}`}>
      <Tag id={id} className="section-title">
        {title} {accent && <span className="gradient-text">{accent}</span>}
      </Tag>
      {text && <p className="section-sub">{text}</p>}
    </div>
  );
}
