'use client'
import { useState } from 'react'

const timeSlots = [
  '8:00 AM', '9:00 AM', '10:00 AM', '11:00 AM',
  '12:00 PM', '2:00 PM', '3:00 PM', '4:00 PM',
  '5:00 PM',  '6:00 PM', '7:00 PM', '8:00 PM',
]

const reasons = [
  'General Consultation', 'Fever / Cold / Cough',
  'Diabetes / BP Check',  'Child Health',
  "Women's Health",       'Follow-up Visit', 'Other',
]

const steps = [
  { n: 1, label: 'Your Details' },
  { n: 2, label: 'Pick a Slot'  },
  { n: 3, label: 'Confirm'      },
]

export default function Appointment() {
  const [step, setStep]   = useState(1)
  const [sent, setSent]   = useState(false)
  const [form, setForm]   = useState({
    name: '', phone: '', age: '', date: '', time: '', reason: '', notes: '',
  })

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const handleSubmit = () => {
    const msg =
      `Hi! I'd like to book an appointment at Amaravathi Family Clinic.%0A%0A` +
      `👤 Name: ${form.name}%0A` +
      `📞 Phone: ${form.phone}%0A` +
      `🎂 Age: ${form.age || 'N/A'}%0A` +
      `📅 Date: ${form.date}%0A` +
      `🕐 Time: ${form.time}%0A` +
      `🩺 Reason: ${form.reason}%0A` +
      `📝 Notes: ${form.notes || 'None'}`
    setSent(true)
    setTimeout(() => window.open(`https://wa.me/91XXXXXXXXXX?text=${msg}`, '_blank'), 600)
  }

  if (sent) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-white flex items-center
                      justify-center px-4 pt-20">
        <div className="max-w-md w-full bg-white rounded-3xl shadow-2xl shadow-green-100/50
                        border border-green-100 p-10 text-center space-y-5">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center
                          mx-auto text-5xl">✅</div>
          <h2 className="text-2xl font-black text-gray-900">Opening WhatsApp!</h2>
          <p className="text-gray-500 text-sm leading-relaxed">
            Your appointment details are being sent to the clinic. We'll confirm your slot shortly.
          </p>
          <div className="bg-green-50 border border-green-200 rounded-2xl p-4 text-left space-y-2">
            {[
              ['👤 Name',   form.name],
              ['📅 Date',   form.date],
              ['🕐 Time',   form.time],
              ['🩺 Reason', form.reason],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between text-sm">
                <span className="text-gray-400">{k}</span>
                <span className="font-semibold text-gray-800">{v}</span>
              </div>
            ))}
          </div>
          <button onClick={() => { setSent(false); setStep(1); setForm({ name:'',phone:'',age:'',date:'',time:'',reason:'',notes:'' }) }}
            className="w-full border-2 border-green-600 text-green-700 font-bold py-3 rounded-2xl
                       hover:bg-green-50 transition-colors">
            Book Another Appointment
          </button>
        </div>
      </div>
    )
  }

  return (
    <>
      {/* ── HERO ── */}
      <section className="pt-28 pb-10 px-4 bg-gradient-to-br from-green-50 to-white text-center">
        <span className="inline-block bg-green-100 text-green-700 text-xs font-bold
                         px-4 py-1.5 rounded-full uppercase tracking-wider mb-4">
          Appointments
        </span>
        <h1 className="text-4xl sm:text-5xl font-black text-gray-900 mb-3">
          Book Your{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-emerald-500">
            Visit
          </span>
        </h1>
        <p className="text-gray-500 text-base max-w-md mx-auto">
          Fill in your details and we'll confirm your appointment via WhatsApp instantly.
        </p>
      </section>

      {/* ── STEPPER + FORM ── */}
      <section className="pb-20 px-4 sm:px-6">
        <div className="max-w-xl mx-auto">

          {/* Step Indicator */}
          <div className="flex items-center justify-center gap-0 mb-8">
            {steps.map((s, i) => (
              <div key={s.n} className="flex items-center">
                <div className="flex flex-col items-center">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center
                                   font-black text-sm transition-all duration-300
                    ${step > s.n  ? 'bg-green-600 text-white'
                    : step === s.n ? 'bg-green-600 text-white ring-4 ring-green-200'
                    :               'bg-gray-100 text-gray-400'}`}>
                    {step > s.n ? '✓' : s.n}
                  </div>
                  <span className={`text-xs mt-1 font-semibold hidden sm:block
                    ${step === s.n ? 'text-green-600' : 'text-gray-400'}`}>
                    {s.label}
                  </span>
                </div>
                {i < steps.length - 1 && (
                  <div className={`w-16 sm:w-24 h-0.5 mx-1 mb-4 transition-all duration-500
                    ${step > s.n ? 'bg-green-500' : 'bg-gray-200'}`} />
                )}
              </div>
            ))}
          </div>

          {/* Form Card */}
          <div className="bg-white rounded-3xl shadow-xl shadow-gray-100/80
                          border border-gray-100 overflow-hidden">

            {/* Step 1 — Patient Details */}
            {step === 1 && (
              <div className="p-6 sm:p-8 space-y-5">
                <div>
                  <h2 className="text-xl font-black text-gray-900">Your Details</h2>
                  <p className="text-gray-400 text-sm mt-0.5">Tell us a bit about yourself</p>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-1.5">
                      Full Name <span className="text-red-400">*</span>
                    </label>
                    <input required value={form.name} placeholder="e.g. Ravi Kumar"
                      onChange={e => set('name', e.target.value)}
                      className="w-full border-2 border-gray-100 focus:border-green-400
                                 rounded-xl px-4 py-3 text-sm outline-none transition-colors
                                 bg-gray-50 focus:bg-white" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-1.5">
                      Phone Number <span className="text-red-400">*</span>
                    </label>
                    <input required value={form.phone} placeholder="+91 XXXXX XXXXX" type="tel"
                      onChange={e => set('phone', e.target.value)}
                      className="w-full border-2 border-gray-100 focus:border-green-400
                                 rounded-xl px-4 py-3 text-sm outline-none transition-colors
                                 bg-gray-50 focus:bg-white" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-1.5">Age</label>
                    <input value={form.age} placeholder="e.g. 35" type="number"
                      onChange={e => set('age', e.target.value)}
                      className="w-full border-2 border-gray-100 focus:border-green-400
                                 rounded-xl px-4 py-3 text-sm outline-none transition-colors
                                 bg-gray-50 focus:bg-white" />
                  </div>
                </div>
                <button
                  disabled={!form.name || !form.phone}
                  onClick={() => setStep(2)}
                  className="w-full bg-green-600 disabled:bg-gray-200 disabled:text-gray-400
                             disabled:cursor-not-allowed hover:bg-green-700 text-white font-black
                             py-4 rounded-2xl shadow-md shadow-green-200 active:scale-95
                             transition-all duration-200">
                  Continue →
                </button>
              </div>
            )}

            {/* Step 2 — Pick a Slot */}
            {step === 2 && (
              <div className="p-6 sm:p-8 space-y-5">
                <div>
                  <h2 className="text-xl font-black text-gray-900">Pick a Slot</h2>
                  <p className="text-gray-400 text-sm mt-0.5">Choose your preferred date, time & reason</p>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-1.5">
                      Preferred Date <span className="text-red-400">*</span>
                    </label>
                    <input required value={form.date} type="date"
                      min={new Date().toISOString().split('T')[0]}
                      onChange={e => set('date', e.target.value)}
                      className="w-full border-2 border-gray-100 focus:border-green-400
                                 rounded-xl px-4 py-3 text-sm outline-none transition-colors
                                 bg-gray-50 focus:bg-white" />
                  </div>

                  {/* Time grid */}
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">
                      Preferred Time <span className="text-red-400">*</span>
                    </label>
                    <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                      {timeSlots.map(t => (
                        <button key={t} type="button" onClick={() => set('time', t)}
                          className={`py-2 rounded-xl text-xs font-bold border-2 transition-all duration-200
                            ${form.time === t
                              ? 'bg-green-600 border-green-600 text-white shadow-md shadow-green-200'
                              : 'border-gray-100 bg-gray-50 text-gray-600 hover:border-green-300 hover:bg-green-50'}`}>
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-1.5">
                      Reason for Visit <span className="text-red-400">*</span>
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {reasons.map(r => (
                        <button key={r} type="button" onClick={() => set('reason', r)}
                          className={`py-2.5 px-3 rounded-xl text-xs font-bold border-2 text-left
                                      transition-all duration-200
                            ${form.reason === r
                              ? 'bg-green-50 border-green-400 text-green-700'
                              : 'border-gray-100 bg-gray-50 text-gray-600 hover:border-green-200'}`}>
                          {r}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button onClick={() => setStep(1)}
                    className="flex-1 border-2 border-gray-200 text-gray-600 font-bold py-3.5
                               rounded-2xl hover:bg-gray-50 active:scale-95 transition-all duration-200">
                    ← Back
                  </button>
                  <button
                    disabled={!form.date || !form.time || !form.reason}
                    onClick={() => setStep(3)}
                    className="flex-2 w-full bg-green-600 disabled:bg-gray-200 disabled:text-gray-400
                               disabled:cursor-not-allowed hover:bg-green-700 text-white font-black
                               py-3.5 rounded-2xl active:scale-95 transition-all duration-200">
                    Continue →
                  </button>
                </div>
              </div>
            )}

            {/* Step 3 — Confirm */}
            {step === 3 && (
              <div className="p-6 sm:p-8 space-y-5">
                <div>
                  <h2 className="text-xl font-black text-gray-900">Confirm Details</h2>
                  <p className="text-gray-400 text-sm mt-0.5">Review before sending to the clinic</p>
                </div>

                <div className="bg-green-50 border border-green-100 rounded-2xl p-5 space-y-3">
                  {[
                    ['👤', 'Name',   form.name],
                    ['📞', 'Phone',  form.phone],
                    ['🎂', 'Age',    form.age || 'Not provided'],
                    ['📅', 'Date',   form.date],
                    ['🕐', 'Time',   form.time],
                    ['🩺', 'Reason', form.reason],
                  ].map(([icon, label, value]) => (
                    <div key={label} className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2 text-gray-500 text-sm">
                        <span>{icon}</span>
                        <span>{label}</span>
                      </div>
                      <span className="font-bold text-gray-900 text-sm text-right">{value}</span>
                    </div>
                  ))}
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1.5">
                    Additional Notes (optional)
                  </label>
                  <textarea value={form.notes} rows={3}
                    placeholder="Any symptoms, medications, or special requests..."
                    onChange={e => set('notes', e.target.value)}
                    className="w-full border-2 border-gray-100 focus:border-green-400
                               rounded-xl px-4 py-3 text-sm outline-none resize-none
                               transition-colors bg-gray-50 focus:bg-white" />
                </div>

                <div className="flex gap-3">
                  <button onClick={() => setStep(2)}
                    className="flex-1 border-2 border-gray-200 text-gray-600 font-bold py-3.5
                               rounded-2xl hover:bg-gray-50 active:scale-95 transition-all">
                    ← Back
                  </button>
                  <button onClick={handleSubmit}
                    className="w-full bg-green-600 hover:bg-green-700 text-white font-black
                               py-3.5 rounded-2xl shadow-lg shadow-green-200 active:scale-95
                               transition-all duration-200 flex items-center justify-center gap-2">
                    <span>📲</span> Send via WhatsApp
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Reassurance */}
          <div className="flex flex-wrap justify-center gap-4 mt-6 text-xs text-gray-400">
            <span className="flex items-center gap-1.5"><span className="text-green-500">✔</span> Free to book</span>
            <span className="flex items-center gap-1.5"><span className="text-green-500">✔</span> No spam</span>
            <span className="flex items-center gap-1.5"><span className="text-green-500">✔</span> Instant WhatsApp confirmation</span>
          </div>
        </div>
      </section>
    </>
  )
}
