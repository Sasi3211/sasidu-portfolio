import {
  BookOpen,
  GraduationCap,
  MapPin,
  CalendarDays,
  Award,
} from "lucide-react";

const education = [
  {
    period: "2022 — 2026",
    level: "Bachelor's Degree",
    title: "Bachelor (Hons) Information Technology",
    institution: "Saegis Campus",
    location: "Nugegoda, Sri Lanka",
    description:
      "Completed a comprehensive Information Technology degree with practical exposure to software development, networking, system administration, cybersecurity, databases and modern computing technologies.",
    highlights: [
      "Networking & Infrastructure",
      "Cybersecurity",
      "Software Engineering",
      "Database Systems",
      "Cloud & Modern Computing",
      "Research & Project Development",
    ],
  },
];

export default function Education() {
  return (
    <section
      id="education"
      className="border-t border-white/[0.07] bg-[#080d0b] px-6 py-28 lg:px-8 lg:py-36"
    >
      <div className="mx-auto max-w-7xl">

        {/* HEADER */}

        <div className="flex items-end justify-between">

          <div>

            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#b9ff6a]">
              07 / Education
            </p>

            <h2 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Academic foundation
              <span className="text-gray-600">
                {" "}
                for technical work.
              </span>
            </h2>

          </div>

          <GraduationCap
            size={34}
            strokeWidth={1}
            className="hidden text-[#b9ff6a]/40 md:block"
          />

        </div>

        {/* EDUCATION */}

        <div className="mt-20">

          {education.map((item) => (

            <article
              key={item.title}
              className="grid border border-white/[0.08] bg-[#050908] lg:grid-cols-[220px_1fr]"
            >

              {/* TIMELINE */}

              <div className="border-b border-white/[0.08] p-7 lg:border-b-0 lg:border-r">

                <div className="flex items-center gap-3">

                  <CalendarDays
                    size={16}
                    strokeWidth={1.4}
                    className="text-[#b9ff6a]"
                  />

                  <span className="font-mono text-[10px] text-gray-500">
                    {item.period}
                  </span>

                </div>

                <div className="mt-8 hidden h-24 w-px bg-gradient-to-b from-[#b9ff6a]/40 to-transparent lg:block" />

              </div>

              {/* CONTENT */}

              <div className="p-7 sm:p-10 lg:p-12">

                <div className="flex flex-col justify-between gap-6 sm:flex-row">

                  <div>

                    <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#b9ff6a]">
                      {item.level}
                    </p>

                    <h3 className="mt-3 max-w-3xl text-2xl font-bold leading-tight sm:text-3xl">
                      {item.title}
                    </h3>

                    <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">

                      <div className="flex items-center gap-2 text-sm text-gray-400">

                        <Award
                          size={15}
                          strokeWidth={1.4}
                          className="text-[#b9ff6a]"
                        />

                        {item.institution}

                      </div>

                      <div className="flex items-center gap-2 text-xs text-gray-600">

                        <MapPin
                          size={14}
                          strokeWidth={1.4}
                        />

                        {item.location}

                      </div>

                    </div>

                  </div>

                </div>

                <p className="mt-8 max-w-4xl text-sm leading-8 text-gray-500">
                  {item.description}
                </p>

                {/* ACADEMIC FOCUS */}

                <div className="mt-10">

                  <div className="flex items-center gap-3">

                    <BookOpen
                      size={16}
                      strokeWidth={1.4}
                      className="text-[#b9ff6a]"
                    />

                    <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-gray-600">
                      Academic & Technical Focus
                    </span>

                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">

                    {item.highlights.map((highlight) => (

                      <span
                        key={highlight}
                        className="border border-white/[0.08] px-3 py-2 font-mono text-[9px] text-gray-500 transition hover:border-[#b9ff6a]/40 hover:text-[#b9ff6a]"
                      >
                        {highlight}
                      </span>

                    ))}

                  </div>

                </div>

              </div>

            </article>

          ))}

        </div>

        {/* EDUCATION STATEMENT */}

        <div className="mt-10 border-l border-[#b9ff6a]/30 pl-5">

          <p className="max-w-3xl text-xs leading-6 text-gray-600">
            My academic journey has provided a strong foundation in
            computing while practical projects, research and
            professional experience have allowed me to apply those
            concepts to real-world infrastructure and security
            challenges.
          </p>

        </div>

      </div>
    </section>
  );
}