import Image from "next/image";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden px-6 pt-24 lg:px-8"
    >
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      {/* Background glow */}
      <div className="absolute -right-40 top-40 h-96 w-96 rounded-full bg-[#b9ff6a]/5 blur-3xl" />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-16 py-20 lg:grid-cols-[1.2fr_0.8fr]">

        {/* LEFT CONTENT */}
        <div>
          {/* Small heading */}
          <div className="mb-8 flex items-center gap-3">
            <span className="h-px w-10 bg-[#b9ff6a]" />

            <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#b9ff6a]">
              System Engineer · DevOps · Cybersecurity
            </span>
          </div>

          {/* Main heading */}
          <h1 className="text-[clamp(4rem,10vw,9rem)] font-black leading-[0.8] tracking-[-0.07em]">
            SASIDU
            <br />

            <span className="text-[#b9ff6a]">
              RASHMIKA
            </span>
          </h1>

          {/* Description */}
          <p className="mt-10 max-w-2xl text-lg leading-8 text-gray-400">
            Building reliable infrastructure, automated delivery pipelines
            and secure IT environments through Linux, cloud technologies,
            DevOps and cybersecurity.
          </p>

          {/* Buttons */}
          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="flex items-center gap-2 bg-[#b9ff6a] px-6 py-3 text-sm font-bold text-black transition hover:bg-[#d4ff9e]"
            >
              Explore Projects
              <ArrowUpRight size={17} />
            </a>

            <a
              href="mailto:sasirashmika25@gmail.com"
              className="flex items-center gap-2 border border-white/15 px-6 py-3 text-sm font-medium text-white transition hover:border-[#b9ff6a] hover:text-[#b9ff6a]"
            >
              Contact Me
              <Mail size={17} />
            </a>
          </div>

          {/* Location */}
          <div className="mt-8 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.15em] text-gray-600">
            <MapPin size={14} />
            Nugegoda, Sri Lanka
          </div>
        </div>

        {/* RIGHT - PROFESSIONAL PHOTO */}
        <div className="relative mx-auto w-full max-w-md">

          {/* Outer frame */}
          <div className="absolute -inset-4 border border-[#b9ff6a]/10" />

          {/* Photo container */}
          <div className="relative aspect-[4/5] overflow-hidden border border-white/10 bg-[#0b1210]">

            {/* Profile Image */}
            <Image
              src="/images/profile.jpeg"
              alt="Sasidu Rashmika - System Engineer, DevOps and Cybersecurity"
              fill
              priority
              sizes="(max-width: 1024px) 90vw, 400px"
              className="object-cover object-center transition duration-700 hover:scale-105"
            />

            {/* Dark gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

            {/* Available status */}
            <div className="absolute left-5 top-5 flex items-center gap-2 border border-white/10 bg-black/60 px-3 py-2 backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-[#b9ff6a] shadow-[0_0_12px_#b9ff6a]" />

              <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-gray-300">
                Available
              </span>
            </div>

            {/* Bottom information */}
            <div className="absolute bottom-0 left-0 right-0 border-t border-white/10 bg-black/70 p-5 backdrop-blur-md">
              <div className="flex items-center justify-between">

                <div>
                  <p className="text-sm font-semibold text-white">
                    Sasidu Rashmika
                  </p>

                  <p className="mt-1 font-mono text-[9px] uppercase tracking-widest text-gray-500">
                    Infrastructure & Security
                  </p>
                </div>

                <span className="h-2 w-2 rounded-full bg-[#b9ff6a] shadow-[0_0_12px_#b9ff6a]" />
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
