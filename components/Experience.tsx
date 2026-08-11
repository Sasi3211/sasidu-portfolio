import {
  Activity,
  CalendarDays,
  CheckCircle2,
  Cloud,
  Container,
  Database,
  Server,
  ShieldCheck,
} from "lucide-react";

const responsibilities = [
  "Managed development, staging and production environments, maintaining service availability and consistency.",
  "Deployed and maintained DSpace repositories with user, group and access-control management.",
  "Monitored, analyzed and troubleshooted servers using Graylog, Kibana and PRTG.",
  "Supported Linux server administration and application services.",
  "Worked with Proxmox VE and Docker for virtualization and containerized environments.",
  "Investigated infrastructure and application issues and supported reliable service operations.",
];

const technologies = [
  "Linux",
  "Proxmox VE",
  "Docker",
  "DSpace",
  "Graylog",
  "Kibana",
  "PRTG",
  "Server Administration",
  "Access Control",
  "Infrastructure Monitoring",
];

const environment = [
  {
    title: "Development",
    description: "Supported development environments and application services.",
    icon: CodeEnvironment,
  },
  {
    title: "Staging",
    description: "Maintained staging environments for testing and validation.",
    icon: Activity,
  },
  {
    title: "Production",
    description: "Supported production infrastructure and service availability.",
    icon: Server,
  },
];

function CodeEnvironment({
  size = 20,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="m8 9-3 3 3 3" />
      <path d="m16 9 3 3-3 3" />
      <path d="m14 5-4 14" />
    </svg>
  );
}

export default function Experience() {
  return (
    <section
      id="experience"
      className="border-t border-white/[0.07] bg-[#050908] px-6 py-28 lg:px-8 lg:py-36"
    >
      <div className="mx-auto max-w-7xl">

        {/* HEADER */}

        <div className="flex items-end justify-between gap-8">

          <div>

            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#b9ff6a]">
              02 / Experience
            </p>

            <h2 className="mt-6 max-w-4xl text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Building reliable
              <span className="text-gray-600">
                {" "}
                infrastructure.
              </span>
            </h2>

          </div>

          <span className="hidden font-mono text-xs text-gray-700 md:block">
            / PROFESSIONAL
          </span>

        </div>

        {/* EXPERIENCE CARD */}

        <div className="mt-20 border border-white/[0.08] bg-[#080d0b]">

          {/* TOP BAR */}

          <div className="flex flex-col justify-between gap-6 border-b border-white/[0.08] p-7 sm:flex-row sm:items-center sm:p-9">

            <div>

              <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#b9ff6a]">
                Intern System Engineer
              </p>

              <h3 className="mt-3 text-2xl font-bold sm:text-3xl">
                CloudVito Pvt Ltd
              </h3>

            </div>

            <div className="flex items-center gap-2 border border-white/[0.08] px-4 py-3">

              <CalendarDays
                size={15}
                strokeWidth={1.4}
                className="text-[#b9ff6a]"
              />

              <span className="font-mono text-[9px] uppercase tracking-wider text-gray-500">
                Apr 2025 — Dec 2025
              </span>

            </div>

          </div>

          {/* BODY */}

          <div className="grid lg:grid-cols-[1fr_320px]">

            {/* RESPONSIBILITIES */}

            <div className="p-7 sm:p-10 lg:p-12">

              <div className="flex items-center gap-3">

                <CheckCircle2
                  size={18}
                  strokeWidth={1.4}
                  className="text-[#b9ff6a]"
                />

                <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-gray-600">
                  Key Responsibilities
                </p>

              </div>

              <div className="mt-8 space-y-5">

                {responsibilities.map((responsibility, index) => (

                  <div
                    key={index}
                    className="flex items-start gap-4"
                  >

                    <span className="mt-1 font-mono text-[9px] text-[#b9ff6a]/50">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <p className="text-sm leading-7 text-gray-500">
                      {responsibility}
                    </p>

                  </div>

                ))}

              </div>

            </div>

            {/* STACK */}

            <div className="border-t border-white/[0.08] bg-[#050908] lg:border-l lg:border-t-0">

              <div className="p-7 sm:p-9">

                <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-gray-600">
                  Infrastructure Stack
                </p>

                <div className="mt-7 flex flex-wrap gap-2">

                  {technologies.map((technology) => (

                    <span
                      key={technology}
                      className="border border-white/[0.08] px-3 py-2 font-mono text-[9px] text-gray-500 transition hover:border-[#b9ff6a]/40 hover:text-[#b9ff6a]"
                    >
                      {technology}
                    </span>

                  ))}

                </div>

              </div>

              <div className="border-t border-white/[0.08] p-7 sm:p-9">

                <div className="flex items-center gap-3">

                  <Cloud
                    size={17}
                    strokeWidth={1.4}
                    className="text-[#b9ff6a]"
                  />

                  <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-gray-600">
                    Core Focus
                  </p>

                </div>

                <p className="mt-4 text-sm leading-7 text-gray-500">
                  Infrastructure operations, Linux administration,
                  monitoring, application services and environment
                  management.
                </p>

              </div>

            </div>

          </div>

        </div>

        {/* ENVIRONMENT FLOW */}

        <div className="mt-16">

          <div className="flex items-center gap-3">

            <Container
              size={18}
              strokeWidth={1.4}
              className="text-[#b9ff6a]"
            />

            <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-gray-600">
              Environment Management
            </p>

          </div>

          <div className="mt-7 grid gap-px bg-white/[0.08] md:grid-cols-3">

            {environment.map((item) => {

              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="bg-[#080d0b] p-7 transition hover:bg-[#0d1612]"
                >

                  <Icon
                    size={21}
                    strokeWidth={1.4}
                    className="text-[#b9ff6a]"
                  />

                  <h4 className="mt-7 text-base font-semibold">
                    {item.title}
                  </h4>

                  <p className="mt-3 text-xs leading-6 text-gray-600">
                    {item.description}
                  </p>

                </div>
              );

            })}

          </div>

        </div>

        {/* PROFESSIONAL SUMMARY */}

        <div className="mt-12 border-l border-[#b9ff6a]/30 pl-5">

          <p className="max-w-4xl text-xs leading-6 text-gray-600">
            This experience provided practical exposure to real-world
            infrastructure operations, production environments,
            Linux administration, monitoring and application
            service management.
          </p>

        </div>

      </div>
    </section>
  );
}