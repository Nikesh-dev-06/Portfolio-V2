import { X, Download } from 'lucide-react'

export default function ResumeModal({ open, onClose }) {
  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white dark:bg-[#0A0A0A] rounded-sm w-full max-w-5xl h-[90vh] relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 text-secondary hover:text-[#DC143C]"
        >
          <X size={20} />
        </button>

        {/* Resume Preview */}
        <iframe
          src="/resume.pdf"
          title="Resume"
          className="w-full h-[calc(90vh-70px)] rounded-t-sm"
        />

        {/* Download Button */}
        <div className="h-[70px] flex items-center justify-center border-t border-neutral-200 dark:border-neutral-800">
          <a
            href="/resume.pdf"
            download
            className="px-5 py-2.5 bg-[#DC143C] hover:bg-[#B01030] text-white rounded-sm text-sm flex items-center gap-2 transition-colors"
          >
            <Download size={14} />
            Download Resume
          </a>
        </div>
      </div>
    </div>
  )
}