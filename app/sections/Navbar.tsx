'use client'

import { useState, useEffect } from 'react'
import { Menu, X, Search, FileText } from 'lucide-react'
import CommandMenu from '../components/CommandMenu'

const navLinks = [
  { name: 'About', href: '#about', id: 'about' },
  { name: 'Projects', href: '#projects', id: 'projects' },
  { name: 'Experience', href: '#experience', id: 'experience' },
  { name: 'Skills', href: '#skills', id: 'skills' },
  { name: 'Contact', href: '#contact', id: 'contact' },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [isCommandOpen, setIsCommandOpen] = useState(false)

  useEffect(() => {
    const observers: IntersectionObserver[] = []
    navLinks.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (!el) return
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(id)
        },
        { threshold: 0.25, rootMargin: '-80px 0px -45% 0px' }
      )
      obs.observe(el)
      observers.push(obs)
    })
    return () => observers.forEach((o) => o.disconnect())
  }, [])

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setIsCommandOpen((prev) => !prev)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-white/[0.07] bg-[#0a0b0e]/85 backdrop-blur-md">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          {/* Brand */}
          <a href="#home" className="flex items-center gap-2.5 group">
            <span className="w-7 h-7 rounded-md bg-zinc-100 text-zinc-950 flex items-center justify-center text-xs font-bold font-mono tracking-tight">
              PS
            </span>
            <span className="text-sm font-semibold text-zinc-100 group-hover:text-white transition-colors">
              Parth Sharma
            </span>
            <span className="hidden sm:inline text-xs font-mono text-zinc-500">
              / Full Stack Java
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id
              return (
                <a
                  key={link.name}
                  href={link.href}
                  className={`text-sm transition-colors ${
                    isActive
                      ? 'text-white font-medium'
                      : 'text-zinc-400 hover:text-zinc-100'
                  }`}
                >
                  {link.name}
                </a>
              )
            })}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setIsCommandOpen(true)}
              aria-label="Open quick search (Ctrl+K or Cmd+K)"
              className="inline-flex items-center gap-2 px-2.5 py-1.5 rounded-lg border border-white/[0.08] bg-white/[0.02] hover:bg-white/[0.05] text-xs text-zinc-400 hover:text-zinc-200 transition-colors cursor-pointer"
            >
              <Search size={13} />
              <span className="hidden lg:inline">Quick menu</span>
              <kbd className="hidden sm:inline text-[10px] font-mono text-zinc-500 bg-white/[0.04] px-1.5 py-0.5 rounded border border-white/[0.08]">
                ⌘K
              </kbd>
            </button>

            <a
              href="#resume"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-zinc-100 hover:bg-white text-zinc-950 text-xs font-semibold transition-colors"
            >
              <FileText size={13} />
              <span>Resume</span>
            </a>

            <button
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="md:hidden p-2 rounded-lg border border-white/[0.08] text-zinc-300 hover:text-white transition-colors"
            >
              {isOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden border-t border-white/[0.07] bg-[#0a0b0e] px-4 py-4 space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`block px-3 py-2 rounded-lg text-sm transition-colors ${
                  activeSection === link.id
                    ? 'bg-white/[0.06] text-white font-medium'
                    : 'text-zinc-400 hover:text-white hover:bg-white/[0.03]'
                }`}
              >
                {link.name}
              </a>
            ))}
            <div className="pt-3 mt-2 border-t border-white/[0.07] flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setIsOpen(false)
                  setIsCommandOpen(true)
                }}
                className="flex-1 py-2 px-3 rounded-lg border border-white/[0.08] text-xs text-zinc-300 text-center"
              >
                Quick Menu (⌘K)
              </button>
              <a
                href="#resume"
                onClick={() => setIsOpen(false)}
                className="flex-1 py-2 px-3 rounded-lg bg-zinc-100 text-zinc-950 text-xs font-semibold text-center"
              >
                Resume
              </a>
            </div>
          </div>
        )}
      </header>

      <CommandMenu
        isOpen={isCommandOpen}
        onClose={() => setIsCommandOpen(false)}
      />
    </>
  )
}
