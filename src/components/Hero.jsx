import { useState } from 'react'
import { ArrowDown, ArrowUpRight, Download } from 'lucide-react'
import { profile } from '../data/portfolio'
import SocialLinks from './SocialLinks'

function ProfilePhoto() {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return (
      <div className="flex aspect-[4/5] items-center justify-center rounded-[1.5rem] bg-slate-900 text-5xl font-bold text-cyan-300">
        {profile.initials}
      </div>
    )
  }

  return (
    <img
      src={profile.photo}
      alt={`Portrait of ${profile.name}`}
      width="752"
      height="940"
      className="aspect-[4/5] h-auto w-full rounded-[1.5rem] object-cover object-top"
      onError={() => setFailed(true)}
    />
  )
}

function Hero() {
  return (
    <section id="home" className="relative mx-auto flex min-h-[720px] max-w-6xl scroll-mt-24 items-center px-5 pb-20 pt-32">
      <div aria-hidden="true" className="pointer-events-none absolute -left-48 top-28 h-96 w-96 rounded-full bg-cyan-500/10 blur-[110px]" />
      <div className="fade-up relative grid w-full items-center gap-14 md:grid-cols-[1.25fr_.75fr]">
        <div>
          {profile.availability && (
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/[0.07] px-3 py-1.5 text-xs text-emerald-300">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> {profile.availability}
            </div>
          )}
          <p className="mb-3 text-sm font-medium tracking-[.25em] text-cyan-300">HELLO, I'M</p>
          <h1 className="text-5xl font-black leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
            {profile.firstName}<br /><span className="gradient-text">{profile.lastName}.</span>
          </h1>
          <p className="mt-6 text-xl font-semibold text-slate-200 sm:text-2xl">{profile.title}</p>
          <p className="mt-2 text-sm text-cyan-200/80">{profile.focus}</p>
          <p className="mt-5 max-w-xl text-base leading-8 text-slate-400">{profile.intro}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#projects" className="primary-btn">Explore my work <ArrowUpRight size={16} aria-hidden="true" /></a>
            <a href={profile.resume} download={profile.resumeFileName} className="secondary-btn">Download resume <Download size={16} aria-hidden="true" /></a>
            <a href="#contact" className="secondary-btn">Get in touch</a>
          </div>
          <SocialLinks className="mt-10" />
        </div>
        <div className="relative mx-auto w-full max-w-sm">
          <div aria-hidden="true" className="absolute -inset-4 rotate-6 rounded-[2rem] border border-cyan-400/20" />
          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-slate-800 to-slate-950 p-3 shadow-2xl shadow-cyan-950/30">
            <ProfilePhoto />
            <div className="px-3 pb-2 pt-4">
              <p className="text-sm font-semibold">Backend Engineering</p>
              <p className="mt-1 text-xs text-slate-400">Java · Spring Boot · Microservices</p>
            </div>
          </div>
        </div>
      </div>
      <a href="#about" className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 text-slate-500 transition hover:text-cyan-300 md:block" aria-label="Scroll to about">
        <ArrowDown size={20} aria-hidden="true" />
      </a>
    </section>
  )
}

export default Hero
