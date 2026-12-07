import { profile } from '../data/portfolio'
import SocialLinks from './SocialLinks'

function Footer() {
  return (
    <footer className="border-t border-white/[0.07] px-5 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 sm:flex-row">
        <p className="text-center text-xs text-slate-400">© {new Date().getFullYear()} {profile.name}. Built with React & Tailwind CSS.</p>
        <SocialLinks />
      </div>
    </footer>
  )
}

export default Footer
