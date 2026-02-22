import Link from 'next/link'
import OpeningHours from '@/components/OpeningHours'
import ReviewCard from '@/components/ReviewCard'

const services = [
  { icon: '🩺', title: 'General Medicine',           desc: 'Fever, infections, and everyday illnesses treated with care.',         color: 'from-blue-50 to-blue-100',   accent: 'bg-blue-500' },
  { icon: '👶', title: 'Pediatric Care',              desc: 'Expert care for your little ones from newborns to teens.',             color: 'from-pink-50 to-pink-100',   accent: 'bg-pink-500' },
  { icon: '🤰', title: "Women's Health",              desc: "Dedicated women's healthcare at every stage of life.",                 color: 'from-purple-50 to-purple-100', accent: 'bg-purple-500' },
  { icon: '💊', title: 'Chronic Disease',             desc: 'Long-term management of diabetes, BP, and thyroid conditions.',       color: 'from-orange-50 to-orange-100', accent: 'bg-orange-500' },
  { icon: '🩻', title: 'Diagnostics',                 desc: 'In-clinic tests and trusted lab referrals for fast results.',         color: 'from-teal-50 to-teal-100',   accent: 'bg-teal-500' },
  { icon: '🏥', title: 'Family Healthcare',           desc: 'One clinic for every age — from toddlers to grandparents.',           color: 'from-green-50 to-green-100', accent: 'bg-green-500' },
]

const stats = [
  { value: '4.9',  suffix: '⭐', label: 'Google Rating',  bg: 'bg-yellow-50', text: 'text-yellow-700', border: 'border-yellow-200' },
  { value: '55',   suffix: '+',  label: 'Patient Reviews', bg: 'bg-blue-50',   text: 'text-blue-700',   border: 'border-blue-200' },
  { value: '1000', suffix: '+',  label: 'Happy Patients',  bg: 'bg-green-50',  text: 'text-green-700',  border: 'border-green-200' },
  { value: '7',    suffix: '',   label: 'Days a Week',     bg: 'bg-purple-50', text: 'text-purple-700', border: 'border-purple-200' },
]

const reviews = [
  { name: 'Ravi Kumar',   rating: 5, text: 'Excellent doctor and very caring staff. Highly recommended for the whole family!' },
  { name: 'Lakshmi Devi', rating: 5, text: 'Very professional clinic. The doctor listens patiently and explains clearly.' },
  { name: 'Suresh Babu',  rating: 5, text: 'Best family clinic in Guntur. Always available and very affordable.' },
  { name: 'Anitha Rao',   rating: 5, text: 'Clean, well-maintained clinic. Never had to wait long. Great experience.' },
]

export default function Home() {
  return (
    <>
      {/* ══════════════════════════════════════
          HERO — Split layout with floating card
      ══════════════════════════════════════ */}
      <section className="relative min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-50
                          overflow-hidden flex items-center pt-20">
        {/* Decorative blobs */}
        <div className="absolute top-20 right-0 w-96 h-96 bg-green-200/30 rounded-full
                        blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-emerald-200/20 rounded-full
                        blur-3xl translate-y-1/2 -translate-x-1/2 pointer-events-none" />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16
                        w-full flex flex-col lg:flex-row items-center gap-12 lg:gap-16">

          {/* Left */}
          <div className="flex-1 text-center lg:text-left space-y-6">
            <div className="inline-flex items-center gap-2 bg-white border border-green-200
                            text-green-700 text-xs font-semibold px-4 py-2 rounded-full
                            shadow-sm shadow-green-100">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              Open Now · Guntur, Andhra Pradesh
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-gray-900
                           leading-[1.1] tracking-tight">
              Your Family's
              <span className="block text-transparent bg-clip-text
                               bg-gradient-to-r from-green-600 to-emerald-500">
                Health First.
              </span>
            </h1>

            <p className="text-gray-500 text-base sm:text-lg max-w-md mx-auto lg:mx-0 leading-relaxed">
              Compassionate, affordable medical care at Amaravathi Family Clinic —
              trusted by thousands of families in Guntur.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
              <Link href="/appointment"
                className="group relative bg-green-600 hover:bg-green-700 text-white
                           font-bold px-8 py-4 rounded-2xl shadow-lg shadow-green-200
                           hover:shadow-green-300 hover:-translate-y-0.5 active:translate-y-0
                           transition-all duration-200 text-center overflow-hidden">
                <span className="relative z-10">📅 Book Appointment</span>
                <div className="absolute inset-0 bg-white/10 translate-x-full group-hover:translate-x-0
                                transition-transform duration-300 skew-x-12" />
              </Link>
              <a href="tel:+91XXXXXXXXXX"
                className="flex items-center justify-center gap-2 border-2 border-green-600
                           text-green-700 font-bold px-8 py-4 rounded-2xl
                           hover:bg-green-50 active:scale-95 transition-all duration-200">
                📞 Call Now
              </a>
            </div>

            {/* Trust Row */}
            <div className="flex flex-wrap items-center gap-4 justify-center lg:justify-start pt-2">
              <div className="flex items-center gap-1.5 bg-white rounded-full px-3 py-1.5
                              shadow-sm border border-gray-100 text-sm">
                <span className="text-yellow-400">★★★★★</span>
                <span className="font-bold text-gray-800">4.9</span>
                <span className="text-gray-400">/ 5</span>
              </div>
              <div className="flex items-center gap-1.5 text-sm text-gray-500">
                <span className="text-green-500">✔</span> Walk-ins Welcome
              </div>
              <div className="flex items-center gap-1.5 text-sm text-gray-500">
                <span className="text-green-500">✔</span> Open 7 Days
              </div>
            </div>
          </div>

          {/* Right — Hours Card */}
          <div className="w-full max-w-sm lg:w-80 flex-shrink-0">
            <OpeningHours />
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          STATS — Colorful cards
      ══════════════════════════════════════ */}
      <section className="py-10 px-4 sm:px-6 bg-white">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map(s => (
            <div key={s.label}
              className={`${s.bg} border ${s.border} rounded-2xl p-5 text-center
                          hover:-translate-y-1 transition-transform duration-300`}>
              <p className={`text-3xl sm:text-4xl font-black ${s.text}`}>
                {s.value}<span className="text-2xl">{s.suffix}</span>
              </p>
              <p className="text-gray-500 text-xs sm:text-sm mt-1 font-medium">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ══════════════════════════════════════
          SERVICES — Gradient cards
      ══════════════════════════════════════ */}
      <section className="py-16 px-4 sm:px-6 bg-gray-50/50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 space-y-3">
            <span className="inline-block bg-green-100 text-green-700 text-xs font-bold
                             px-4 py-1.5 rounded-full uppercase tracking-wider">
              What We Offer
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-gray-900">Our Services</h2>
            <p className="text-gray-500 max-w-lg mx-auto text-sm sm:text-base">
              Comprehensive care for every member of your family — all under one roof.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {services.map((s, i) => (
              <div key={s.title}
                className={`bg-gradient-to-br ${s.color} rounded-2xl p-6 border border-white
                            hover:-translate-y-1.5 hover:shadow-xl transition-all duration-300
                            group cursor-default`}>
                <div className="flex items-start gap-4">
                  <div className={`${s.accent} w-12 h-12 rounded-xl flex items-center justify-center
                                   text-2xl flex-shrink-0 shadow-md group-hover:scale-110
                                   transition-transform duration-300`}>
                    {s.icon}
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">{s.title}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{s.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link href="/services"
              className="inline-flex items-center gap-2 bg-white border-2 border-green-600
                         text-green-700 font-bold px-8 py-3 rounded-2xl
                         hover:bg-green-600 hover:text-white transition-all duration-200
                         shadow-sm hover:shadow-md">
              View All Services
              <span className="text-lg">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          WHY CHOOSE US — Icon strip
      ══════════════════════════════════════ */}
      <section className="py-16 px-4 sm:px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 space-y-3">
            <h2 className="text-3xl sm:text-4xl font-black text-gray-900">Why Choose Us?</h2>
            <p className="text-gray-500 text-sm sm:text-base">
              What makes Amaravathi Family Clinic different
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: '🕐', title: 'Open 7 Days',       desc: 'Including weekends and public holidays.',          bg: 'bg-blue-50',   ring: 'ring-blue-200'   },
              { icon: '❤️', title: 'Patient-First',      desc: 'Every patient treated with warmth and respect.',  bg: 'bg-red-50',    ring: 'ring-red-200'    },
              { icon: '💰', title: 'Affordable',         desc: 'Quality care at prices every family can afford.', bg: 'bg-green-50',  ring: 'ring-green-200'  },
              { icon: '📍', title: 'Easy to Reach',      desc: 'Central Guntur on Amaravathi Road.',              bg: 'bg-purple-50', ring: 'ring-purple-200' },
            ].map(item => (
              <div key={item.title}
                className="group text-center p-6 rounded-2xl border border-gray-100
                           hover:border-green-200 hover:shadow-lg transition-all duration-300">
                <div className={`${item.bg} ring-4 ${item.ring} w-16 h-16 rounded-2xl
                                 flex items-center justify-center mx-auto mb-4 text-3xl
                                 group-hover:scale-110 transition-transform duration-300`}>
                  {item.icon}
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          REVIEWS
      ══════════════════════════════════════ */}
      <section className="py-16 px-4 sm:px-6 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 space-y-3">
            <span className="inline-block bg-yellow-100 text-yellow-700 text-xs font-bold
                             px-4 py-1.5 rounded-full uppercase tracking-wider">
              ⭐ Patient Stories
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-gray-900">What Patients Say</h2>
            <div className="flex items-center justify-center gap-2">
              <span className="text-yellow-400 text-xl tracking-tighter">★★★★★</span>
              <span className="font-black text-gray-800 text-xl">4.9</span>
              <span className="text-gray-400 text-sm">· 55 verified Google reviews</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {reviews.map(r => <ReviewCard key={r.name} {...r} />)}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          CTA — Bold full-bleed banner
      ══════════════════════════════════════ */}
      <section className="relative py-20 px-4 overflow-hidden bg-green-600">
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: 'radial-gradient(circle at 20% 50%, white 1px, transparent 1px), radial-gradient(circle at 80% 50%, white 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
        <div className="relative max-w-3xl mx-auto text-center space-y-6">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white leading-tight">
            Ready to Visit Us?
          </h2>
          <p className="text-green-100 text-base sm:text-lg max-w-xl mx-auto">
            Walk in anytime or book ahead via WhatsApp. We're open every day of the week for your family.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/appointment"
              className="bg-white text-green-700 font-black px-10 py-4 rounded-2xl
                         hover:bg-green-50 active:scale-95 transition-all duration-200
                         shadow-xl text-base">
              📅 Book Appointment
            </Link>
            <a href="tel:+91XXXXXXXXXX"
              className="border-2 border-white/60 text-white font-bold px-10 py-4 rounded-2xl
                         hover:bg-white/10 active:scale-95 transition-all duration-200 text-base">
              📞 Call Now
            </a>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          MAP
      ══════════════════════════════════════ */}
      <section className="py-16 px-4 sm:px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8 space-y-2">
            <h2 className="text-3xl sm:text-4xl font-black text-gray-900">Find Us</h2>
            <p className="text-gray-500 text-sm">
              📍 Anjaneya Peta 1st Line, Amaravathi Rd, near Rama Building, Guntur – 522007
            </p>
          </div>

          <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-gray-100">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3825.1!2d80.4365!3d16.3067!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x6738e8fdee2afccf!2sAmaravathi%20Family%20Clinic!5e0!3m2!1sen!2sin!4v1"
              width="100%" height="420" style={{ border: 0, display: 'block' }}
              allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <div className="flex flex-col sm:flex-row gap-3 justify-center mt-6">
            <a href="https://maps.google.com/?q=Amaravathi+Family+Clinic+Guntur"
              target="_blank" rel="noopener noreferrer"
              className="bg-green-600 hover:bg-green-700 text-white font-bold px-8 py-3
                         rounded-xl shadow-md transition-all duration-200 text-center text-sm">
              🗺️ Get Directions
            </a>
            <a href="tel:+91XXXXXXXXXX"
              className="border-2 border-green-600 text-green-700 font-bold px-8 py-3
                         rounded-xl hover:bg-green-50 transition-all duration-200 text-center text-sm">
              📞 Call for Help
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
