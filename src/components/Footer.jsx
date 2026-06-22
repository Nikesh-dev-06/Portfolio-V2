export default function Footer() {
  return (
    <footer className="border-t border-neutral-200 dark:border-neutral-800 px-6 py-8">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center">
        <span className="font-mono text-xs text-secondary tracking-widest uppercase">
         © 2026 Nikesh Babu S. All rights reserved. 
        </span>
        {/* <span className="font-mono text-xs text-secondary">
          All Rights Reserved
        </span> */}
        {/* <span className="font-mono text-xs text-secondary">
          © {new Date().getFullYear()}
        </span> */}
      </div>
    </footer>
  )
}
