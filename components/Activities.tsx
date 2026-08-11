import {
  CalendarDays,
  Code2,
  Flag,
  Gamepad2,
  Mic2,
  Users,
  Trophy,
} from "lucide-react";

const activities = [
  {
    period: "Nov 2023 — Present",
    role: "Vice Treasurer",
    organization: "ICT Club — Saegis Campus",
    description:
      "Supported ICT Club activities, event coordination, student engagement and organizational responsibilities while developing leadership and teamwork skills.",
    icon: Users,
  },
  {
    period: "Sep 30 — Oct 4, 2024",
    role: "Industry Preparation Workshop",
    organization: "Saegis Campus",
    description:
      "Participated in organizing and coordinating an industry preparation workshop focused on helping students develop professional and career-ready skills.",
    icon: CalendarDays,
  },
  {
    period: "Jan 2024",
    role: "Game Tournament Coordinator",
    organization: "Saegis Campus",
    description:
      "Coordinated and managed a campus gaming tournament, supporting planning, participant coordination and event execution.",
    icon: Gamepad2,
  },
  {
    period: "2023 — 2024",
    role: "PVP Pulse Gaming Tournament",
    organization: "Saegis Campus",
    description:
      "Contributed to the organization and coordination of gaming activities and student engagement initiatives.",
    icon: Trophy,
  },
  {
    period: "Jul 2024",
    role: "Cybersecurity Research",
    organization: "Saegis Undergraduate Research Symposium",
    description:
      "Conducted individual cybersecurity research covering topics including Rootkits, DDoS attacks and the Dark Web, and presented the work at the undergraduate research symposium.",
    icon: Mic2,
  },
];

const hackathons = [
  {
    year: "2023",
    name: "Code Pulse",
    organization: "Saegis Campus",
  },
  {
    year: "2024",
    name: "Code Pulse",
    organization: "Saegis Campus",
  },
];

export default function Activities() {
  return (
    <section
      id="activities"
      className="border-t border-white/[0.07] bg-[#050908] px-6 py-28 lg:px-8 lg:py-36"
    >
      <div className="mx-auto max-w-7xl">

        {/* HEADER */}

        <div className="flex items-end justify-between gap-8">

          <div>

            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#b9ff6a]">
              08 / Leadership & Activities
            </p>

            <h2 className="mt-6 max-w-4xl text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Beyond the code,
              <span className="text-gray-600">
                {" "}
                building people & teams.
              </span>
            </h2>

          </div>

          <Flag
            size={30}
            strokeWidth={1}
            className="hidden text-[#b9ff6a]/40 md:block"
          />

        </div>

        {/* INTRO */}

        <p className="mt-8 max-w-3xl text-sm leading-8 text-gray-500">
          Alongside technical development, I have actively participated
          in student leadership, event coordination, research
          presentations and collaborative technology activities.
        </p>

        {/* ACTIVITY TIMELINE */}

        <div className="mt-16 border border-white/[0.08]">

          {activities.map((activity, index) => {

            const Icon = activity.icon;

            return (
              <article
                key={activity.role}
                className={`group grid bg-[#080d0b] transition hover:bg-[#0b130f] md:grid-cols-[190px_70px_1fr] ${
                  index !== activities.length - 1
                    ? "border-b border-white/[0.08]"
                    : ""
                }`}
              >

                {/* DATE */}

                <div className="p-6 md:p-8">

                  <div className="flex items-center gap-2">

                    <CalendarDays
                      size={13}
                      strokeWidth={1.4}
                      className="text-[#b9ff6a]"
                    />

                    <span className="font-mono text-[9px] text-gray-600">
                      {activity.period}
                    </span>

                  </div>

                </div>

                {/* ICON */}

                <div className="hidden items-start justify-center border-x border-white/[0.08] pt-8 md:flex">

                  <div className="flex h-9 w-9 items-center justify-center border border-white/[0.08] text-[#b9ff6a] transition group-hover:border-[#b9ff6a]/40">
                    <Icon
                      size={17}
                      strokeWidth={1.4}
                    />
                  </div>

                </div>

                {/* CONTENT */}

                <div className="border-t border-white/[0.08] p-6 md:border-t-0 md:p-8">

                  <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#b9ff6a]">
                    {activity.role}
                  </p>

                  <h3 className="mt-3 text-lg font-semibold">
                    {activity.organization}
                  </h3>

                  <p className="mt-4 max-w-3xl text-sm leading-7 text-gray-500">
                    {activity.description}
                  </p>

                </div>

              </article>
            );

          })}

        </div>

        {/* HACKATHONS */}

        <div className="mt-16">

          <div className="flex items-center gap-3">

            <Code2
              size={18}
              strokeWidth={1.4}
              className="text-[#b9ff6a]"
            />

            <div>

              <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-gray-600">
                Competitive Programming & Innovation
              </p>

              <h3 className="mt-2 text-2xl font-bold">
                Hackathon Participation
              </h3>

            </div>

          </div>

          <div className="mt-8 grid gap-px bg-white/[0.08] sm:grid-cols-2">

            {hackathons.map((hackathon) => (

              <div
                key={hackathon.year}
                className="group bg-[#080d0b] p-8 transition hover:bg-[#0b130f]"
              >

                <div className="flex items-center justify-between">

                  <span className="font-mono text-[10px] text-[#b9ff6a]">
                    {hackathon.year}
                  </span>

                  <Trophy
                    size={19}
                    strokeWidth={1.3}
                    className="text-gray-700 transition group-hover:text-[#b9ff6a]"
                  />

                </div>

                <h4 className="mt-8 text-xl font-semibold">
                  {hackathon.name}
                </h4>

                <p className="mt-2 text-xs text-gray-600">
                  {hackathon.organization}
                </p>

              </div>

            ))}

          </div>

        </div>

        {/* PERSONAL BRAND STATEMENT */}

        <div className="mt-12 border border-[#b9ff6a]/10 bg-[#080d0b] p-7 sm:p-9">

          <div className="flex items-start gap-4">

            <Users
              size={20}
              strokeWidth={1.4}
              className="mt-1 shrink-0 text-[#b9ff6a]"
            />

            <div>

              <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#b9ff6a]">
                Professional Approach
              </p>

              <p className="mt-4 max-w-4xl text-sm leading-7 text-gray-500">
                I enjoy working in collaborative environments where
                technical problem-solving, communication and
                continuous learning come together to deliver
                practical results.
              </p>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}