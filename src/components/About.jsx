import { leadership } from '../data'
import { CheckSquare } from 'lucide-react'

export default function About() {
  return (
    <section id="about" className="section-pad bg-secondary">
      <div className="max-w-6xl mx-auto">
        <SectionLabel>About</SectionLabel>

        <div className="grid md:grid-cols-2 gap-16 mt-10">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold mb-6 leading-snug">
              Engineering at the intersection of{' '}
              <span className="accent">hardware and intelligence.</span>
            </h2>
            <p className="text-secondary leading-relaxed text-base">
              Computer Science and Design Engineering undergraduate with
              hands-on experience in Embedded Systems, Edge AI, IoT, and Full
              Stack Development. Skilled in ESP32, Arduino, Raspberry Pi,
              React.js, Node.js, MySQL, and intelligent system design. Passionate
              about building real-world solutions
              through hardware and software integration.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-mono tracking-widest uppercase text-secondary mb-5">
              Leadership & Activities
            </h3>
            <ul className="space-y-3">
              {leadership.map(item => (
                <li key={item} className="flex items-start gap-3">
                  <CheckSquare size={15} className="accent mt-0.5 shrink-0" />
                  <span className="text-sm text-secondary">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

export function SectionLabel({ children }) {
  return (
    <div className="flex items-center gap-4 mb-2">
      <span className="accent font-mono text-xs tracking-[0.2em] uppercase">{children}</span>
      <div className="h-px flex-1 bg-neutral-200 dark:bg-neutral-800" />
    </div>
  )
}
