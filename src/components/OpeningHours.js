'use client'

const hours = [
  { day: 'Monday',    short: 'Mon', open: '8:00 AM',  close: '9:00 PM'  },
  { day: 'Tuesday',   short: 'Tue', open: '8:00 AM',  close: '9:00 PM'  },
  { day: 'Wednesday', short: 'Wed', open: '8:00 AM',  close: '9:30 PM'  },
  { day: 'Thursday',  short: 'Thu', open: '8:00 AM',  close: '9:00 PM'  },
  { day: 'Friday',    short: 'Fri', open: '8:00 AM',  close: '9:00 PM'  },
  { day: 'Saturday',  short: 'Sat', open: '9:00 AM',  close: '9:00 PM'  },
  { day: 'Sunday',    short: 'Sun', open: '10:00 AM', close: '1:00 PM'  },
]

function checkOpen(open, close) {
  const toMin = t => {
    const [time, mer] = t.split(' ')
    let [h, m] = time.split(':').map(Number)
    if (mer === 'PM' && h !== 12) h += 12
    if (mer === 'AM' && h === 12) h = 0
    return h * 60 + m
  }
  const now = new Date()
  const cur = now.getHours() * 60 + now.getMinutes()
  return cur >= toMin(open) && cur <= toMin(close)
}

export default function OpeningHours() {
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long' })
  const todayEntry = hours.find(h => h.day === today)
  const isOpen = todayEntry ? checkOpen(todayEntry.open, todayEntry.close) : false

  return (
    <div className="bg-white rounded-3xl shadow-xl shadow-green-100/50 border border-green-100
                    overflow-hidden w-full">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-600 to-emerald-600 px-6 py-5">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-white font-black text-base">Clinic Hours</p>
            <p className="text-green-200 text-xs mt-0.5">Amaravathi Family Clinic</p>
          </div>
          <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold
            ${isOpen ? 'bg-white text-green-700' : 'bg-green-700/50 text-green-200'}`}>
            <span className={`w-1.5 h-1.5 rounded-full ${isOpen ? 'bg-green-500 animate-pulse' : 'bg-red-400'}`} />
            {isOpen ? 'Open Now' : 'Closed'}
          </div>
        </div>
        {todayEntry && (
          <div className="mt-3 bg-white/15 rounded-xl px-4 py-2.5">
            <p className="text-green-100 text-xs">Today ({today})</p>
            <p className="text-white font-bold text-sm mt-0.5">
              {todayEntry.open} – {todayEntry.close}
            </p>
          </div>
        )}
      </div>

      {/* List */}
      <ul className="px-4 py-3 space-y-0.5">
        {hours.map(({ day, short, open, close }) => {
          const isToday = day === today
          return (
            <li key={day}
              className={`flex items-center justify-between px-3 py-2.5 rounded-xl
                          text-sm transition-colors
                ${isToday
                  ? 'bg-green-50 text-green-800'
                  : 'text-gray-600 hover:bg-gray-50'}`}>
              <div className="flex items-center gap-2.5">
                <span className={`text-xs font-bold w-7 ${isToday ? 'text-green-600' : 'text-gray-400'}`}>
                  {short}
                </span>
                <span className={`font-medium ${isToday ? 'text-green-900' : ''}`}>{day}</span>
              </div>
              <span className={`text-xs font-semibold ${isToday ? 'text-green-700' : 'text-gray-400'}`}>
                {open} – {close}
              </span>
            </li>
          )
        })}
      </ul>

      <div className="px-4 pb-4">
        <Link href="/appointment"
          className="block w-full text-center bg-green-600 hover:bg-green-700
                     text-white text-sm font-bold py-3 rounded-xl
                     active:scale-95 transition-all duration-200 shadow-sm">
          Book Appointment →
        </Link>
      </div>
    </div>
  )
}

import Link from 'next/link'
