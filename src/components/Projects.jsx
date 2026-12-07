import { ExternalLink, Github } from 'lucide-react'
import { profile, projects } from '../data/portfolio'
import BulletList from './BulletList'
import SectionTitle from './SectionTitle'

function Projects() {
  return (
    <section id="projects" className="section-wrap scroll-mt-24">
      <SectionTitle eyebrow="04 / SELECTED WORK" title="Projects & contributions" detail="Key projects and what I contributed to each." />
      <div className="grid gap-5 md:grid-cols-2">
        {projects.map((project) => (
          <article key={project.name} className={`glass-card flex flex-col ${project.featured ? 'md:col-span-2' : ''}`}>
            <p className="text-xs font-semibold uppercase tracking-[.18em] text-cyan-300">{project.type}</p>
            <h3 className="mt-3 text-xl font-bold">{project.name}</h3>
            <div className="flex-1">
              <BulletList items={project.points} className={project.featured ? 'mt-4 grid gap-x-8 gap-y-3 md:grid-cols-2' : 'mt-4 space-y-3'} />
            </div>
            <ul aria-label="Technologies" className="mt-5 flex flex-wrap gap-2">
              {project.stack.map((item) => <li key={item} className="rounded-full bg-white/[0.06] px-3 py-1 text-xs text-slate-300">{item}</li>)}
            </ul>
            {project.link && (
              <a href={project.link} target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-cyan-300 hover:text-cyan-200">
                View source <ExternalLink size={15} aria-hidden="true" />
              </a>
            )}
          </article>
        ))}
      </div>
      <a href={profile.github} target="_blank" rel="noreferrer" className="secondary-btn mt-8">
        <Github size={16} aria-hidden="true" /> More on GitHub
      </a>
    </section>
  )
}

export default Projects
