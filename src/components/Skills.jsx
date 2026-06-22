import { skills } from '../data'
import { SectionLabel } from './About'

export default function Skills() {
  return (
    <section id="skills" className="section-pad">
      <div className="max-w-6xl mx-auto">
        <SectionLabel>Skills</SectionLabel>
        <h2 className="text-2xl md:text-3xl font-bold mt-2 mb-10">
          Technical Expertise
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {skills.map(group => (
            <div key={group.category} className="card-base p-5 hover:border-[#DC143C] transition-colors group">
              <h3 className="font-mono text-xs tracking-widest uppercase text-secondary group-hover:accent mb-4 transition-colors">
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map(item => (
                  <span
                    key={item}
                    className="text-xs px-2.5 py-1 bg-white dark:bg-black border border-neutral-200 dark:border-neutral-800 rounded-sm font-medium"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
