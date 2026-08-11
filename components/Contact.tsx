"use client";

import {
  ArrowUpRight,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";

const email = "sasirashmika25@gmail.com";
const phone = "+94 754700309";

const github = "https://github.com/Sasi3211";

const linkedin =
  "https://www.linkedin.com/in/sasidu-rashmika-8b3b70280/";

function GithubIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-4 w-4"
      aria-hidden="true"
    >
      <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.483 0-.237-.009-1.024-.014-1.856-2.782.605-3.369-1.185-3.369-1.185-.455-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.004.07 1.532 1.031 1.532 1.031.892 1.529 2.341 1.087 2.91.831.091-.646.349-1.087.635-1.337-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.56 9.56 0 0 1 12 6.844a9.6 9.6 0 0 1 2.504.337c1.909-1.294 2.748-1.025 2.748-1.025.546 1.377.202 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.337-.012 2.415-.012 2.744 0 .268.18.579.688.481A10.001 10.001 0 0 0 22 12C22 6.477 17.523 2 12 2Z" />
    </svg>
  );
}

function LinkedinIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-4 w-4"
      aria-hidden="true"
    >
      <path d="M6.94 8.5H3.56V20h3.38V8.5ZM5.25 3A2.05 2.05 0 1 0 5.25 7.1 2.05 2.05 0 0 0 5.25 3ZM20.44 13.41c0-3.47-1.85-5.09-4.32-5.09-1.99 0-2.88 1.09-3.38 1.86V8.5H9.36V20h3.38v-5.69c0-1.5.28-2.95 2.14-2.95 1.83 0 1.86 1.71 1.86 3.05V20h3.38l.32-6.59Z" />
    </svg>
  );
}

export default function Contact() {
  return (
    <section
      id="contact"
      className="border-t border-white/[0.07] bg-[#080d0b] px-6 py-28 lg:px-8 lg:py-36"
    >
      <div className="mx-auto max-w-7xl">

        <div className="grid gap-10 lg:grid-cols-[1fr_360px] lg:items-end">

          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#b9ff6a]">
              09 / Contact
            </p>

            <h2 className="mt-6 max-w-4xl text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Let&apos;s build something
              <span className="text-gray-600"> reliable.</span>
            </h2>

            <p className="mt-8 max-w-2xl text-sm leading-8 text-gray-500">
              I&apos;m open to opportunities in system administration,
              DevOps, infrastructure, cloud and cybersecurity. If you
              have a project, opportunity or technical discussion in
              mind, feel free to get in touch.
            </p>
          </div>

          <div className="border border-[#b9ff6a]/20 bg-[#050908] p-6">

            <div className="flex items-center gap-3">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#b9ff6a] opacity-50" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#b9ff6a]" />
              </span>

              <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#b9ff6a]">
                Open to opportunities
              </span>
            </div>

            <p className="mt-4 text-xs leading-6 text-gray-600">
              Available for technical roles, internships, freelance
              projects and collaborative opportunities.
            </p>

          </div>
        </div>

        <div className="mt-16 grid gap-px bg-white/[0.08] md:grid-cols-2 lg:grid-cols-4">

          {/* EMAIL */}

          <a
            href={"mailto:" + email}
            className="group bg-[#050908] p-7 transition hover:bg-[#0b130f]"
          >
            <Mail
              size={20}
              strokeWidth={1.4}
              className="text-[#b9ff6a]"
            />

            <p className="mt-8 font-mono text-[9px] uppercase tracking-[0.18em] text-gray-700">
              Email
            </p>

            <p className="mt-3 break-all text-sm text-gray-400 transition group-hover:text-[#b9ff6a]">
              {email}
            </p>
          </a>

          {/* PHONE */}

          <a
            href="tel:+94754700309"
            className="group bg-[#050908] p-7 transition hover:bg-[#0b130f]"
          >
            <Phone
              size={20}
              strokeWidth={1.4}
              className="text-[#b9ff6a]"
            />

            <p className="mt-8 font-mono text-[9px] uppercase tracking-[0.18em] text-gray-700">
              Phone
            </p>

            <p className="mt-3 text-sm text-gray-400 transition group-hover:text-[#b9ff6a]">
              {phone}
            </p>
          </a>

          {/* LOCATION */}

          <div className="bg-[#050908] p-7">
            <MapPin
              size={20}
              strokeWidth={1.4}
              className="text-[#b9ff6a]"
            />

            <p className="mt-8 font-mono text-[9px] uppercase tracking-[0.18em] text-gray-700">
              Location
            </p>

            <p className="mt-3 text-sm text-gray-400">
              Nugegoda, Sri Lanka
            </p>
          </div>

          {/* GITHUB */}

          <a
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            className="group bg-[#050908] p-7 transition hover:bg-[#0b130f]"
          >
            <div className="text-[#b9ff6a]">
              <GithubIcon />
            </div>

            <p className="mt-8 font-mono text-[9px] uppercase tracking-[0.18em] text-gray-700">
              GitHub
            </p>

            <p className="mt-3 text-sm text-gray-400 transition group-hover:text-[#b9ff6a]">
              Sasi3211
            </p>
          </a>

        </div>

        {/* SOCIAL */}

        <div className="mt-12 flex flex-col justify-between gap-8 border-t border-white/[0.08] pt-8 sm:flex-row sm:items-center">

          <div>

            <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-gray-700">
              Connect
            </p>

            <div className="mt-4 flex gap-3">

              <a
                href={github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="flex h-10 w-10 items-center justify-center border border-white/[0.08] text-gray-600 transition hover:border-[#b9ff6a]/40 hover:text-[#b9ff6a]"
              >
                <GithubIcon />
              </a>

              <a
                href={linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-10 w-10 items-center justify-center border border-white/[0.08] text-gray-600 transition hover:border-[#b9ff6a]/40 hover:text-[#b9ff6a]"
              >
                <LinkedinIcon />
              </a>

              <a
                href={"mailto:" + email}
                aria-label="Email"
                className="flex h-10 w-10 items-center justify-center border border-white/[0.08] text-gray-600 transition hover:border-[#b9ff6a]/40 hover:text-[#b9ff6a]"
              >
                <Mail size={16} strokeWidth={1.5} />
              </a>

            </div>
          </div>

          <a
            href={"mailto:" + email + "?subject=Portfolio%20Opportunity"}
            className="group flex items-center justify-center gap-3 bg-[#b9ff6a] px-6 py-4 font-mono text-[9px] font-bold uppercase tracking-wider text-[#050908] transition hover:bg-white"
          >
            <Send size={14} />
            Start a Conversation

            <ArrowUpRight
              size={14}
              className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>

        </div>

        {/* FOOTER */}

        <div className="mt-20 flex flex-col justify-between gap-4 border-t border-white/[0.06] pt-6 sm:flex-row">

          <p className="font-mono text-[8px] uppercase tracking-[0.18em] text-gray-700">
            © 2026 Sasidu Rashmika
          </p>

          <p className="font-mono text-[8px] uppercase tracking-[0.18em] text-gray-700">
            Systems · DevOps · Cybersecurity
          </p>

        </div>

      </div>
    </section>
  );
}