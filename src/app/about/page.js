import Link from 'next/link'

export const metadata = {
  title: 'About Us | Amaravathi Family Clinic',
  description: 'Learn about Amaravathi Family Clinic, our doctors, and our mission in Guntur.',
}

const values = [
  { icon: '❤️', title: 'Compassionate Care',      desc: 'We treat every patient like family.',                     bg: 'bg-red-50',    ring: 'ring-red-200',    text: 'text-red-600'    },
  { icon: '🔬', title: 'Evidence-Based Medicine', desc: 'Treatments grounded in the latest medical guidelines.',   bg: 'bg-blue-50',   ring: 'ring-blue-200',   text: 'text-blue-600'   },
  { icon: '💰', title: 'Affordable Healthcare',   desc: 'Quality care accessible to every family.',                bg: 'bg-green-50',  ring: 'ring-green-200',  text: 'text-green-600'  },
  { icon: '🏥', title: 'Holistic Approach',       desc: 'We treat the root cause, not just the symptoms.',         bg: 'bg-purple-50', ring: 'ring-purple-200', text: 'text-purple-600' },
]

const milestones = [
  { year: '2010', event: 'Clinic founded in Guntur at Anjaneya Peta',          color: 'bg-green-500'  },
  { year: '2015', event: 'Expanded to pediatric and women\'s health services',  color: 'bg-blue-500'   },
  { year: '2020', event: 'Served over 10,000 patients across Guntur district',  color: 'bg-purple-500' },
  { year: '2024', event: 'Achieved 4.9 ⭐ rating with 55+ Google reviews',      color: 'bg-yellow-500' },
  { year: '2026', event: 'Continuing to serve the community 7 days a week',    color: 'bg-emerald-500'},
]

const team = [
  {
    name: 'Dr. [Doctor Name]',
    role: 'MBBS, MD – General Medicine',
    exp: '15+ Years Experience',
    tags: ['General Medicine', 'Pediatrics', 'Diabetes', "Women's Health"],
    bg: 'bg-gradient-to-br from-green-50 to-emerald-100',
  },
]

export default function About() {
  return (
    <>
      {/* ── HERO ── */}
      <section className="relative min-h-[60vh] bg-gradient-to-br from-green-50 via-white to-emerald-50
                          flex items-center pt-24 pb-16 overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-green-200/30 rounded-full
                        blur-3xl pointer-events-none" />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full
                        flex flex-col lg:flex-row items-center gap-12">
          {/* Text */}
          <div className="flex-1 text-center lg:text-left space-y-5">
            <span className="inline-block bg-green-100 text-green-700 text-xs font-bold
                             px-4 py-1.5 rounded-full uppercase tracking-wider">
              About Us
            </span>
            <h1 className="text-4xl sm:text-5xl font-black text-gray-900 leading-tight">
              Caring for Guntur
              <span className="block text-transparent bg-clip-text
                               bg-gradient-to-r from-green-600 to-emerald-500">
                Families Since 2010
              </span>
            </h1>
            <p className="text-gray-500 text-base sm:text-lg max-w-lg mx-auto lg:mx-0 leading-relaxed">
              Founded with one mission — making quality healthcare accessible to every family in Guntur.
              Today, we are one of the most trusted clinics in Andhra Pradesh.
            </p>
            <Link href="/appointment"
              className="inline-block bg-green-600 hover:bg-green-700 text-white font-bold
                         px-8 py-3.5 rounded-2xl shadow-lg shadow-green-200
                         hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200">
              Book an Appointment →
            </Link>
          </div>

          {/* Stats Card */}
          <div className="w-full max-w-sm lg:w-72 flex-shrink-0 space-y-3">
            {[
              { label: 'Google Rating',   value: '4.9 ⭐', bg: 'bg-yellow-50 border-yellow-200', val: 'text-yellow-700' },
              { label: 'Verified Reviews',value: '55+',    bg: 'bg-blue-50 border-blue-200',     val: 'text-blue-700'   },
              { label: 'Happy Patients',  value: '1000+',  bg: 'bg-green-50 border-green-200',   val: 'text-green-700'  },
              { label: 'Days Open / Week',value: '7 Days', bg: 'bg-purple-50 border-purple-200', val: 'text-purple-700' },
            ].map(s => (
              <div key={s.label}
                className={`${s.bg} border rounded-2xl px-5 py-4 flex items-center
                            justify-between hover:-translate-y-0.5 transition-transform duration-200`}>
                <span className="text-gray-500 text-sm">{s.label}</span>
                <span className={`${s.val} text-xl font-black`}>{s.value}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── STORY ── */}
      <section className="py-16 px-4 sm:px-6 bg-white">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-5">
            <span className="inline-block bg-green-100 text-green-700 text-xs font-bold
                             px-4 py-1.5 rounded-full uppercase tracking-wider">
              Our Story
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-gray-900">
              A Clinic Built on Trust
            </h2>
            {[
              'Established in the heart of Guntur at Anjaneya Peta on Amaravathi Road, our clinic was founded with a simple yet powerful mission — quality healthcare for every family.',
              'Over the years, we have grown from a small practice into a fully equipped family clinic, trusted by thousands of patients. Our 4.9-star Google rating reflects our unwavering commitment.',
              'We are open 7 days a week because we believe health doesn\'t follow a schedule — and neither should your doctor.',
            ].map((p, i) => (
              <p key={i} className="text-gray-500 leading-relaxed text-sm sm:text-base">{p}</p>
            ))}
          </div>

          {/* Visual Feature Grid */}
          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: '🏥', label: 'Modern Facility',   bg: 'bg-green-600',  txt: 'text-white' },
              { icon: '👨‍⚕️', label: 'Expert Doctors',  bg: 'bg-blue-600',   txt: 'text-white' },
              { icon: '💉', label: 'Full Diagnostics',  bg: 'bg-purple-600', txt: 'text-white' },
              { icon: '📋', label: 'Personalised Care', bg: 'bg-orange-500', txt: 'text-white' },
            ].map(item => (
              <div key={item.label}
                className={`${item.bg} rounded-2xl p-6 flex flex-col items-center justify-center
                            gap-3 text-center hover:scale-105 transition-transform duration-300
                            aspect-square`}>
                <span className="text-4xl">{item.icon}</span>
                <span className={`${item.txt} font-bold text-sm`}>{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── DOCTOR ── */}
      <section className="py-16 px-4 sm:px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 space-y-2">
            <span className="inline-block bg-green-100 text-green-700 text-xs font-bold
                             px-4 py-1.5 rounded-full uppercase tracking-wider">
              Our Team
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-gray-900">Meet Our Doctor</h2>
          </div>

          {team.map(doc => (
            <div key={doc.name}
              className={`${doc.bg} max-w-2xl mx-auto rounded-3xl p-8 border border-green-200
                          shadow-xl shadow-green-100/40 flex flex-col sm:flex-row items-center gap-8`}>
              <div className="w-28 h-28 bg-green-600 rounded-2xl flex items-center justify-center
                              flex-shrink-0 shadow-lg">
                <span className="text-6xl">👨‍⚕️</span>
              </div>
              <div className="text-center sm:text-left">
                <h3 className="text-2xl font-black text-gray-900">{doc.name}</h3>
                <p className="text-green-600 font-semibold text-sm mb-1">{doc.role}</p>
                <p className="text-gray-400 text-xs mb-4">🏅 {doc.exp}</p>
                <div className="flex flex-wrap gap-2 justify-center sm:justify-start">
                  {doc.tags.map(tag => (
                    <span key={tag}
                      className="bg-white text-green-700 border border-green-200 text-xs
                                 font-semibold px-3 py-1 rounded-full shadow-sm">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── VALUES ── */}
      <section className="py-16 px-4 sm:px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 space-y-2">
            <h2 className="text-3xl sm:text-4xl font-black text-gray-900">Our Core Values</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map(v => (
              <div key={v.title}
                className="group border border-gray-100 rounded-2xl p-6 text-center
                           hover:border-green-200 hover:shadow-lg hover:-translate-y-1
                           transition-all duration-300">
                <div className={`${v.bg} ring-4 ${v.ring} w-16 h-16 rounded-2xl
                                 flex items-center justify-center mx-auto mb-4 text-3xl
                                 group-hover:scale-110 transition-transform duration-300`}>
                  {v.icon}
                </div>
                <h3 className={`font-black text-gray-900 mb-2 group-hover:${v.text} transition-colors`}>
                  {v.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TIMELINE ── */}
      <section className="py-16 px-4 sm:px-6 bg-gray-50">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12 space-y-2">
            <h2 className="text-3xl sm:text-4xl font-black text-gray-900">Our Journey</h2>
          </div>
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-5 top-0 bottom-0 w-0.5 bg-gray-200" />
            <div className="space-y-8">
              {milestones.map((m, i) => (
                <div key={i} className="relative flex items-start gap-6 pl-14">
                  <div className={`absolute left-2.5 w-5 h-5 ${m.color} rounded-full border-4
                                   border-white shadow-md flex-shrink-0 -translate-x-1/2`} />
                  <div className="bg-white rounded-2xl border border-gray-100 shadow-sm
                                  hover:shadow-md hover:-translate-y-0.5 transition-all duration-300
                                  px-5 py-4 w-full">
                    <span className="text-xs font-black text-green-600 tracking-widest">{m.year}</span>
                    <p className="text-gray-700 font-semibold mt-1 text-sm sm:text-base">{m.event}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
