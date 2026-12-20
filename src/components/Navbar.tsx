import { useState } from 'react'

export function Navbar() {
  const [logoError, setLogoError] = useState(false)

  return (
    <header className="pointer-events-none fixed top-0 right-0 left-0 z-50 px-6 py-5 sm:px-10 md:px-[7vw] md:py-7">
      <div className="flex items-center justify-between">
        <a
          href="#hero"
          aria-label="Arya Yuda — Home"
          className="pointer-events-auto inline-flex items-center text-[#0A0A0A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0A0A0A]"
        >
          {logoError ? (
            <span className="font-serif text-[1.65rem] font-bold leading-none tracking-[-0.08em] select-none">
              AY
            </span>
          ) : (
            <img
              src="/logo hitam.png"
              alt="AY Logo"
              onError={() => setLogoError(true)}
              className="h-7 w-auto object-contain md:h-8"
            />
          )}
        </a>

        <button
          type="button"
          aria-label="Open menu"
          className="pointer-events-auto group flex h-10 w-10 cursor-pointer flex-col items-end justify-center gap-[4.5px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0A0A0A]"
        >
          <span className="block h-[1.5px] w-6 bg-[#0A0A0A] transition-transform duration-300 ease-out group-hover:-translate-x-0.5" />
          <span className="block h-[1.5px] w-6 bg-[#0A0A0A] transition-all duration-300 ease-out group-hover:w-4" />
          <span className="block h-[1.5px] w-6 bg-[#0A0A0A] transition-transform duration-300 ease-out group-hover:-translate-x-0.5" />
        </button>
      </div>
    </header>
  )
}
