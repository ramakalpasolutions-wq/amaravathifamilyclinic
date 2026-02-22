import Link from 'next/link'

export const metadata = {
  title: 'Services | Amaravathi Family Clinic',
  description: 'Comprehensive healthcare services in Guntur — general medicine, pediatrics, women\'s health and more.',
}

const services = [
  {
    icon: '🩺', title: 'General Medicine',
    desc: 'Diagnosis and treatment for common illnesses and acute conditions.',
    points: ['Fever, cold & infections', 'Health check-ups', 'Vaccinations', 'Preventive care'],
    gradient: 'from-blue-500 to-blue-600', light: 'bg-blue-50', border: 'border-blue-100',
  },
  {
    icon: '👶', title: 'Pediatric Care',
    desc: 'Expert medical care for newborns, infants, and children.',
    points: ['Growth monitoring', 'Child vaccinations', 'Nutritional guidance', 'School check-ups'],
    gradient: 'from-pink-500 to-pink-600', light: 'bg-pink-50', border: 'border-pink-100',
  },
  {
    icon: '🤰', title: "Women's Health",
    desc: 'Dedicated care for women at every stage of life.',
    points: ['Antenatal & postnatal care', 'Hormonal health', 'Anaemia management', 'Thyroid care'],
    gradient: 'from-purple-500 to-purple-600', light: 'bg-purple-50', border: 'border-purple-100',
  },
  {
    icon: '💊', title: 'Chronic Disease',
    desc: 'Long-term care and monitoring for chronic health conditions.',
    points: ['Diabetes Type 1 & 2', 'Hypertension', 'Thyroid disorders', 'Respiratory care'],
    gradient: 'from-orange-500 to-orange-600', light: 'bg-orange-50', border: 'border-orange-100',
  },
  {
    icon: '🩻', title: 'Diagnostics',
    desc: 'In-clinic tests with trusted referrals for accurate results.',
    points: ['Blood sugar & BP checks', 'Basic lab investigations', 'ECG referrals', 'Urine & blood tests'],
    gradient: 'from-teal-500 to-teal-600', light: 'bg-teal-50', border: 'border-teal-100',
  },
  {
    icon: '🏥', title: 'Family Packages',
    desc: 'Comprehensive health packages designed for the whole family.',
    points: ['Annual check-ups', 'Senior citizen care', 'Corporate packages', 'Preventive screenings'],
    gradient: 'from-green-500 to-green-600', light: 'bg-green-50', border: 'border-green-100',
  },
]

export default function Services() {
  return (
    <>
      {/* ── HERO ── */}
      <section className="relative pt-28 pb-16 px-4 bg-gradient-to-br from-green-50 via-white
                          to-teal-50 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-64
                        bg-green-200/20 rounded-full blur-3xl pointer-events-none" />
        <div className="relative max-w-4xl mx-auto text-center space-y-5">
          <span className="inline-block bg-green-100 text-green-700 text-xs font-bold
                           px-4 py-1.5 rounded-full uppercase tracking-wider">
            Our Services
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-gray-900 leading-tight">
            Comprehensive Care
            <span className="block text-transparent bg-clip-text
                             bg-gradient-to-r from-green-600 to-teal-500">
              For Every Need
            </span>
          </h1>
          <p className="text-gray-500 text-base sm:text-lg max-w-2xl mx-auto">
            From routine check-ups to chronic disease management — complete healthcare
            for every member of your family under one roof.
          </p>
        </div>
      </section>

      {/* ── SERVICES GRID ── */}
      <section className="py-16 px-4 sm:px-6 bg-white">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <div key={s.title}
              className={`group ${s.light} ${s.border} border rounded-3xl overflow-hidden
                          hover:-translate-y-2 hover:shadow-2xl transition-all duration-300`}>
              {/* Card Header */}
              <div className={`bg-gradient-to-r ${s.gradient} px-6 py-5 flex items-center gap-4`}>
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center
                                text-2xl group-hover:scale-110 transition-transform duration-300">
                  {s.icon}
                </div>
                <h3 className="text-white font-black text-lg">{s.title}</h3>
              </div>
              {/* Card Body */}
              <div className="px-6 py-5">
                <p className="text-gray-600 text-sm mb-4 leading-relaxed">{s.desc}</p>
                <ul className="space-y-2">
                  {s.points.map(p => (
                    <li key={p} className="flex items-center gap-2.5 text-sm text-gray-700">
                      <span className={`w-5 h-5 bg-gradient-to-r ${s.gradient} rounded-full
                                       flex items-center justify-center flex-shrink-0`}>
                        <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24"
                             stroke="currentColor" strokeWidth={3}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      </span>
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── PROCESS ── */}
      <section className="py-16 px-4 sm:px-6 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12 space-y-2">
            <h2 className="text-3xl sm:text-4xl font-black text-gray-900">How It Works</h2>
            <p className="text-gray-500 text-sm sm:text-base">Simple steps to get the care you need</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
            {[
              { step: '01', icon: '📅', title: 'Book Appointment', desc: 'Call us or book via WhatsApp in seconds.' },
              { step: '02', icon: '🚶', title: 'Visit the Clinic',  desc: 'Walk in at your scheduled time. No long waits.' },
              { step: '03', icon: '🩺', title: 'Consultation',      desc: 'Get a thorough, patient-focused consultation.' },
              { step: '04', icon: '💊', title: 'Treatment Plan',    desc: 'Receive your personalised care & prescription.' },
            ].map((step, i) => (
              <div key={step.step} className="relative text-center">
                {/* Connector */}
                {i < 3 && (
                  <div className="hidden lg:block absolute top-8 left-[60%] right-0 h-0.5
                                  bg-gradient-to-r from-green-300 to-green-100 z-0" />
                )}
                <div className="relative z-10 bg-white rounded-2xl border border-gray-100 p-6
                                hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                  <div className="w-14 h-14 bg-green-600 rounded-2xl flex items-center
                                  justify-center mx-auto mb-4 shadow-md shadow-green-200">
                    <span className="text-2xl">{step.icon}</span>
                  </div>
                  <span className="text-xs font-black text-green-400 tracking-widest">STEP {step.step}</span>
                  <h3 className="font-black text-gray-900 my-1">{step.title}</h3>
                  <p className="text-gray-500 text-xs leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="relative py-20 px-4 bg-green-600 overflow-hidden">
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
        <div className="relative max-w-3xl mx-auto text-center space-y-5">
          <h2 className="text-3xl sm:text-4xl font-black text-white">Not Sure What You Need?</h2>
          <p className="text-green-100 text-base sm:text-lg">
            Just walk in or call us — we'll guide you to the right care.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-2">
            <Link href="/appointment"
              className="bg-white text-green-700 font-black px-10 py-4 rounded-2xl
                         hover:bg-green-50 active:scale-95 transition-all duration-200 shadow-xl">
              📅 Book Appointment
            </Link>
            <a href="tel:+91XXXXXXXXXX"
              className="border-2 border-white/60 text-white font-bold px-10 py-4 rounded-2xl
                         hover:bg-white/10 active:scale-95 transition-all duration-200">
              📞 Call Now
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
