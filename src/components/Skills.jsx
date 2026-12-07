import { skillGroups } from '../data/portfolio'
import SectionTitle from './SectionTitle'

function Skills() {
  return (
    <section id="skills" className="section-wrap scroll-mt-24">
      <SectionTitle eyebrow="03 / TOOLKIT" title="Technologies I work with" detail="Tools and technologies from my backend development stack." />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map(({ title, icon: Icon, items }) => (
          <article key={title} className="glass-card">
            <h3 className="flex items-center gap-2 font-bold">
              <Icon size={18} className="text-cyan-300" aria-hidden="true" /> {title}
            </h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {items.map((item) => <li key={item} className="skill-chip">{item}</li>)}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Skills
