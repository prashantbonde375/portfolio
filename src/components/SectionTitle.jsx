function SectionTitle({ eyebrow, title, detail }) {
  return (
    <div className="mb-10">
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="section-title">{title}</h2>
      {detail && <p className="mt-3 max-w-2xl text-slate-400">{detail}</p>}
    </div>
  )
}

export default SectionTitle
