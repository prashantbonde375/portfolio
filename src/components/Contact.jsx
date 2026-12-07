import { Github, Linkedin, Mail, MapPin, Phone } from 'lucide-react'
import { profile } from '../data/portfolio'
import SectionTitle from './SectionTitle'

const items = [
  { label: 'Email', value: profile.email, href: `mailto:${profile.email}`, icon: Mail },
  { label: 'Phone', value: profile.phone, href: profile.phoneHref, icon: Phone },
  { label: 'LinkedIn', value: profile.linkedinHandle, href: profile.linkedin, icon: Linkedin, external: true },
  { label: 'GitHub', value: profile.githubHandle, href: profile.github, icon: Github, external: true }
]

function Contact() {
  return (
    <section id="contact" className="section-wrap scroll-mt-24 pb-28">
      <SectionTitle eyebrow="06 / CONTACT" title="Let's build something great" detail="Have an opportunity or a project in mind? Reach out using the details below." />
      <div className="glass-card">
        <div className="grid gap-6 sm:grid-cols-2">
          {items.map(({ label, value, href, icon: Icon, external }) => (
            <a key={label} href={href} className="contact-item" {...(external && { target: '_blank', rel: 'noreferrer' })}>
              <Icon className="shrink-0 text-cyan-300" aria-hidden="true" />
              <span><small>{label}</small><strong>{value}</strong></span>
            </a>
          ))}
        </div>
        <p className="mt-8 flex items-center gap-2 border-t border-white/10 pt-6 text-sm text-slate-400">
          <MapPin size={16} className="text-cyan-300" aria-hidden="true" /> {profile.location}
        </p>
      </div>
    </section>
  )
}

export default Contact
