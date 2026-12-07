import { Award, GraduationCap } from 'lucide-react'
import { certifications, education } from '../data/portfolio'
import SectionTitle from './SectionTitle'

function Education() {
  return (
    <section id="education" className="section-wrap scroll-mt-24">
      <SectionTitle eyebrow="05 / EDUCATION" title="Education & certifications" />
      <div className="grid gap-5 md:grid-cols-[1.3fr_.7fr]">
        <div className="glass-card">
          <h3 className="flex items-center gap-2 font-bold">
            <GraduationCap size={18} className="text-cyan-300" aria-hidden="true" /> Education
          </h3>
          <ul className="mt-2 divide-y divide-white/10">
            {education.map((item) => (
              <li key={item.degree} className="flex items-start justify-between gap-4 py-4 last:pb-0">
                <div>
                  <p className="font-semibold text-slate-200">{item.degree}</p>
                  <p className="mt-1 text-sm text-slate-400">{item.institution}</p>
                </div>
                <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-slate-300">{item.year}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="glass-card">
          <h3 className="flex items-center gap-2 font-bold">
            <Award size={18} className="text-cyan-300" aria-hidden="true" /> Certifications
          </h3>
          <ul className="mt-2 divide-y divide-white/10">
            {certifications.map((item) => (
              <li key={item.name} className="py-4 last:pb-0">
                <p className="font-semibold text-slate-200">{item.name}</p>
                {item.issuer && <p className="mt-1 text-sm text-slate-400">{item.issuer}</p>}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export default Education
