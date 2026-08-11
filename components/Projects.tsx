import {
  ArrowUpRight,
  Boxes,
  Code2,
  Cpu,
  GitBranch,
  ShieldCheck,
  Terminal,
} from "lucide-react";

const projects = [
  {
    number: "01",
    type: "DEVOPS / CLOUD",
    title: "End-to-End CI/CD Pipeline",
    subtitle: "Kubernetes Deployment Automation",
    description:
      "Designed an automated CI/CD workflow for building, testing, scanning, packaging and deploying containerized applications to Kubernetes.",
    technologies: [
      "Jenkins",
      "Docker",
      "Kubernetes",
      "Maven",
      "SonarQube",
      "Trivy",
      "Nexus",
    ],
    icon: Boxes,
    featured: true,
    github: "https://github.com/Sasi3211",
  },
  {
    number: "02",
    type: "LINUX / SYSTEM ADMINISTRATION",
    title: "System Monitoring Script",
    subtitle: "Bash-based Infrastructure Monitoring",
    description:
      "Developed Bash scripts to monitor CPU usage, memory consumption, disk space and system uptime, with automated CSV and text reporting.",
    technologies: [
      "Bash",
      "Linux",
      "Cron",
      "CSV",
      "System Monitoring",
    ],
    icon: Terminal,
    featured: false,
    github: "https://github.com/Sasi3211",
  },
  {
    number: "03",
    type: "CYBERSECURITY / AI",
    title: "AutoIDS-XAI",
    subtitle: "Explainable Zero-Day Intrusion Detection",
    description:
      "An Autoencoder-based network anomaly detection research project combining reconstruction-error analysis with Explainable AI to identify and interpret suspicious network traffic.",
    technologies: [
      "Python",
      "TensorFlow",
      "Keras",
      "SHAP",
      "NSL-KDD",
      "Anomaly Detection",
    ],
    icon: ShieldCheck,
    featured: true,
    github: "https://github.com/Sasi3211",
  },
  {
    number: "04",
    type: "SOFTWARE DEVELOPMENT",
    title: "Café Management System",
    subtitle: "Business Management Application",
    description:
      "Developed a management solution covering order processing, billing, inventory and staff-related operations.",
    technologies: [
      "C#",
      "Visual Studio",
      "SQL Server",
      "Database Design",
    ],
    icon: Code2,
    featured: false,
    github: "https://github.com/Sasi3211",
  },
  {
    number: "05",
    type: "WEB / FULL STACK",
    title: "E-Commerce & Web Applications",
    subtitle: "Modern Web Development",
    description:
      "Worked on web-based applications involving frontend interfaces, backend services, databases and user-facing workflows.",
    technologies: [
      "React",
      "JavaScript",
      "HTML",
      "CSS",
      "PHP",
      "PostgreSQL",
    ],
    icon: Cpu,
    featured: false,
    github: "https://github.com/Sasi3211",
  },
  {
    number: "06",
    type: "INFRASTRUCTURE",
    title: "Infrastructure & Server Labs",
    subtitle: "Linux, Virtualization & Monitoring",
    description:
      "Hands-on infrastructure work involving Linux servers, virtualization, container environments, networking and monitoring platforms.",
    technologies: [
      "Ubuntu",
      "Proxmox",
      "Docker",
      "VMware",
      "Graylog",
      "Kibana",
      "PRTG",
    ],
    icon: GitBranch,
    featured: false,
    github: "https://github.com/Sasi3211",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="border-t border-white/[0.07] bg-[#050908] px-6 py-28 lg:px-8 lg:py-36"
    >
      <div className="mx-auto max-w-7xl">

        {/* HEADER */}

        <div className="flex items-end justify-between gap-8">

          <div>

            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#b9ff6a]">
              04 / Selected Work
            </p>

            <h2 className="mt-6 max-w-4xl text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Projects built around
              <span className="text-gray-600">
                {" "}
                real problems.
              </span>
            </h2>

          </div>

          <a
            href="https://github.com/Sasi3211"
            target="_blank"
            rel="noreferrer"
            className="hidden items-center gap-2 border border-white/[0.1] px-4 py-3 font-mono text-[9px] uppercase tracking-[0.15em] text-gray-500 transition hover:border-[#b9ff6a]/40 hover:text-[#b9ff6a] sm:flex"
          >
            View GitHub
            <ArrowUpRight size={14} />
          </a>

        </div>

        {/* PROJECTS */}

        <div className="mt-20 space-y-px bg-white/[0.08]">

          {projects.map((project) => {

            const Icon = project.icon;

            return (
              <article
                key={project.number}
                className={`group relative overflow-hidden bg-[#050908] transition duration-300 hover:bg-[#09110d] ${
                  project.featured ? "lg:p-1" : ""
                }`}
              >

                <div className="grid lg:grid-cols-[100px_1fr_330px]">

                  {/* NUMBER */}

                  <div className="hidden border-r border-white/[0.07] p-8 lg:block">

                    <span className="font-mono text-xs text-gray-700">
                      {project.number}
                    </span>

                  </div>

                  {/* MAIN */}

                  <div className="p-7 sm:p-10">

                    <div className="flex items-start gap-5">

                      <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-[#b9ff6a]/20 text-[#b9ff6a] transition group-hover:border-[#b9ff6a]/50 group-hover:bg-[#b9ff6a]/5">

                        <Icon
                          size={21}
                          strokeWidth={1.5}
                        />

                      </div>

                      <div>

                        <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#b9ff6a]">
                          {project.type}
                        </p>

                        <h3 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
                          {project.title}
                        </h3>

                        <p className="mt-1 text-sm text-gray-600">
                          {project.subtitle}
                        </p>

                      </div>

                    </div>

                    <p className="mt-8 max-w-2xl text-sm leading-7 text-gray-500">
                      {project.description}
                    </p>

                    <div className="mt-7 flex flex-wrap gap-2">

                      {project.technologies.map((technology) => (

                        <span
                          key={technology}
                          className="border border-white/[0.08] px-3 py-2 font-mono text-[9px] text-gray-600 transition group-hover:border-white/[0.12] group-hover:text-gray-400"
                        >
                          {technology}
                        </span>

                      ))}

                    </div>

                  </div>

                  {/* PROJECT VISUAL */}

                  <div className="relative min-h-[230px] overflow-hidden border-t border-white/[0.07] bg-[#080f0c] lg:border-l lg:border-t-0">

                    {/* IMAGE PLACEHOLDER */}

                    <div className="absolute inset-0 opacity-20 [background-image:linear-gradient(rgba(185,255,106,0.25)_1px,transparent_1px),linear-gradient(90deg,rgba(185,255,106,0.25)_1px,transparent_1px)] [background-size:35px_35px]" />

                    <div className="relative flex h-full flex-col items-center justify-center">

                      <div className="flex h-16 w-16 items-center justify-center border border-[#b9ff6a]/20 text-[#b9ff6a]">

                        <Icon
                          size={27}
                          strokeWidth={1.2}
                        />

                      </div>

                      <p className="mt-5 font-mono text-[9px] uppercase tracking-[0.2em] text-gray-700">
                        Project Visual
                      </p>

                      <p className="mt-2 text-[10px] text-gray-700">
                        Screenshot will be added
                      </p>

                    </div>

                    {/* GITHUB */}

                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="absolute bottom-5 right-5 flex items-center gap-2 border border-white/[0.1] bg-black/50 px-3 py-2 font-mono text-[9px] uppercase tracking-wider text-gray-500 backdrop-blur transition hover:border-[#b9ff6a]/40 hover:text-[#b9ff6a]"
                    >
                      GitHub
                      <ArrowUpRight size={13} />
                    </a>

                  </div>

                </div>

              </article>
            );

          })}

        </div>

        {/* BOTTOM CTA */}

        <div className="mt-12 flex flex-col items-start justify-between gap-6 border border-white/[0.07] p-7 sm:flex-row sm:items-center sm:p-8">

          <div>

            <p className="text-sm font-semibold">
              More projects are available on GitHub.
            </p>

            <p className="mt-2 text-xs text-gray-600">
              Explore repositories, experiments and ongoing technical work.
            </p>

          </div>

          <a
            href="https://github.com/Sasi3211"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 bg-[#b9ff6a] px-5 py-3 text-xs font-bold text-black transition hover:bg-[#d4ff9e]"
          >
            Explore GitHub
            <ArrowUpRight size={15} />
          </a>

        </div>

      </div>
    </section>
  );
}