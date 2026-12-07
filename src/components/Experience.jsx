import { BriefcaseBusiness } from 'lucide-react'
import { experience } from '../data/portfolio'
import BulletList from './BulletList'
import SectionTitle from './SectionTitle'

function Experience() {
  return (
    <section id="experience" className="section-wrap scroll-mt-24">
      <SectionTitle eyebrow="02 / EXPERIENCE" title="Where I've worked" detail="Building backend services and microservices since September 2022." />
      <ol className="space-y-6 md:border-l md:border-white/10 md:pl-8">
        {experience.map((job) => (
          <li key={`${job.company}-${job.period}`} className="relative">
            <span aria-hidden="true" className="absolute -left-[2.4rem] top-9 hidden h-3.5 w-3.5 rounded-full border-2 border-cyan-400 bg-[#080d18] md:block" />
            <article className="glass-card">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2 text-cyan-300">
                    <BriefcaseBusiness size={17} aria-hidden="true" />
                    <span className="text-sm font-semibold">{job.company}</span>
                  </div>
                  <h3 className="mt-3 text-xl font-bold">{job.role}</h3>
                </div>
                <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-slate-300">{job.period}</span>
              </div>
              <BulletList items={job.points} className="mt-6 space-y-3" />
            </article>
          </li>
        ))}
      </ol>
    </section>
  )
}

export default Experience
