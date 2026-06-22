import { useEffect, useState } from 'react'

export default function Loader({ onDone }) {
  const [progress, setProgress] = useState(0)
  const [fading, setFading] = useState(false)

  useEffect(() => {
    // Increment progress to 100 over ~1.2s
    const interval = setInterval(() => {
      setProgress(p => {
        if (p >= 100) {
          clearInterval(interval)
          return 100
        }
        return p + 4
      })
    }, 48)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    if (progress >= 100) {
      // Brief pause at 100%, then fade out
      const t = setTimeout(() => setFading(true), 300)
      return () => clearTimeout(t)
    }
  }, [progress])

  return (
    <div
      onTransitionEnd={() => fading && onDone()}
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-black transition-opacity duration-500"
      style={{ opacity: fading ? 0 : 1, pointerEvents: fading ? 'none' : 'all' }}
    >
      {/* Name */}
      <p className="font-mono text-xs tracking-[0.3em] uppercase text-neutral-500 mb-6">
        Initialising
      </p>

      <h1 className="text-3xl md:text-4xl font-bold text-white tracking-tight mb-1">
        Nikesh Babu S
      </h1>
      <p className="font-mono text-xs text-neutral-500 tracking-widest uppercase mb-12">
        Embedded Systems · Edge AI · IoT
      </p>

      {/* Progress bar */}
      <div className="w-48 h-px bg-neutral-800 relative overflow-hidden">
        <div
          className="absolute left-0 top-0 h-full bg-[#DC143C] transition-all duration-100 ease-linear"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Counter */}
      <p className="font-mono text-xs text-neutral-700 mt-3 tabular-nums">
        {String(progress).padStart(3, '0')}
      </p>
    </div>
  )
}