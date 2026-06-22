import { education } from '../data'
import { SectionLabel } from './About'
import { GraduationCap } from 'lucide-react'

export default function Education() {
  return (
    <section id="education" className="section-pad bg-secondary">
      <div className="max-w-6xl mx-auto">
        <SectionLabel>Education</SectionLabel>
        <h2 className="text-2xl md:text-3xl font-bold mt-2 mb-10">Academic Background</h2>

        <div className="relative pl-6 border-l-2 border-neutral-200 dark:border-neutral-800 space-y-8">
          {education.map((edu, i) => (
            <div key={edu.degree} className="relative">
              {/* Timeline dot */}
              <div className="absolute -left-[1.65rem] top-1 w-3 h-3 rounded-full bg-[#DC143C]" />

              <div className="card-base p-6 hover:border-[#DC143C] transition-colors">
                <div className="flex items-start justify-between flex-wrap gap-2 mb-1">
                  <h3 className="font-semibold text-base">{edu.degree}</h3>
                  <span className="font-mono text-xs text-secondary">{edu.period}</span>
                </div>
                <p className="text-sm text-secondary mb-3">{edu.institution}</p>
                <span className="inline-block font-mono text-xs px-2.5 py-1 text-[#DC143C] border border-[#DC143C]/30 rounded-sm">
                  {edu.grade}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
