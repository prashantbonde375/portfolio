import { useEffect, useState } from 'react'
import { Download, Menu, X } from 'lucide-react'
import { navLinks, profile } from '../data/portfolio'

function Header() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return undefined
    const closeOnEscape = (event) => event.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [open])

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.07] bg-[#080d18]/90 backdrop-blur-xl">
      <nav aria-label="Main" className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <a href="#home" aria-label={`${profile.name}, back to top`} className="text-lg font-black tracking-tight" onClick={() => setOpen(false)}>
          {profile.initials}<span className="text-cyan-400">.</span>
        </a>
        <div className="hidden items-center gap-7 text-sm text-slate-300 md:flex">
          {navLinks.map((link) => <a key={link.id} className="nav-link" href={`#${link.id}`}>{link.label}</a>)}
        </div>
        <div className="flex items-center gap-3">
          <a href={profile.resume} download={profile.resumeFileName} className="inline-flex items-center gap-2 rounded-full border border-cyan-400/40 px-4 py-2 text-xs font-semibold text-cyan-300 transition hover:bg-cyan-400 hover:text-slate-950">
            <Download size={14} aria-hidden="true" /> Resume
          </a>
          <button
            type="button"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-slate-300 md:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>
      </nav>
      <div id="mobile-menu" hidden={!open} className="border-t border-white/[0.07] px-5 py-3 md:hidden">
        {navLinks.map((link) => (
          <a key={link.id} className="nav-link block py-3 text-sm text-slate-300" href={`#${link.id}`} onClick={() => setOpen(false)}>
            {link.label}
          </a>
        ))}
      </div>
    </header>
  )
}

export default Header
