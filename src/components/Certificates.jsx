import { useState } from 'react'
import { certificates } from '../data/certificates'
import CertificateModal from './CertificateModal'

export default function Certificates() {
  const [selected, setSelected] = useState(null)

  return (
    <section id="certificates" className="section-pad">
      <div className="max-w-6xl mx-auto">

        <h2 className="text-3xl font-bold mb-10">
          Certifications & Awards
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">

          {certificates.map(cert => (
            <button
              key={cert.title}
              onClick={() => setSelected(cert)}
              className="card-base p-3 text-left hover:border-[#DC143C] transition-colors"
            >
              <img
                src={cert.image}
                alt={cert.title}
                className="h-32 w-full object-cover rounded mb-3"
              />

              <h3 className="font-semibold">
                {cert.title}
              </h3>

              <p className="text-sm text-secondary">
                {cert.issuer}
              </p>
            </button>
          ))}

        </div>

        <CertificateModal
          certificate={selected}
          onClose={() => setSelected(null)}
        />

      </div>
    </section>
  )
}