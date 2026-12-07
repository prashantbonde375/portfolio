import { Github, Linkedin, Mail } from 'lucide-react'
import { profile } from '../data/portfolio'

const links = [
  { label: 'GitHub', href: profile.github, icon: Github, external: true },
  { label: 'LinkedIn', href: profile.linkedin, icon: Linkedin, external: true },
  { label: 'Email', href: `mailto:${profile.email}`, icon: Mail }
]

function SocialLinks({ className = '' }) {
  return (
    <div className={`flex items-center gap-4 text-slate-400 ${className}`}>
      {links.map(({ label, href, icon: Icon, external }) => (
        <a key={label} aria-label={label} href={href} className="social-link" {...(external && { target: '_blank', rel: 'noreferrer' })}>
          <Icon size={19} aria-hidden="true" />
        </a>
      ))}
    </div>
  )
}

export default SocialLinks
