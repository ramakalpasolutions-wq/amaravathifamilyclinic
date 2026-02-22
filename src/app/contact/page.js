'use client'
import { useState } from 'react'

const hours = [
  { day: 'Monday',    open: '8:00 AM',  close: '9:00 PM'  },
  { day: 'Tuesday',   open: '8:00 AM',  close: '9:00 PM'  },
  { day: 'Wednesday', open: '8:00 AM',  close: '9:30 PM'  },
  { day: 'Thursday',  open: '8:00 AM',  close: '9:00 PM'  },
  { day: 'Friday',    open: '8:00 AM',  close: '9:00 PM'  },
  { day: 'Saturday',  open: '9:00 AM',  close: '9:00 PM'  },
  { day: 'Sunday',    open: '10:00 AM', close: '1:00 PM'  },
]

export default function Contact() {
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long' })
  const [form, setForm] = useState({ name: '', phone: '', message: '' })
  const [sent, setSent] = useState(false)
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const handleSubmit = (e) => {
    e.preventDefault()
    const msg = `Hi!%0AName: ${form.name}%0APhone: ${form.phone}%0AMessage: ${form.message}`
    setSent(true)
    setTimeout(() => window.open(`https://wa.me/91XXXXXXXXXX?text=${msg}`, '_blank'), 400)
  }

  return (
    <>
      {/* ── HERO ── */}
      <section className="pt-28 pb-16 px-4 bg-gradient-to-br from-green-50 via-white to-sky-50
                          text-center">
        <span className="inline-block bg-green-100 text-green-700 text-xs font-bold
                         px-4 py-1.5 rounded-full uppercase tracking-wider mb-4">
          Contact Us
        </span>
        <h1 className="text-4xl sm:text-5xl font-black text-gray-900 mb-3">
          We're Here to{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-emerald-500">
            Help
          </span>
        </h1>
        <p className="text-gray-500 text-base max-w-md mx-auto">
          Reach out for appointments, queries, or just to find us on the map.
        </p>
      </section>

      {/* ── CONTACT INFO STRIP ── */}
      <section className="py-6 px-4 sm:px-6 bg-white border-b border-gray-100">
        <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { icon: '📍', label: 'Address',       val: 'Anjaneya Peta 1st Line, Amaravathi Rd, Guntur – 522007', href: null,                  color: 'bg-red-50 border-red-100'    },
            { icon: '📞', label: 'Phone',          val: '+91-XXXX-XXXXXX',                                       href: 'tel:+91XXXXXXXXXX',    color: 'bg-green-50 border-green-100' },
            { icon: '💬', label: 'WhatsApp',       val: 'Chat with us instantly',                                href: 'https://wa.me/91XXXXXXXXXX', color: 'bg-blue-50 border-blue-100' },
          ].map(c => (
            <div key={c.label}
              className={`${c.color} border rounded-2xl px-5 py-4 flex items-center gap-4
                          hover:-translate-y-0.5 hover:shadow-md transition-all duration-200`}>
              <span className="text-3xl flex-shrink-0">{c.icon}</span>
              <div className="min-w-0">
                <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">{c.label}</p>
                {c.href
                  ? <a href={c.href} target={c.href.startsWith('http') ? '_blank' : undefined}
                      rel="noopener noreferrer"
                      className="text-sm font-bold text-gray-800 hover:text-green-600
                                 transition-colors truncate block">
                      {c.val}
                    </a>
                  : <p className="text-sm font-semibold text-gray-700 leading-tight">{c.val}</p>
                }
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── MAIN CONTENT ── */}
      <section className="py-16 px-4 sm:px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10">

          {/* LEFT — Hours + Map */}
          <div className="space-y-6">
            {/* Opening Hours */}
            <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="bg-gradient-to-r from-green-600 to-emerald-600 px-6 py-4">
                <p className="text-white font-black">Opening Hours</p>
                <p className="text-green-100 text-xs mt-0.5">We're open 7 days a week</p>
              </div>
              <ul className="px-4 py-3 space-y-0.5">
                {hours.map(({ day, open, close }) => {
                  const isToday = day === today
                  return (
                    <li key={day}
                      className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-sm
                        ${isToday ? 'bg-green-50 font-semibold text-green-800' : 'text-gray-500 hover:bg-gray-50'}
                        transition-colors`}>
                      <div className="flex items-center gap-2">
                        {isToday
                          ? <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                          : <span className="w-2 h-2 bg-transparent rounded-full" />
                        }
                        {day}
                      </div>
                      <span className={`text-xs font-semibold ${isToday ? 'text-green-600' : 'text-gray-400'}`}>
                        {open} – {close}
                      </span>
                    </li>
                  )
                })}
              </ul>
            </div>

            {/* Map */}
            <div className="rounded-3xl overflow-hidden shadow-xl border border-gray-100">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3825.1!2d80.4365!3d16.3067!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x6738e8fdee2afccf!2sAmaravathi%20Family%20Clinic!5e0!3m2!1sen!2sin!4v1"
                width="100%" height="260" style={{ border: 0, display: 'block' }}
                allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <a href="https://maps.google.com/?q=Amaravathi+Family+Clinic+Guntur"
              target="_blank" rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full bg-green-600
                         hover:bg-green-700 text-white font-bold py-3.5 rounded-2xl
                         active:scale-95 transition-all duration-200 text-sm shadow-md shadow-green-200">
              🗺️ Get Directions on Google Maps
            </a>
          </div>

          {/* RIGHT — Form */}
          <div>
            {sent ? (
              <div className="bg-white rounded-3xl border border-gray-100 shadow-sm
                              p-10 text-center space-y-4 flex flex-col items-center justify-center
                              min-h-[400px]">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center
                                justify-center text-5xl">💬</div>
                <h3 className="text-2xl font-black text-gray-900">Opening WhatsApp...</h3>
                <p className="text-gray-500 text-sm">Your message is on its way to the clinic!</p>
                <button onClick={() => setSent(false)}
                  className="mt-2 border-2 border-green-600 text-green-700 font-bold
                             px-8 py-3 rounded-2xl hover:bg-green-50 transition-colors">
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}
                className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 sm:p-8 space-y-5">
                <div>
                  <h2 className="text-xl font-black text-gray-900">Send a Message</h2>
                  <p className="text-gray-400 text-sm mt-0.5">We'll reply via WhatsApp</p>
                </div>

                {[
                  { key: 'name',    label: 'Your Name',     placeholder: 'Full name',          type: 'text', required: true  },
                  { key: 'phone',   label: 'Phone Number',  placeholder: '+91 XXXXX XXXXX',    type: 'tel',  required: true  },
                ].map(f => (
                  <div key={f.key}>
                    <label className="block text-sm font-bold text-gray-700 mb-1.5">
                      {f.label} {f.required && <span className="text-red-400">*</span>}
                    </label>
                    <input required={f.required} type={f.type} placeholder={f.placeholder}
                      value={form[f.key]}
                      onChange={e => set(f.key, e.target.value)}
                      className="w-full border-2 border-gray-100 focus:border-green-400
                                 rounded-xl px-4 py-3 text-sm outline-none transition-colors
                                 bg-gray-50 focus:bg-white" />
                  </div>
                ))}

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1.5">
                    Message <span className="text-red-400">*</span>
                  </label>
                  <textarea required rows={5} value={form.message}
                    placeholder="How can we help you today?"
                    onChange={e => set('message', e.target.value)}
                    className="w-full border-2 border-gray-100 focus:border-green-400
                               rounded-xl px-4 py-3 text-sm outline-none resize-none
                               transition-colors bg-gray-50 focus:bg-white" />
                </div>

                <button type="submit"
                  className="w-full bg-green-600 hover:bg-green-700 text-white font-black
                             py-4 rounded-2xl shadow-lg shadow-green-200 active:scale-95
                             transition-all duration-200 flex items-center justify-center gap-2">
                  <span>📲</span> Send via WhatsApp
                </button>

                <p className="text-center text-xs text-gray-400">
                  You'll be redirected to WhatsApp to send this message directly to the clinic.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
