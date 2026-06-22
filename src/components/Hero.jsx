import { ArrowDown, Download, Eye, Mail } from 'lucide-react'
import { useState } from 'react'
import ResumeModal from './ResumeModal'

export default function Hero() {
  const [resumeOpen, setResumeOpen] = useState(false)
  return (
    <section
      id="hero"
      className="min-h-screen flex items-center pt-16 px-6 md:px-12 lg:px-24"
    >
      <div className="max-w-6xl mx-auto w-full grid md:grid-cols-2 gap-16 items-center">
        {/* Text */}
        <div>
          <div className="flex items-center gap-2 mb-6">
  <span className="relative flex h-1.5 w-1.5">
    {/* <span className="absolute inline-flex h-full w-full rounded-full bg-green-300 opacity-55 animate-ping"></span> */}
    <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-green-500 shadow-[0_0_12px_rgba(34,197,94,0.8)]"></span>
  </span>

  <p className="font-mono text-xs tracking-[0.2em] uppercase accent">
    Available for Internships & Roles
  </p>
</div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight tracking-tight mb-4">
            Nikesh Babu S
          </h1>

          <h2 className="text-xl md:text-2xl font-light text-secondary mb-6">
            Embedded Systems &amp; Full Stack Engineer
          </h2>

          <p className="text-base text-secondary leading-relaxed max-w-md mb-10">
            Building intelligent systems through Embedded Computing, IoT, AI,
            and Full Stack Technologies.
          </p>

          <div className="flex flex-wrap gap-3">
            <a
              href="#projects"
              className="px-5 py-2.5 bg-[#DC143C] hover:bg-[#B01030] text-white text-sm font-medium rounded-sm transition-colors"
            >
              View Projects
            </a>
            <button
  onClick={() => setResumeOpen(true)}
  className="px-5 py-2.5 border border-neutral-300 dark:border-neutral-700 hover:border-[#DC143C] text-sm font-medium rounded-sm transition-colors flex items-center gap-2 text-secondary hover:text-[#DC143C]"
>
  <Eye size={14} />
  View Resume
</button>
            <a
              href="#contact"
              className="px-5 py-2.5 border border-neutral-300 dark:border-neutral-700 hover:border-neutral-500 dark:hover:border-neutral-400 text-sm font-medium rounded-sm transition-colors text-secondary hover:text-neutral-900 dark:hover:text-white flex items-center gap-2"
            >
              <Mail size={14} />
              Contact
            </a>
          </div>
        </div>

        {/* Profile image placeholder */}
        <div className="flex justify-center md:justify-end">
          <div className="relative w-64 h-64 md:w-72 md:h-72">
            <div className="w-full h-full rounded-sm border border-neutral-200 dark:border-neutral-800 overflow-hidden">
              <img
                src="/profile.png"
                alt="Nikesh Babu S"
                className="w-full h-full object-cover object-top"
              />
            </div>
            {/* Corner accent */}
            <div className="absolute -bottom-2 -right-2 w-6 h-6 border-b-2 border-r-2 border-[#DC143C]" />
            <div className="absolute -top-2 -left-2 w-6 h-6 border-t-2 border-l-2 border-[#DC143C]" />
          </div>
        </div>
      </div>

      {/* Scroll hint */}
      {/* <a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-secondary hover:accent transition-colors animate-bounce"
        aria-label="Scroll down"
      >
        <ArrowDown size={18} />
      </a> */}

      <ResumeModal
  open={resumeOpen}
  onClose={() => setResumeOpen(false)}
/>
    </section>
  )
}