'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const navLinks = [
  { name: 'Home',     href: '/' },
  { name: 'About',    href: '/about' },
  { name: 'Services', href: '/services' },
  { name: 'Contact',  href: '/contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen]         = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  useEffect(() => { setOpen(false) }, [pathname])

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500
      ${scrolled || open ? 'bg-white/95 backdrop-blur-xl shadow-lg shadow-black/5 py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative w-10 h-10">
            <div className="absolute inset-0 bg-green-500 rounded-xl rotate-6 group-hover:rotate-12
                            transition-transform duration-300" />
            <div className="relative w-10 h-10 bg-green-600 rounded-xl flex items-center
                            justify-center shadow-md">
              <span className="text-white font-black text-lg leading-none">A</span>
            </div>
          </div>
          <div className="leading-tight">
            <p className="font-black text-green-700 text-sm tracking-tight">Amaravathi</p>
            <p className="text-[10px] text-gray-400 tracking-wider uppercase">Family Clinic</p>
          </div>
        </Link>

        {/* Desktop */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map(link => (
            <Link key={link.name} href={link.href}
              className={`relative px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200
                ${pathname === link.href
                  ? 'text-green-700 bg-green-50'
                  : 'text-gray-600 hover:text-green-700 hover:bg-green-50/60'}`}>
              {link.name}
              {pathname === link.href && (
                <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1
                                 bg-green-500 rounded-full" />
              )}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <a href="tel:+91XXXXXXXXXX"
            className="text-sm font-semibold text-green-700 hover:text-green-800 transition-colors">
            📞 Call
          </a>
          <Link href="/appointment"
            className="bg-green-600 hover:bg-green-700 active:scale-95 text-white text-sm
                       font-semibold px-5 py-2.5 rounded-xl shadow-md shadow-green-200
                       hover:shadow-green-300 transition-all duration-200">
            Book Appointment
          </Link>
        </div>

        {/* Hamburger */}
        <button onClick={() => setOpen(!open)} aria-label="Menu"
          className="md:hidden w-10 h-10 flex flex-col items-center justify-center gap-1.5
                     rounded-xl hover:bg-gray-100 transition-colors">
          <span className={`block w-5 h-0.5 bg-gray-700 rounded-full transition-all duration-300
            ${open ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`block w-5 h-0.5 bg-gray-700 rounded-full transition-all duration-300
            ${open ? 'opacity-0' : ''}`} />
          <span className={`block w-5 h-0.5 bg-gray-700 rounded-full transition-all duration-300
            ${open ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </div>

      {/* Mobile menu */}
      <div className={`md:hidden transition-all duration-300 overflow-hidden
        ${open ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="px-4 pb-5 pt-3 space-y-1 border-t border-gray-100 mt-3">
          {navLinks.map(link => (
            <Link key={link.name} href={link.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium
                          transition-colors
                ${pathname === link.href
                  ? 'bg-green-50 text-green-700 font-semibold'
                  : 'text-gray-700 hover:bg-gray-50'}`}>
              {link.name}
            </Link>
          ))}
          <div className="pt-2 grid grid-cols-2 gap-2">
            <a href="tel:+91XXXXXXXXXX"
              className="flex items-center justify-center gap-2 py-2.5 rounded-xl border-2
                         border-green-600 text-green-700 text-sm font-semibold
                         hover:bg-green-50 transition-colors">
              📞 Call
            </a>
            <Link href="/appointment"
              className="flex items-center justify-center py-2.5 rounded-xl bg-green-600
                         text-white text-sm font-semibold hover:bg-green-700 transition-colors">
              Book Now
            </Link>
          </div>
        </div>
      </div>
    </header>
  )
}
