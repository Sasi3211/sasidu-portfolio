import {
  GraduationCap,
  Server,
  ShieldCheck,
  Workflow,
} from "lucide-react";

const highlights = [
  {
    icon: Server,
    value: "2025",
    label: "System Engineering",
    description: "Industry experience",
  },
  {
    icon: GraduationCap,
    value: "2026",
    label: "B.I.T. (Hons)",
    description: "Information Technology",
  },
  {
    icon: Workflow,
    value: "DevOps",
    label: "Automation",
    description: "CI/CD & containers",
  },
  {
    icon: ShieldCheck,
    value: "Security",
    label: "Cybersecurity",
    description: "Infrastructure focused",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="border-t border-white/[0.07] bg-[#080d0b] px-6 py-28 lg:px-8 lg:py-36"
    >
      <div className="mx-auto max-w-7xl">

        {/* SECTION HEADER */}

        <div className="flex items-end justify-between gap-8">

          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#b9ff6a]">
              01 / About
            </p>

            <h2 className="mt-6 max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Infrastructure is not just about servers.
              <span className="text-gray-500">
                {" "}
                It&apos;s about reliability.
              </span>
            </h2>
          </div>

          <span className="hidden font-mono text-xs text-gray-700 md:block">
            / PROFILE
          </span>

        </div>

        {/* CONTENT */}

        <div className="mt-20 grid gap-16 lg:grid-cols-[1.1fr_0.9fr]">

          <div>

            <p className="text-lg leading-9 text-gray-300">
              I am a Bachelor of Information Technology (Hons)
              graduate from Saegis Campus with practical experience
              in system engineering, Linux administration,
              infrastructure monitoring, DevOps and cybersecurity.
            </p>

            <p className="mt-7 leading-8 text-gray-500">
              During my internship at CloudVito Pvt Ltd, I worked
              across development, staging and production environments.
              My responsibilities included supporting Linux servers,
              maintaining DSpace repositories, monitoring infrastructure
              and working with Docker and Proxmox VE.
            </p>

            <p className="mt-7 leading-8 text-gray-500">
              I am particularly interested in building reliable,
              observable and secure infrastructure while continuously
              improving deployment workflows through automation and
              modern DevOps practices.
            </p>

            {/* FOCUS */}

            <div className="mt-12 border-l border-[#b9ff6a]/40 pl-6">

              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#b9ff6a]">
                Current Focus
              </p>

              <p className="mt-3 text-sm leading-7 text-gray-400">
                Linux administration · Cloud infrastructure ·
                CI/CD automation · Kubernetes · Monitoring ·
                Cybersecurity
              </p>

            </div>

          </div>

          {/* HIGHLIGHTS */}

          <div className="grid grid-cols-2 gap-px bg-white/[0.08]">

            {highlights.map((item) => {

              const Icon = item.icon;

              return (
                <div
                  key={item.label}
                  className="bg-[#080d0b] p-7 transition hover:bg-[#0d1612]"
                >

                  <Icon
                    size={21}
                    strokeWidth={1.5}
                    className="text-[#b9ff6a]"
                  />

                  <p className="mt-10 text-2xl font-bold text-white">
                    {item.value}
                  </p>

                  <p className="mt-2 text-sm font-medium">
                    {item.label}
                  </p>

                  <p className="mt-1 text-xs text-gray-600">
                    {item.description}
                  </p>

                </div>
              );

            })}

          </div>

        </div>

      </div>
    </section>
  );
}