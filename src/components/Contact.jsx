import { SectionLabel } from './About'
import { Mail, Linkedin, Github, Globe } from 'lucide-react'

const contacts = [
  {
    label: 'Email',
    // value: 'nikeshbabu@email.com',
    href: 'mailto:nikes.dev.06@gmail.com',
    Icon: Mail,
  },
  {
    label: 'LinkedIn',
    // value: 'linkedin.com/in/nikeshbabus',
    href: 'https://www.linkedin.com/in/nikesh-babu-s/',
    Icon: Linkedin,
  },
  {
    label: 'GitHub',
    // value: 'github.com/nikeshbabus',
    href: 'https://github.com/Nikesh-dev-06',
    Icon: Github,
  },
  // {
  //   label: 'Portfolio',
  //   value: 'nikeshbabu.dev',
  //   href: '#',
  //   Icon: Globe,
  // },
]

export default function Contact() {
  return (
    <section id="contact" className="section-pad">
      <div className="max-w-6xl mx-auto">
        <SectionLabel>Contact</SectionLabel>
        <div className="grid md:grid-cols-2 gap-12 mt-10 items-start">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold mb-4 leading-snug">
              Let's build something{' '}
              <span className="accent">intelligent.</span>
            </h2>
            <p className="text-secondary text-base leading-relaxed max-w-sm">
              Open to internships, research collaborations, and embedded
              systems or Edge AI opportunities.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {contacts.map(({ label, value, href, Icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel="noreferrer"
                className="card-base p-5 hover:border-[#DC143C] transition-colors group flex flex-col gap-3"
              >
                <Icon size={16} className="text-secondary group-hover:accent group-hover:text-[#DC143C] transition-colors" />
                <div>
                  <p className="font-mono text-xs tracking-widest uppercase text-secondary mb-1">
                    {label}
                  </p>
                  <p className="text-sm font-medium truncate">{value}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
