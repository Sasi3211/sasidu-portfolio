import {
  Activity,
  Cloud,
  Code2,
  Container,
  Database,
  Network,
  Server,
  ShieldCheck,
  Terminal,
} from "lucide-react";

const skillGroups = [
  {
    icon: Server,
    title: "Systems & Linux",
    description: "Server administration, troubleshooting and infrastructure operations",
    skills: [
      ["Ubuntu", 90],
      ["Rocky Linux", 82],
      ["AlmaLinux", 82],
      ["Windows Server", 78],
      ["Bash", 88],
    ],
  },
  {
    icon: Container,
    title: "DevOps & Containers",
    description: "Automation, containerization and deployment workflows",
    skills: [
      ["Docker", 88],
      ["Jenkins", 84],
      ["Kubernetes", 78],
      ["Portainer", 80],
      ["CI/CD", 84],
    ],
  },
  {
    icon: Cloud,
    title: "Cloud & Virtualization",
    description: "Cloud platforms and virtual infrastructure management",
    skills: [
      ["AWS", 76],
      ["Proxmox VE", 86],
      ["VMware", 78],
      ["VirtualBox", 86],
      ["Hyper-V", 72],
    ],
  },
  {
    icon: Activity,
    title: "Monitoring & Observability",
    description: "Infrastructure monitoring, logging and operational visibility",
    skills: [
      ["Graylog", 84],
      ["Kibana", 80],
      ["PRTG", 82],
      ["Log Analysis", 84],
      ["Troubleshooting", 90],
    ],
  },
  {
    icon: Network,
    title: "Networking",
    description: "Core networking concepts and infrastructure connectivity",
    skills: [
      ["TCP/IP", 88],
      ["DNS", 84],
      ["LAN / WAN", 86],
      ["Network Troubleshooting", 84],
      ["Network Security", 78],
    ],
  },
  {
    icon: ShieldCheck,
    title: "Cybersecurity",
    description: "Security fundamentals, threat awareness and defensive practices",
    skills: [
      ["Endpoint Security", 82],
      ["Ethical Hacking", 72],
      ["Security Monitoring", 78],
      ["Vulnerability Scanning", 76],
      ["Intrusion Detection", 80],
    ],
  },
  {
    icon: Code2,
    title: "Programming & Automation",
    description: "Scripting and programming for automation and application development",
    skills: [
      ["Bash", 88],
      ["Python", 78],
      ["Java", 72],
      ["SQL", 76],
      ["Automation", 84],
    ],
  },
  {
    icon: Database,
    title: "Data & Platforms",
    description: "Database technologies and application platforms",
    skills: [
      ["SQL Server", 76],
      ["PostgreSQL", 74],
      ["DSpace", 84],
      ["Maven", 72],
      ["Nexus Repository", 72],
    ],
  },
];

const technologies = [
  "Linux",
  "Ubuntu",
  "Rocky Linux",
  "AlmaLinux",
  "Windows",
  "AWS",
  "Docker",
  "Kubernetes",
  "Jenkins",
  "Proxmox VE",
  "VMware",
  "VirtualBox",
  "Hyper-V",
  "Graylog",
  "Kibana",
  "PRTG",
  "Bash",
  "Python",
  "Java",
  "SQL",
  "Git",
  "Maven",
  "SonarQube",
  "Trivy",
  "Nexus Repository",
  "OWASP Dependency-Check",
  "DSpace",
  "TCP/IP",
  "DNS",
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="border-t border-white/[0.07] bg-[#080d0b] px-6 py-28 lg:px-8 lg:py-36"
    >
      <div className="mx-auto max-w-7xl">

        {/* HEADER */}

        <div className="flex items-end justify-between gap-8">

          <div>

            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#b9ff6a]">
              03 / Technical Arsenal
            </p>

            <h2 className="mt-6 max-w-4xl text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Tools I use to build,
              <span className="text-gray-600">
                {" "}
                deploy & secure.
              </span>
            </h2>

          </div>

          <span className="hidden font-mono text-xs text-gray-700 md:block">
            / STACK
          </span>

        </div>

        {/* INTRO */}

        <div className="mt-8 max-w-3xl">

          <p className="leading-8 text-gray-500">
            My technical skill set combines system administration,
            DevOps automation, cloud infrastructure, networking,
            monitoring and cybersecurity. I focus on practical
            infrastructure solutions that are reliable, observable
            and maintainable.
          </p>

        </div>

        {/* SKILL GROUPS */}

        <div className="mt-16 grid gap-px bg-white/[0.08] md:grid-cols-2">

          {skillGroups.map((group) => {

            const Icon = group.icon;

            return (
              <div
                key={group.title}
                className="group bg-[#080d0b] p-7 transition hover:bg-[#0c1411] sm:p-9"
              >

                {/* TITLE */}

                <div className="flex items-start justify-between gap-5">

                  <div className="flex items-center gap-4">

                    <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-[#b9ff6a]/20 text-[#b9ff6a] transition group-hover:border-[#b9ff6a]/50">
                      <Icon size={20} strokeWidth={1.5} />
                    </div>

                    <div>

                      <h3 className="text-base font-semibold text-white">
                        {group.title}
                      </h3>

                      <p className="mt-1 max-w-sm text-xs leading-5 text-gray-600">
                        {group.description}
                      </p>

                    </div>

                  </div>

                </div>

                {/* SKILLS */}

                <div className="mt-9 space-y-5">

                  {group.skills.map(([name, level]) => (

                    <div key={name}>

                      <div className="mb-2 flex items-center justify-between">

                        <span className="font-mono text-[10px] uppercase tracking-wider text-gray-400">
                          {name}
                        </span>

                        <span className="font-mono text-[9px] text-gray-700">
                          {level}%
                        </span>

                      </div>

                      <div className="h-[2px] w-full bg-white/[0.07]">

                        <div
                          className="h-full bg-[#b9ff6a]"
                          style={{
                            width: `${level}%`,
                          }}
                        />

                      </div>

                    </div>

                  ))}

                </div>

              </div>
            );

          })}

        </div>

        {/* TECHNOLOGY CLOUD */}

        <div className="mt-16 border border-white/[0.08] p-7 sm:p-10">

          <div className="flex items-center gap-4">

            <Terminal
              size={20}
              strokeWidth={1.5}
              className="text-[#b9ff6a]"
            />

            <div>

              <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-gray-600">
                Technology Matrix
              </p>

              <h3 className="mt-2 text-xl font-semibold">
                Technologies & Tools
              </h3>

            </div>

          </div>

          <div className="mt-8 flex flex-wrap gap-2">

            {technologies.map((technology) => (

              <span
                key={technology}
                className="border border-white/[0.08] px-3 py-2 font-mono text-[9px] text-gray-500 transition hover:border-[#b9ff6a]/40 hover:bg-[#b9ff6a]/5 hover:text-[#b9ff6a]"
              >
                {technology}
              </span>

            ))}

          </div>

        </div>

        {/* DEVOPS PIPELINE */}

        <div className="mt-16 border border-[#b9ff6a]/10 bg-[#0a110e] p-7 sm:p-10">

          <div className="flex items-center justify-between">

            <div>

              <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#b9ff6a]">
                Workflow
              </p>

              <h3 className="mt-3 text-2xl font-bold">
                DevOps Delivery Pipeline
              </h3>

            </div>

            <span className="hidden font-mono text-[9px] text-gray-700 sm:block">
              AUTOMATION
            </span>

          </div>

          <div className="mt-10 flex flex-wrap items-center gap-2">

            {[
              "Git",
              "Maven",
              "SonarQube",
              "OWASP",
              "Docker",
              "Trivy",
              "Nexus",
              "Kubernetes",
            ].map((item, index, array) => (

              <div
                key={item}
                className="flex items-center gap-2"
              >

                <div className="border border-white/[0.08] bg-[#080d0b] px-4 py-3 font-mono text-[9px] text-gray-400 transition hover:border-[#b9ff6a]/40 hover:text-[#b9ff6a]">
                  {item}
                </div>

                {index < array.length - 1 && (
                  <span className="text-[#b9ff6a]/50">
                    →
                  </span>
                )}

              </div>

            ))}

          </div>

        </div>

      </div>
    </section>
  );
}