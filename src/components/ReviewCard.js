const colors = [
  { bg: 'bg-blue-50',   avatar: 'bg-blue-500',   border: 'border-blue-100' },
  { bg: 'bg-purple-50', avatar: 'bg-purple-500',  border: 'border-purple-100' },
  { bg: 'bg-green-50',  avatar: 'bg-green-500',   border: 'border-green-100' },
  { bg: 'bg-orange-50', avatar: 'bg-orange-500',  border: 'border-orange-100' },
]

export default function ReviewCard({ name, rating, text, index = 0 }) {
  const c = colors[index % colors.length]
  return (
    <div className={`${c.bg} border ${c.border} rounded-2xl p-5 flex flex-col gap-4
                     hover:-translate-y-1.5 hover:shadow-lg transition-all duration-300`}>
      {/* Stars */}
      <div className="flex gap-0.5">
        {Array.from({ length: 5 }).map((_, i) => (
          <span key={i} className={`text-base ${i < rating ? 'text-yellow-400' : 'text-gray-200'}`}>★</span>
        ))}
      </div>

      {/* Text */}
      <p className="text-gray-700 text-sm leading-relaxed flex-1">"{text}"</p>

      {/* Footer */}
      <div className="flex items-center gap-3 pt-2 border-t border-white/60">
        <div className={`${c.avatar} w-9 h-9 rounded-full flex items-center justify-center
                         text-white font-black text-sm flex-shrink-0`}>
          {name.charAt(0)}
        </div>
        <div>
          <p className="font-bold text-gray-900 text-sm">{name}</p>
          <div className="flex items-center gap-1 mt-0.5">
            <svg className="w-3 h-3" viewBox="0 0 24 24">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66 2.84z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
            <span className="text-xs text-gray-400">Google Review</span>
          </div>
        </div>
      </div>
    </div>
  )
}
