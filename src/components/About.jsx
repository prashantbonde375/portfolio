import { Code2, MapPin, Network } from 'lucide-react'
import { about, stats } from '../data/portfolio'
import SectionTitle from './SectionTitle'

const statIcons = [Code2, Network, MapPin]

function About() {
  return (
    <section id="about" className="section-wrap scroll-mt-24">
      <SectionTitle eyebrow="01 / ABOUT" title="A little about me" detail="Backend-focused Java developer with healthcare domain experience." />
      <div className="grid gap-8 md:grid-cols-[1.3fr_.7fr]">
        <div className="glass-card flex flex-col justify-center gap-5">
          {about.map((paragraph) => <p key={paragraph} className="leading-8 text-slate-300">{paragraph}</p>)}
        </div>
        <div className="grid gap-4 sm:grid-cols-3 md:grid-cols-1">
          {stats.map((stat, index) => {
            const Icon = statIcons[index % statIcons.length]
            return (
              <div key={stat.label} className="stat-card">
                <Icon className="text-cyan-300" aria-hidden="true" />
                <p className="mt-3 text-2xl font-bold">{stat.value}</p>
                <p className="mt-1 text-sm text-slate-400">{stat.label}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default About
