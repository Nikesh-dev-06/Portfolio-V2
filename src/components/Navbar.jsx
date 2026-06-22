import { useState, useEffect } from 'react'
import { Sun, Moon, Menu, X } from 'lucide-react'

const links = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Education', href: '#education' },
  { label: 'Certificates', href: '#certificates' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar({ dark, toggle }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 dark:bg-black/95 backdrop-blur border-b border-neutral-200 dark:border-neutral-800'
          : 'bg-transparent'
      }`}
    >
      <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <a href="#hero" className="font-mono text-sm font-medium tracking-widest uppercase accent">
          NB<span className="text-neutral-900 dark:text-white">_</span>
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-8">
          {links.map(l => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-sm text-secondary hover:text-neutral-900 dark:hover:text-white transition-colors"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Right controls */}
        <div className="flex items-center gap-3">
          <button
            onClick={toggle}
            aria-label="Toggle theme"
            className="w-9 h-9 flex items-center justify-center rounded-sm border border-neutral-200 dark:border-neutral-800 hover:border-[#DC143C] transition-colors text-secondary hover:text-[#DC143C]"
          >
            {dark ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          {/* Mobile menu */}
          <button
  onClick={() => setOpen(!open)}
  aria-label="Menu"
  className="md:hidden relative w-9 h-9 flex items-center justify-center"
>
  <span
    className={`absolute h-[2px] w-5 bg-current transition-all duration-300 ${
      open ? 'rotate-45' : '-translate-y-1.5'
    }`}
  />
  <span
    className={`absolute h-[2px] w-5 bg-current transition-all duration-300 ${
      open ? 'opacity-0' : 'opacity-100'
    }`}
  />
  <span
    className={`absolute h-[2px] w-5 bg-current transition-all duration-300 ${
      open ? '-rotate-45' : 'translate-y-1.5'
    }`}
  />
</button>
        </div>
      </nav>

      {/* Mobile dropdown */}
      {open && (
        <div className="md:hidden bg-white dark:bg-black border-b border-neutral-200 dark:border-neutral-800 px-6 pb-6">
          <ul className="flex flex-col gap-4 pt-4">
            {links.map(l => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="text-sm text-secondary hover:text-neutral-900 dark:hover:text-white transition-colors"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}
