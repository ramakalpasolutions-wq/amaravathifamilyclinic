import Link from 'next/link'

export default function Footer() {
  const quickLinks = [
    { name: 'Home',             href: '/' },
    { name: 'About',            href: '/about' },
    { name: 'Services',         href: '/services' },
    { name: 'Book Appointment', href: '/appointment' },
    { name: 'Contact',          href: '/contact' },
  ]

  return (
    <footer className="bg-gray-950 text-gray-400">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14
                      grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand */}
        <div className="sm:col-span-2 lg:col-span-1">
          <Link href="/" className="flex items-center gap-3 mb-5 group">
            <div className="w-11 h-11 bg-green-600 rounded-xl flex items-center justify-center
                            group-hover:bg-green-500 transition-colors flex-shrink-0">
              <span className="text-white font-black text-xl">A</span>
            </div>
            <div>
              <p className="text-white font-black text-sm">Amaravathi Family Clinic</p>
              <p className="text-gray-500 text-xs">Guntur, Andhra Pradesh</p>
            </div>
          </Link>
          <p className="text-sm text-gray-500 leading-relaxed mb-5">
            Compassionate, affordable healthcare for your entire family — 7 days a week.
          </p>
          <div className="inline-flex items-center gap-2 bg-gray-900 border border-gray-800
                          px-3 py-2 rounded-xl">
            <span className="text-yellow-400 text-sm">★★★★★</span>
            <span className="text-white font-bold text-sm">4.9</span>
            <span className="text-gray-500 text-xs">· 55 Reviews</span>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-white font-bold mb-5 text-sm uppercase tracking-widest">
            Quick Links
          </h4>
          <ul className="space-y-3">
            {quickLinks.map(l => (
              <li key={l.name}>
                <Link href={l.href}
                  className="text-sm text-gray-500 hover:text-green-400 transition-colors
                             flex items-center gap-2 group">
                  <span className="w-0 group-hover:w-3 h-px bg-green-400
                                   transition-all duration-200 overflow-hidden" />
                  {l.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Hours */}
        <div>
          <h4 className="text-white font-bold mb-5 text-sm uppercase tracking-widest">
            Hours
          </h4>
          <ul className="space-y-3 text-sm">
            {[
              { d: 'Mon – Fri', t: '8:00 AM – 9:00 PM' },
              { d: 'Saturday',  t: '9:00 AM – 9:00 PM' },
              { d: 'Sunday',    t: '10:00 AM – 1:00 PM' },
            ].map(h => (
              <li key={h.d} className="flex justify-between gap-4">
                <span className="text-gray-500 flex-shrink-0">{h.d}</span>
                <span className="text-gray-300 font-medium">{h.t}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-white font-bold mb-5 text-sm uppercase tracking-widest">
            Contact
          </h4>
          <ul className="space-y-4 text-sm">
            <li className="flex gap-3 items-start">
              <span className="text-green-500 flex-shrink-0 mt-0.5">📍</span>
              <span className="text-gray-500 leading-relaxed">
                Anjaneya Peta 1st Line, Amaravathi Rd, near Rama Building, Guntur – 522007
              </span>
            </li>
            <li className="flex gap-3 items-center">
              <span className="text-green-500 flex-shrink-0">📞</span>
              <a href="tel:+91XXXXXXXXXX"
                className="text-gray-300 hover:text-green-400 transition-colors font-medium">
                +91-XXXX-XXXXXX
              </a>
            </li>
            <li className="flex gap-3 items-center">
              <span className="text-green-500 flex-shrink-0">💬</span>
              <a href="https://wa.me/91XXXXXXXXXX" target="_blank" rel="noopener noreferrer"
                className="text-gray-300 hover:text-green-400 transition-colors">
                WhatsApp Us
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-gray-900">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5
                        flex flex-col sm:flex-row items-center justify-between gap-2
                        text-xs text-gray-600">
          <p>© {new Date().getFullYear()} Amaravathi Family Clinic · All rights reserved.</p>
          <p>
            Built by{' '}
            <a href="https://ramakalpa.in"
              className="text-green-500 hover:text-green-400 transition-colors font-semibold">
              Ramakalpa Solutions
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
