"use client";

import { Menu, X, ArrowUpRight } from "lucide-react";
import { useState } from "react";

const links = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Research", href: "#research" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const closeMenu = () => setOpen(false);

  return (
    <header className="fixed left-0 right-0 top-0 z-50 border-b border-white/[0.07] bg-[#050908]/90 backdrop-blur-xl">

      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-8">

        {/* LOGO */}

        <a
          href="#home"
          onClick={closeMenu}
          className="group flex items-center gap-3"
        >

          <div className="flex h-9 w-9 items-center justify-center border border-[#b9ff6a]/40 font-mono text-xs font-bold text-[#b9ff6a] transition group-hover:border-[#b9ff6a]">
            SR
          </div>

          <div className="hidden sm:block">

            <p className="text-sm font-semibold tracking-wide">
              Sasidu Rashmika
            </p>

            <p className="font-mono text-[8px] uppercase tracking-[0.2em] text-gray-600">
              Systems · DevOps · Security
            </p>

          </div>

        </a>

        {/* DESKTOP NAV */}

        <nav className="hidden items-center gap-7 lg:flex">

          {links.map((link) => (

            <a
              key={link.href}
              href={link.href}
              className="font-mono text-[9px] uppercase tracking-[0.15em] text-gray-500 transition hover:text-[#b9ff6a]"
            >
              {link.label}
            </a>

          ))}

        </nav>

        {/* DESKTOP CTA */}

        <a
          href="#contact"
          className="hidden items-center gap-2 border border-[#b9ff6a]/30 px-4 py-2.5 font-mono text-[9px] uppercase tracking-wider text-[#b9ff6a] transition hover:bg-[#b9ff6a] hover:text-[#050908] lg:flex"
        >
          Let's Connect
          <ArrowUpRight size={13} />
        </a>

        {/* MOBILE MENU BUTTON */}

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
          className="flex h-10 w-10 items-center justify-center border border-white/[0.08] text-gray-400 lg:hidden"
        >
          {open ? <X size={19} /> : <Menu size={19} />}
        </button>

      </div>

      {/* MOBILE MENU */}

      {open && (

        <div className="border-t border-white/[0.07] bg-[#050908] px-6 py-6 lg:hidden">

          <nav className="flex flex-col">

            {links.map((link) => (

              <a
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className="border-b border-white/[0.06] py-4 font-mono text-[10px] uppercase tracking-[0.18em] text-gray-500 transition hover:text-[#b9ff6a]"
              >
                {link.label}
              </a>

            ))}

          </nav>

        </div>

      )}

    </header>
  );
}