// src/components/CertificateModal.jsx

import { X } from 'lucide-react'

export default function CertificateModal({
  certificate,
  onClose
}) {
  if (!certificate) return null

  return (
    <div
      className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="relative max-w-5xl w-full"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute -top-12 right-0 text-white"
        >
          <X size={24} />
        </button>

        <img
          src={certificate.image}
          alt={certificate.title}
          className="w-full rounded-lg"
        />
      </div>
    </div>
  )
}