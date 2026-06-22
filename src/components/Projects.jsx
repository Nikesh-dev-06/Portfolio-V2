import { projects } from '../data'
import { SectionLabel } from './About'
import { ArrowUpRight } from 'lucide-react'
import { Github } from 'lucide-react'

export default function Projects() {
  return (
    <section id="projects" className="section-pad bg-secondary">
      <div className="max-w-6xl mx-auto">
        <SectionLabel>Projects</SectionLabel>
        <h2 className="text-2xl md:text-3xl font-bold mt-2 mb-10">
          Selected Work
        </h2>

        <div className="grid md:grid-cols-2 gap-5">
          {projects.map((p, i) => (
            <div
              key={p.title}
              className="card-base p-6 flex flex-col hover:border-[#DC143C] transition-colors group"
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-3">
                <span className="font-mono text-xs text-secondary tracking-widest uppercase">
                  {p.type}
                </span>
                <ArrowUpRight
                  size={15}
                  className="text-neutral-300 dark:text-neutral-700 group-hover:accent group-hover:text-[#DC143C] transition-colors"
                />
              </div>

              {/* Index accent */}
              {/* <div className="font-mono text-5xl font-bold text-neutral-100 dark:text-neutral-900 mb-2 select-none leading-none">
                0{i + 1}
              </div> */}

              <h3 className="text-base font-semibold mb-3 leading-snug">{p.title}</h3>
              <p className="text-sm text-secondary leading-relaxed mb-5 flex-1">{p.description}</p>

              {/* Tech */}
              <div className="flex flex-wrap gap-2 pt-4 border-t border-neutral-200 dark:border-neutral-800">
                {p.tech.map(t => (
                  <span
                    key={t}
                    className="text-xs font-mono px-2 py-0.5 text-[#DC143C] border border-[#DC143C]/30 rounded-sm"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
        {/* More Projects Button */}
        <div className="flex justify-center mt-10">
          <a
            href="https://github.com/Nikesh-dev-06"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 border border-[#DC143C] text-[#DC143C] hover:bg-[#DC143C] hover:text-white transition-all duration-300 rounded-sm text-sm font-medium flex items-center gap-2"
          >
            <Github size={16} />
             More Projects
          </a>
        </div>
      </div>
    </section>
  )
}
