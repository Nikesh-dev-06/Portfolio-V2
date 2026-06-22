import { achievements, interests } from '../data'
import { SectionLabel } from './About'
import { Award, Cpu, Wifi, Brain, Code2, FlaskConical, Rocket } from 'lucide-react'

const interestIcons = [Cpu, Wifi, Brain, Code2, FlaskConical, Rocket]

export default function Achievements() {
  return (
    <section id="achievements" className="section-pad">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16">
          {/* Achievements */}
          <div>
            <SectionLabel>Achievements</SectionLabel>
            <h2 className="text-2xl font-bold mt-2 mb-8">Recognition</h2>

            <div className="space-y-5">
              {achievements.map(a => (
                <div
                  key={a.title}
                  className="flex gap-4 card-base p-5 hover:border-[#DC143C] transition-colors group"
                >
                  <div className="mt-0.5">
                    <Award size={18} className="accent" />
                  </div>
                  <div>
                    <p className="font-semibold text-sm mb-1">{a.title}</p>
                    <p className="text-xs font-mono text-secondary mb-2">{a.org}</p>
                    <p className="text-xs text-secondary leading-relaxed">{a.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Areas of Interest */}
          <div>
            <SectionLabel>Interests</SectionLabel>
            <h2 className="text-2xl font-bold mt-2 mb-8">Areas of Focus</h2>

            <div className="grid grid-cols-2 gap-3">
              {interests.map((interest, i) => {
                const Icon = interestIcons[i] || Cpu
                return (
                  <div
                    key={interest}
                    className="card-base p-4 hover:border-[#DC143C] transition-colors group"
                  >
                    <Icon size={16} className="accent mb-3" />
                    <p className="text-sm font-medium leading-snug">{interest}</p>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
