import {
  Award,
  BookOpen,
  Cloud,
  Code2,
  Database,
  Network,
  ShieldCheck,
  Server,
} from "lucide-react";

const certifications = [
  {
    title: "Cloud Essentials",
    provider: "AWS Skill Builder",
    category: "Cloud",
    icon: Cloud,
  },
  {
    title: "Endpoint Security",
    provider: "Cisco Networking Academy",
    category: "Cybersecurity",
    icon: ShieldCheck,
  },
  {
    title: "Networking Devices and Initial Configuration",
    provider: "Cisco Networking Academy",
    category: "Networking",
    icon: Network,
  },
  {
    title: "Networking Basics",
    provider: "Cisco Networking Academy",
    category: "Networking",
    icon: Network,
  },
  {
    title: "Linux Essentials",
    provider: "Cisco Networking Academy",
    category: "Linux",
    icon: TerminalIcon,
  },
  {
    title: "Cyber Security Course",
    provider: "Extraordinary Thinkers (PVT) LTD",
    category: "Cybersecurity",
    icon: ShieldCheck,
  },
  {
    title: "Python for Beginners",
    provider: "University of Moratuwa",
    category: "Programming",
    icon: Code2,
  },
  {
    title: "Cybersecurity Engineering",
    provider: "ISC2",
    category: "Cybersecurity",
    icon: ShieldCheck,
  },
  {
    title: "System Administration Professional Certificate",
    provider: "Professional Training",
    category: "System Administration",
    icon: Server,
  },
  {
    title: "Ethical Hacking: Hack Linux Systems",
    provider: "Coursera",
    category: "Cybersecurity",
    icon: ShieldCheck,
  },
  {
    title: "Master Microsoft Hyper-V Virtualization",
    provider: "Udemy",
    category: "Virtualization",
    icon: Server,
  },
  {
    title: "Data Analysis using Analytic Functions",
    provider: "SQL / SQL Server / SSMS",
    category: "Data",
    icon: Database,
  },
  {
    title: "Web 3.0, Blockchain & Smart Contracts",
    provider: "Professional Training",
    category: "Blockchain",
    icon: Code2,
  },
  {
    title: "Hackers vs Websites",
    provider: "Cybersecurity Training",
    category: "Security",
    icon: ShieldCheck,
  },
  {
    title: "Linode: Foundations of Web Server Security",
    provider: "Linode",
    category: "Server Security",
    icon: Server,
  },
  {
    title: "Continuous Integration & Continuous Delivery",
    provider: "DevOps Training",
    category: "DevOps",
    icon: Cloud,
  },
  {
    title: "Cybersecurity Mesh Architecture (CSMA)",
    provider: "Cybersecurity Training",
    category: "Cybersecurity",
    icon: ShieldCheck,
  },
  {
    title: "Ethical Hacker Training Program",
    provider: "Professional Training",
    category: "Ethical Hacking",
    icon: ShieldCheck,
  },
];

function TerminalIcon(props: { size?: number; className?: string }) {
  return (
    <svg
      width={props.size ?? 20}
      height={props.size ?? 20}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={props.className}
    >
      <path d="m4 17 6-5-6-5" />
      <path d="M12 19h8" />
    </svg>
  );
}

export default function Certifications() {
  return (
    <section
      id="certifications"
      className="border-t border-white/[0.07] bg-[#050908] px-6 py-28 lg:px-8 lg:py-36"
    >
      <div className="mx-auto max-w-7xl">

        {/* HEADER */}

        <div className="flex items-end justify-between gap-8">

          <div>

            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#b9ff6a]">
              06 / Certifications
            </p>

            <h2 className="mt-6 max-w-4xl text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Continuous learning,
              <span className="text-gray-600">
                {" "}
                continuous improvement.
              </span>
            </h2>

          </div>

          <Award
            size={28}
            strokeWidth={1}
            className="hidden text-[#b9ff6a]/50 md:block"
          />

        </div>

        {/* INTRO */}

        <p className="mt-8 max-w-3xl text-sm leading-8 text-gray-500">
          Alongside my academic studies and professional experience,
          I continuously develop my skills through industry-oriented
          certifications and technical training across cloud,
          cybersecurity, networking, Linux, DevOps and system
          administration.
        </p>

        {/* CERTIFICATION GRID */}

        <div className="mt-16 grid gap-px bg-white/[0.08] sm:grid-cols-2 lg:grid-cols-3">

          {certifications.map((cert, index) => {

            const Icon = cert.icon;

            return (
              <article
                key={`${cert.title}-${index}`}
                className="group bg-[#050908] p-7 transition duration-300 hover:bg-[#0a110e]"
              >

                <div className="flex items-start justify-between">

                  <div className="flex h-11 w-11 items-center justify-center border border-white/[0.08] text-[#b9ff6a] transition group-hover:border-[#b9ff6a]/40">
                    <Icon
                      size={19}
                      strokeWidth={1.4}
                    />
                  </div>

                  <span className="font-mono text-[8px] text-gray-700">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                </div>

                <div className="mt-8">

                  <span className="font-mono text-[8px] uppercase tracking-[0.18em] text-[#b9ff6a]">
                    {cert.category}
                  </span>

                  <h3 className="mt-3 text-sm font-semibold leading-6 text-gray-200">
                    {cert.title}
                  </h3>

                  <p className="mt-3 text-xs leading-5 text-gray-600">
                    {cert.provider}
                  </p>

                </div>

                <div className="mt-7 h-px w-8 bg-white/[0.1] transition-all group-hover:w-16 group-hover:bg-[#b9ff6a]/50" />

              </article>
            );

          })}

        </div>

        {/* LEARNING AREAS */}

        <div className="mt-16 border border-white/[0.08] bg-[#080d0b] p-7 sm:p-10">

          <div className="flex items-start gap-4">

            <BookOpen
              size={21}
              strokeWidth={1.4}
              className="mt-1 text-[#b9ff6a]"
            />

            <div>

              <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-gray-600">
                Current Learning Direction
              </p>

              <h3 className="mt-3 text-xl font-semibold">
                Building deeper expertise in infrastructure
                & security
              </h3>

            </div>

          </div>

          <div className="mt-8 flex flex-wrap gap-2">

            {[
              "DevOps Engineering",
              "Kubernetes",
              "Cloud Infrastructure",
              "Linux Administration",
              "Cybersecurity",
              "Network Security",
              "System Administration",
              "CI/CD Automation",
              "Cloud Security",
            ].map((item) => (

              <span
                key={item}
                className="border border-white/[0.08] px-4 py-2.5 font-mono text-[9px] text-gray-500 transition hover:border-[#b9ff6a]/40 hover:text-[#b9ff6a]"
              >
                {item}
              </span>

            ))}

          </div>

        </div>

      </div>
    </section>
  );
}